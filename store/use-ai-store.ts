import { create } from "zustand";

interface ConversationMessage {
    role: "human" | "ai";
    content: string;
    durationSeconds?: number;
}

interface AIState {
    isGenerating: boolean;
    cocoa: (prompt: string) => Promise<void>;
    conversation: ConversationMessage[];
}

type ModelResponse = {
    result?: string | Array<string | { text?: string }>;
    error?: unknown;
};

export const UseAiStore = create<AIState>((set) => ({
    isGenerating: false,
    conversation: [],

    cocoa: async (prompt) => {
        const startedAt = Date.now();
        set((state) => ({
            isGenerating: true,
            conversation: [...state.conversation, { role: "human", content: prompt }],
        }));

        try {
            const response = await fetch("http://localhost:3000/api/models/qwen", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ prompt }),
            });

            const data = (await response.json()) as ModelResponse;
            if (!response.ok) {
                throw new Error(typeof data.error === "string" ? data.error : "The model request failed.");
            }

            const answer = Array.isArray(data.result)
                ? data.result.map((part) => typeof part === "string" ? part : part.text ?? "").join("")
                : data.result;

            set((state) => ({
                isGenerating: false,
                conversation: [...state.conversation, {
                    role: "ai",
                    content: answer ?? "The model returned an empty response.",
                    durationSeconds: (Date.now() - startedAt) / 1000,
                }],
            }));
        } catch (error) {
            const message = error instanceof Error ? error.message : "Something went wrong.";
            set((state) => ({
                isGenerating: false,
                conversation: [...state.conversation, { role: "ai", content: `Error: ${message}` }],
            }));
        }
    },
}));
