import { ChatOllama } from "@langchain/ollama";
import { tool } from "@langchain/core/tools";
import { NextRequest, NextResponse } from "next/server";
import path from "node:path";
import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import { z } from "zod";

const workspace = process.cwd()

function getSafePath(filePath: string) {
  const target = path.resolve(workspace, filePath);

  if (target === workspace || !target.startsWith(workspace + path.sep)) {
    throw new Error("File path must stay inside the workspace.");
  }

  return target;
}

const readFileTool = tool(
  async ({ filePath }) => {
    return readFile(getSafePath(filePath), "utf8");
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

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json({ error: "A prompt is required." }, { status: 400 });
    }

    const model = new ChatOllama({
      model: "qwen3:4b",
      baseUrl: "http://127.0.0.1:11434",
      temperature: 0,
    }).bindTools(tools);

    const response = await model.invoke([
      [
        "system",
        "You are Cocoa, a coding assistant. Use file tools when the user asks you to work with workspace files. Explain file changes in your final response.",
      ],
      ["human", prompt],
    ]);

    // Run any file tools requested by the model.
    const toolResults = [];

    for (const call of response.tool_calls ?? []) {
      const selectedTool = tools.find((item) => item.name === call.name);
      if (!selectedTool) continue;

      const result = await selectedTool.invoke(call.args);
      toolResults.push({ name: call.name, result });
    }

    return NextResponse.json({
      result: response.content,
      toolResults,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}