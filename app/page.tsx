import Image from "next/image";
import { Button, Panel, Tile } from "./components/ui";
import CodeBlock from "./components/code-block";

const repository = "https://github.com/daveancheta/cocoa";
const githubStars = 1;

function GitHubMark() {
  return (
    <svg className="github-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M50 1C22.39 1 0 23.386 0 51c0 22.092 14.327 40.834 34.193 47.446 2.499.462 3.417-1.085 3.417-2.406 0-1.192-.047-5.131-.068-9.309-13.91 3.025-16.846-5.9-16.846-5.9-2.274-5.779-5.551-7.315-5.551-7.315-4.537-3.104.341-3.04.341-3.04 5.022.353 7.665 5.153 7.665 5.153 4.46 7.644 11.697 5.434 14.55 4.156.449-3.232 1.745-5.437 3.175-6.686-11.106-1.264-22.78-5.552-22.78-24.71 0-5.459 1.953-9.92 5.151-13.42-.519-1.26-2.23-6.346.485-13.233 0 0 4.198-1.344 13.753 5.125 3.988-1.108 8.266-1.663 12.515-1.682 4.25.019 8.53.574 12.526 1.682 9.544-6.469 13.736-5.125 13.736-5.125 2.722 6.887 1.01 11.973.49 13.232 3.206 3.502 5.146 7.962 5.146 13.42 0 19.205-11.697 23.434-22.83 24.671 1.793 1.552 3.391 4.595 3.391 9.26 0 6.69-.058 12.074-.058 13.721 0 1.33.9 2.89 3.435 2.399C85.692 91.819 100 73.085 100 51c0-27.614-22.386-50-50-50" />
      <path fill="currentColor" d="M18.727 72.227c-.11.248-.502.322-.857.152-.363-.163-.567-.502-.45-.751.109-.256.5-.327.862-.156.363.163.57.505.445.755m2.46 2.194c-.24.221-.706.118-1.022-.231-.327-.349-.388-.814-.146-1.04.246-.22.698-.117 1.026.232.327.353.39.816.14 1.04zm1.687 2.808c-.307.213-.808.013-1.118-.432-.306-.444-.306-.977.007-1.191.31-.214.804-.021 1.118.42.305.452.305.985-.008 1.203m2.853 3.252c-.274.302-.858.22-1.285-.192-.437-.403-.56-.975-.284-1.277.277-.303.864-.218 1.295.191.434.403.566.979.274 1.278m3.688 1.098c-.12.391-.683.57-1.25.403-.565-.171-.935-.63-.821-1.026.118-.394.682-.58 1.253-.401.565.17.936.625.818 1.024m4.197.465c.014.413-.466.755-1.06.762-.599.013-1.082-.32-1.088-.726 0-.416.469-.755 1.067-.765.594-.012 1.081.32 1.081.73m4.123-.158c.071.403-.342.816-.932.926-.58.106-1.118-.143-1.192-.541-.072-.413.35-.826.928-.933.592-.103 1.12.14 1.196.548" />
    </svg>
  );
}

export default function Page() {
  return (
    <main className="page-shell">
      <header className="nav">
        <a className="wordmark" href="#top" aria-label="Cocoa home"><Image className="wordmark-icon" src="/icon.png" width={40} height={40} alt="" priority /><span>cocoa</span></a>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">Docs</a>
          <a href="#install">Download</a>
          <a className="github-link" href={repository} target="_blank" rel="noreferrer" aria-label={`Cocoa on GitHub, ${githubStars} star`}>
            <GitHubMark /><span className="github-stars"><span aria-hidden="true">☆</span>{githubStars}</span>
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="hero-kicker">Local AI workspace · v0.1.0</p>
          <h1>A workspace for the models already on your machine.</h1>
          <p className="hero-description">Cocoa gives Ollama models a focused place to work with your code. Your prompts go to Ollama on your device; your project files stay in the workspace you choose.</p>
          <div className="hero-actions">
            <Button href={repository} variant="secondary" external>View on GitHub <span aria-hidden="true">↗</span></Button>
          </div>
          <p className="hero-facts">Open source <span>·</span> MIT <span>·</span> Ollama <span>·</span> No account</p>
        </div>

        <div className="hero-preview-wrap" aria-label="Preview of Cocoa's terminal interface">
          <div className="preview-caption"><span className="status-dot" /> Cocoa agent <span className="preview-separator">/</span> <code>qwen3:4b</code></div>
          <Panel className="terminal-preview">
            <div className="terminal-title"><span>cocoa</span><span>~/projects/website</span><span>···</span></div>
            <div className="terminal-body">
              <div className="terminal-welcome"><span className="terminal-brand">cocoa</span><h2>Welcome to Cocoa</h2><p>Send a message to start.</p></div>
              <div className="terminal-divider" />
              <div className="terminal-transcript"><span className="terminal-label">YOU</span><p>Find where the homepage title is set and update it.</p></div>
              <div className="terminal-plan"><div className="plan-heading"><span>Agent plan</span><span>2 steps</span></div><p><b>1.</b> Read the app layout and homepage.</p><p><b>2.</b> Update the page metadata.</p><div className="plan-activity"><span className="status-dot" /> Reading <code>app/layout.tsx</code></div></div>
              <div className="terminal-input"><span>›</span><span>Ask Cocoa anything...</span><kbd>↵</kbd></div>
              <p className="terminal-hint">Enter to send <span>·</span> Ctrl+C to quit</p>
            </div>
          </Panel>
          <p className="preview-footnote">A terminal agent with workspace-scoped file tools.</p>
        </div>
      </section>

      <section className="section how-section" id="how-it-works">
        <div className="section-heading">
          <div><h2>From model to prompt in three commands.</h2></div>
          <p>Start Ollama, install Cocoa, then run the local app.</p>
        </div>
        <CodeBlock commands={[
          { label: "Pull the model", command: "ollama pull qwen3:4b" },
          { label: "Install dependencies", command: "npm install" },
          { label: "Start Cocoa", command: "npm run dev" },
        ]} />
      </section>

      <section className="section features-section" id="features">
        <div className="feature-grid">
          <Tile className="tile-intro">
            <div className="tile-copy"><h2>What works in the current prototype.</h2><p>These are the parts already in the repository today.</p></div>
          </Tile>
          <Tile className="tile-plan">
            <div className="tile-fragment plan-fragment"><div className="fragment-top"><span>Agent plan</span><span>Streaming</span></div><p><b>1</b> Inspect the relevant files</p><p><b>2</b> Make the requested change</p><div className="fragment-activity"><i /> Reviewing the latest results...</div></div>
            <div className="tile-copy"><h3>Plans before edits</h3><p>The agent streams a short plan, activity updates, and a final response.</p></div>
          </Tile>
          <Tile className="tile-files">
            <div className="tile-fragment file-fragment"><div className="file-path"><span>⌁</span> app / page.tsx</div><div className="file-action"><span className="action-read">read</span><code>read_file</code><span>Read text</span></div><div className="file-action"><span className="action-write">edit</span><code>update_file</code><span>Replace text</span></div><div className="file-action"><span className="action-create">new</span><code>create_file</code><span>Create text</span></div><div className="file-action"><span className="action-delete">delete</span><code>delete_file</code><span>Remove file</span></div></div>
            <div className="tile-copy"><h3>Workspace file tools</h3><p>Read, create, update, and delete text files inside the configured workspace.</p></div>
          </Tile>
          <Tile className="tile-rules">
            <div className="tile-fragment rules-fragment"><div className="rules-tab"><span className="rules-dot" /> COCOA.md</div><p><span>#</span> Workspace instructions</p><p>Use TypeScript and TSX.</p><p>Inspect before changing files.</p><div className="rules-footer">Loaded from the workspace root</div></div>
            <div className="tile-copy"><h3>Project rules in <code>COCOA.md</code></h3><p>Add conventions once; Cocoa includes them in each model request.</p></div>
          </Tile>
          <Tile className="tile-model">
            <div className="tile-fragment model-fragment"><div className="model-fragment-head"><span>Configured model</span><span className="status-dot" /></div><div className="model-name">Qwen 3</div><code>qwen3:4b</code><div className="model-endpoint">Ollama <span>127.0.0.1:11434</span></div></div>
            <div className="tile-copy"><h3>Ollama on loopback</h3><p>The current coding route uses <code>qwen3:4b</code> through your local Ollama server.</p></div>
          </Tile>
          <Tile className="tile-chat">
            <div className="tile-fragment chat-fragment">
              <div className="chat-user"><div className="chat-meta"><span>You</span><time>09:42</time></div><p>Update the app title to Cocoa and check the project rules.</p></div>
              <div className="chat-response">
                <div className="chat-meta"><span>COCOA</span><code>qwen3:4b</code></div>
                <p>I’ll inspect the title and workspace instructions, then update the metadata.</p>
                <div className="chat-tools"><div><code>read_file</code><span>app/layout.tsx</span><b>Done</b></div><div><code>read_file</code><span>COCOA.md</span><b>Done</b></div><div><code>update_file</code><span>app/layout.tsx</span><b>Done</b></div></div>
                <p>Updated the page title in <code>app/layout.tsx</code>. The workspace rules are in <code>COCOA.md</code>.</p>
                <small>Finished in 1.8s</small>
              </div>
            </div>
            <div className="tile-copy"><h3>Conversation stays in memory</h3><p>The prototype keeps the current conversation in browser state; it does not persist chat history.</p></div>
          </Tile>
        </div>
      </section>

      <section className="privacy-section" id="privacy">
        <div className="privacy-title"><h2>Know where your data goes.</h2></div>
        <div className="privacy-details">
          <p>The agent route calls Ollama at <code>127.0.0.1:11434</code>. It does not call a hosted model API. Prompts and model responses are held in the browser store for the active session.</p>
          <p>File tools resolve paths inside <code>COCOA_WORKSPACE</code> (the project root by default). The agent can read and change files there. <code>COCOA.md</code> is read from that workspace and included in model instructions.</p>
          <p className="privacy-note"><span className="status-dot" /> No analytics or hosted inference is configured in this prototype.</p>
        </div>
      </section>

      <section className="final-cta" id="install">
        <div><h2>Run Cocoa beside Ollama.</h2></div>
        <div className="cta-actions"><a href={repository} target="_blank" rel="noreferrer">Read the source <span aria-hidden="true">↗</span></a></div>
      </section>

      <footer className="footer">
        <a className="wordmark footer-wordmark" href="#top"><Image className="wordmark-icon" src="/icon.png" width={40} height={40} alt="" /><span>cocoa</span></a>
        <div className="footer-group"><span>Project</span><a href={repository} target="_blank" rel="noreferrer">GitHub</a><a href={`${repository}/issues`} target="_blank" rel="noreferrer">Issues</a></div>
        <div className="footer-group"><span>Documentation</span><a href={`${repository}#readme`} target="_blank" rel="noreferrer">README</a><a href="https://ollama.com/docs" target="_blank" rel="noreferrer">Ollama docs</a></div>
        <div className="footer-group"><span>Details</span><a href={`${repository}/blob/main/LICENSE`} target="_blank" rel="noreferrer">MIT License</a><span>Version 0.1.0</span></div>
      </footer>
    </main>
  );
}
