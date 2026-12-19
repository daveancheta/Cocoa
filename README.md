# Cocoa

**A personal workspace for local AI.** Cocoa is an open-source starting point for bringing local models into focused, useful workflows. Run models on your own machine, give agents a purpose, and keep your prompts and project files close to home.

> Cocoa is early. The current coding agent uses Ollama and a small set of workspace file tools. The landing page shows the direction for a multi-model studio; model discovery, agent management, and switching between agents are not implemented yet.

## What Cocoa is building toward

- A home for local models served by [Ollama](https://ollama.com/).
- Focused agents for coding, writing, research, and other workflows.
- A clear view of which models are available on your device.
- Local-first work with tools that operate inside a chosen workspace.

## Current prototype

The repository includes a Next.js landing page and an Ollama-powered coding agent. The agent currently selects `qwen3:4b` in its route, streams a short plan and progress updates, and can read, create, update, or delete files within its configured workspace. The browser store and route naming still need alignment before the coding chat flow works end to end.

## Requirements

- Node.js 20 or newer
- [Ollama](https://ollama.com/download) installed and running locally
- A model pulled into Ollama (the current agent expects `qwen3:4b`)

## Run locally

```bash
ollama pull qwen3:4b
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The agent route uses Ollama at `http://127.0.0.1:11434`. Set `COCOA_WORKSPACE` to choose the directory the agent can access; it defaults to the current working directory. Keep the workspace limited to files you intend the agent to work with.

## Project map

- `app/page.tsx` — Cocoa product landing page
- `app/globals.css` — visual design and responsive layout
- `app/api/models/agent/route.ts` — Ollama agent and workspace file tools
- `store/use-ai-store.ts` — browser-side conversation and stream state
- `COCOA.md` — workspace guidance included with model requests
- `cocoa.tsx` — terminal interface prototype

## Make it yours

Add project-specific instructions to `COCOA.md`. The agent reads that file from its configured workspace and includes up to 20,000 characters in its system instructions. The current toolset is intentionally small; review the agent route and its file access boundary before adding tools.

## Contributing

Issues, ideas, and pull requests are welcome. Good first steps include connecting the browser chat to the current agent route, discovering installed Ollama models, and letting people configure focused agents without sending their work to a hosted service.

## License

No license has been selected yet. Until one is added, the repository is public source, but standard copyright restrictions still apply. Please open an issue if you have a preferred license for the project.
