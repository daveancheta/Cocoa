import { ChatOllama } from "@langchain/ollama";
import { tool } from "@langchain/core/tools";
import { AIMessage, BaseMessage, HumanMessage, SystemMessage, ToolMessage } from "@langchain/core/messages";
import { NextRequest, NextResponse } from "next/server";
import path from "node:path";
import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import { z } from "zod";

const workspace = process.env.COCOA_WORKSPACE ?? process.cwd();

function getSafePath(filePath: string) {
  const target = path.resolve(workspace, filePath);

  if (target === workspace || !target.startsWith(workspace + path.sep)) {
    throw new Error("File path must stay inside the workspace.");
  }

  return target;
}

async function getCocoaRules() {
  try {
    return (await readFile(getSafePath("COCOA.md"), "utf8")).slice(0, 20_000);
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return "";
    }
    throw error;
  }
}

const readFileTool = tool(
  async ({ filePath }) => {
    return readFile(
  /* turbopackIgnore: true */ getSafePath(filePath),
      "utf8"
    );
  },
  {
    name: "read_file",
    description: "Read a text file from the workspace.",
    schema: z.object({ filePath: z.string() }),
  },
);

const createFileTool = tool(
  async ({ filePath, content }) => {
    const target = getSafePath(filePath);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, content, { encoding: "utf8", flag: "wx" });
    return `Created ${filePath}`;
  },
  {
    name: "create_file",
    description: "Create a new text file. Fails if it already exists.",
    schema: z.object({
      filePath: z.string(),
      content: z.string(),
    }),
  },
);

const updateFileTool = tool(
  async ({ filePath, content }) => {
    const target = getSafePath(filePath);
    await writeFile(target, content, "utf8");
    return `Updated ${filePath}`;
  },
  {
    name: "update_file",
    description: "Replace the contents of an existing text file.",
    schema: z.object({
      filePath: z.string(),
      content: z.string(),
    }),
  },
);

const deleteFileTool = tool(
  async ({ filePath }) => {
    await unlink(getSafePath(filePath));
    return `Deleted ${filePath}`;
  },
  {
    name: "delete_file",
    description: "Delete a file from the workspace.",
    schema: z.object({ filePath: z.string() }),
  },
);

const tools = [readFileTool, createFileTool, updateFileTool, deleteFileTool];

function contentToText(content: unknown) {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";

  return content.map((part) => {
    if (typeof part === "string") return part;
    if (part && typeof part === "object" && "text" in part && typeof part.text === "string") {
      return part.text;
    }
    return "";
  }).join("");
}

function parsePrintedAction(content: string) {
  const candidate = content.trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start < 0 || end <= start) return null;

  try {
    const action = JSON.parse(candidate.slice(start, end + 1)) as Record<string, unknown>;
    if (
      typeof action.action !== "string" ||
      !["read_file", "create_file", "update_file", "delete_file"].includes(action.action) ||
      typeof action.filePath !== "string"
    ) {
      return null;
    }
    if (["create_file", "update_file"].includes(action.action) && typeof action.content !== "string") {
      return null;
    }

    return action as { action: string; filePath: string; content?: string };
  } catch {
    return null;
  }
}

async function executeTool(name: string, args: unknown) {
  const values = args && typeof args === "object" ? args as Record<string, unknown> : {};
  if (typeof values.filePath !== "string") throw new Error("The file action needs a filePath.");

  switch (name) {
    case "read_file":
      return readFileTool.invoke({ filePath: values.filePath });
    case "create_file":
    case "update_file": {
      if (typeof values.content !== "string") throw new Error("The file action needs text content.");
      return name === "create_file"
        ? createFileTool.invoke({ filePath: values.filePath, content: values.content })
        : updateFileTool.invoke({ filePath: values.filePath, content: values.content });
    }
    case "delete_file":
      return deleteFileTool.invoke({ filePath: values.filePath });
    default:
      throw new Error(`Unknown Cocoa action: ${name}`);
  }
}

function isImplementationRequest(prompt: string) {
  const asksForChange = /\b(create|build|make|implement|write|edit|update|fix|change|add|remove|refactor|design|generate|develop|program)\b/i.test(prompt);
  const asksForExampleOrExplanation = /^\s*(how|why|what|when|where|which)\b/i.test(prompt) ||
    /\b(explain|example|snippet|sample code|show me code|what does|why does|how does)\b/i.test(prompt);
  return asksForChange && !asksForExampleOrExplanation;
}

function looksLikeSourceCode(content: string) {
  return /```(?:[a-z]+)?\s*[\s\S]*```/i.test(content) ||
    /^\s*(?:import\s|export\s|function\s|const\s+\w+\s*=|class\s+\w+|<\w+[\s/>])/m.test(content);
}

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json({ error: "A prompt is required." }, { status: 400 });
    }

    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        const encoder = new TextEncoder();
        const send = (event: Record<string, unknown>) => {
          controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
        };

        try {
          send({ type: "activity", content: "Preparing a plan..." });
          const customRules = await getCocoaRules();
          const systemPrompt = [
            "You are Cocoa, a coding assistant. Use file tools when the user asks you to work with workspace files. Explain file changes in your final response.",
            "Treat requests to build, change, or fix software as instructions to implement the change in the workspace. Inspect the project, use update_file for existing files and create_file only for new files, and continue until the requested file changes are done. A code block is not a completed implementation. Do not substitute code snippets, patches, or JSON action objects in the terminal for implementation. After editing, briefly summarize the files changed. If the user only asks a question or explicitly requests an example, answer normally.",
            "Follow the workspace's existing language and conventions. In the Cocoa project, use TypeScript and TSX rather than JavaScript unless the user asks otherwise. In other workspaces, match that project's language.",
            customRules ? `Follow these additional workspace rules from COCOA.md:\n\n${customRules}` : "",
          ].filter(Boolean).join("\n\n");

          const baseModel = new ChatOllama({
            model: "qwen3:4b",
            baseUrl: "http://127.0.0.1:11434",
            temperature: 0,
          });
          const planResponse = await baseModel.invoke([
            new SystemMessage(`${systemPrompt}\n\nBefore acting, provide a concise plan for the user's request. Use 2-5 short numbered steps. Mention likely files when known. Do not call tools or perform the task yet; return only the plan.`),
            new HumanMessage(prompt),
          ]);
          const plan = contentToText(planResponse.content).trim() ||
            "1. Inspect the relevant files.\n2. Make the requested change.\n3. Review and verify the result.";
          send({ type: "plan", content: plan });

          const model = baseModel.bindTools(tools);
          const messages: BaseMessage[] = [
            new SystemMessage(systemPrompt),
            new HumanMessage(`User request:\n${prompt}\n\nPlan to follow:\n${plan}`),
          ];
          const toolResults: Array<{ name: string; result: string }> = [];
          const implementationRequest = isImplementationRequest(prompt);
          let finalResponse: AIMessage | undefined;

          // Continue after tool calls so the model can use the result and report what it changed.
          for (let turn = 0; turn < 5; turn += 1) {
            send({ type: "activity", content: turn === 0 ? "Starting the first step..." : "Reviewing the latest results..." });
            const response = await model.invoke(messages);
            const calls = response.tool_calls ?? [];

            if (calls.length > 0) {
              messages.push(response);
              for (const [index, call] of calls.entries()) {
                const values = call.args && typeof call.args === "object" ? call.args as Record<string, unknown> : {};
                const filePath = typeof values.filePath === "string" ? values.filePath : "the workspace";
                const activity = call.name === "read_file" ? `Reading ${filePath}...`
                  : call.name === "create_file" ? `Creating ${filePath}...`
                    : call.name === "update_file" ? `Updating ${filePath}...`
                      : call.name === "delete_file" ? `Deleting ${filePath}...`
                        : `Running ${call.name}...`;
                send({ type: "activity", content: activity });
                let result: string;
                try {
                  result = String(await executeTool(call.name, call.args));
                } catch (error) {
                  result = `Tool error: ${error instanceof Error ? error.message : "The file action failed."}`;
                }
                toolResults.push({ name: call.name, result });
                messages.push(new ToolMessage({
                  content: result,
                  name: call.name,
                  tool_call_id: call.id ?? `cocoa-${turn}-${index}`,
                }));
              }
              continue;
            }

            // Some local models print the requested action as JSON instead of emitting a tool call.
            const printedAction = parsePrintedAction(contentToText(response.content));
            if (printedAction) {
              messages.push(response);
              send({ type: "activity", content: `${printedAction.action.replace("_", " ")} ${printedAction.filePath}...` });
              let result: string;
              try {
                const { action, filePath, content } = printedAction;
                result = String(await executeTool(action, { filePath, ...(content !== undefined ? { content } : {}) }));
              } catch (error) {
                result = `Tool error: ${error instanceof Error ? error.message : "The file action failed."}`;
              }
              toolResults.push({ name: printedAction.action, result });
              messages.push(new HumanMessage(
                `Cocoa executed ${printedAction.action} for ${printedAction.filePath}. Result: ${result}\nNow give the user a short summary. If the action failed, choose a supported file action that fixes it.`,
              ));
              continue;
            }

            const answer = contentToText(response.content);
            const hasWrittenFile = toolResults.some(({ result }) => /^(Created|Updated|Deleted)\s/.test(result));
            if (implementationRequest && (!hasWrittenFile || looksLikeSourceCode(answer))) {
              messages.push(response);
              messages.push(new HumanMessage(
                "You have not completed this implementation in the workspace yet, or you returned source code after editing. Do not finish with source code in your reply. Inspect the target with read_file if needed, use update_file for an existing file or create_file for a new file, and only finish after the requested file change succeeds. Then give a short summary without code.",
              ));
              continue;
            }

            finalResponse = response;
            break;
          }

          const answer = finalResponse ? contentToText(finalResponse.content) : "";
          const successfulEdits = toolResults
            .map(({ result: toolResult }) => toolResult)
            .filter((toolResult) => /^(Created|Updated|Deleted)\s/.test(toolResult));
          const result = implementationRequest
            ? successfulEdits.length === 0
              ? "I couldn't apply the requested change to a workspace file. Try again with the target file or folder named."
              : !answer || looksLikeSourceCode(answer)
                ? `Completed the workspace changes:\n${successfulEdits.join("\n")}`
                : answer
            : answer || (toolResults.length > 0
              ? toolResults.map(({ result: toolResult }) => toolResult).join("\n")
              : "Cocoa could not produce a response.");

          send({ type: "result", result, toolResults });
        } catch (error) {
          send({ type: "error", error: error instanceof Error ? error.message : "Request failed." });
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "application/x-ndjson; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
