import { create } from "zustand";

interface ConversationMessage {
    role: "human" | "ai";
    content: string;
    durationSeconds?: number;
}

interface AIState {
    isGenerating: boolean;
    activePlan: string | null;
    activeActivity: string | null;
    cocoa: (prompt: string) => Promise<void>;
    conversation: ConversationMessage[];
}

type StreamEvent =
    | { type: "plan"; content: string }
    | { type: "activity"; content: string }
    | { type: "result"; result: string }
    | { type: "error"; error: string };

export const UseAiStore = create<AIState>((set) => ({
    isGenerating: false,
    activePlan: null,
    activeActivity: null,
    conversation: [],

    cocoa: async (prompt) => {
        const startedAt = Date.now();
        set((state) => ({
            isGenerating: true,
            activePlan: null,
            activeActivity: "Preparing a plan...",
            conversation: [...state.conversation, { role: "human", content: prompt }],
        }));

        try {
            const response = await fetch("http://localhost:3000/api/models/agent", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ prompt }),
            });

            if (!response.ok) {
                let message = "The model request failed.";
                try {
                    const data = (await response.json()) as { error?: unknown };
                    if (typeof data.error === "string") message = data.error;
                } catch {
                    // Keep the fallback message when the server doesn't return JSON.
                }
                throw new Error(message);
            }

            if (!response.body) throw new Error("The model response did not include a stream.");

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let pending = "";
            let answer: string | undefined;

            const handleEvent = (line: string) => {
                if (!line.trim()) return;
                const event = JSON.parse(line) as StreamEvent;
                if (event.type === "plan") {
                    set({ activePlan: event.content });
                } else if (event.type === "activity") {
                    set({ activeActivity: event.content });
                } else if (event.type === "result") {
                    answer = event.result;
                } else if (event.type === "error") {
                    throw new Error(event.error);
                }
            };

            while (true) {
                const { done, value } = await reader.read();
                pending += decoder.decode(value, { stream: !done });
                const lines = pending.split("\n");
                pending = lines.pop() ?? "";
                for (const line of lines) handleEvent(line);
                if (done) break;
            }
            handleEvent(pending);
            if (answer === undefined) throw new Error("The model stream ended without a final response.");

            set((state) => ({
                isGenerating: false,
                activeActivity: "Finished",
                conversation: [...state.conversation, {
                    role: "ai",
                    content: answer || "The model returned an empty response.",
                    durationSeconds: (Date.now() - startedAt) / 1000,
                }],
            }));
        } catch (error) {
            const message = error instanceof Error ? error.message : "Something went wrong.";
            set((state) => ({
                isGenerating: false,
                activeActivity: "Failed",
                conversation: [...state.conversation, { role: "ai", content: `Error: ${message}` }],
            }));
        }
    },
}));
