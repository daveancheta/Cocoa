import { ChatOllama } from "@langchain/ollama";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const { prompt } = await req.json()

    try {
        const model = new ChatOllama({
            model: "qwen3:4b",
            baseUrl: "http://127.0.0.1:11434",
            temperature: 0,
        });

        const result = await model.invoke(["human", prompt]);

        return NextResponse.json({
            result: result.content
        })
    } catch (error) {
        console.log(error)
        return NextResponse.json({
            error
        })
    }
}