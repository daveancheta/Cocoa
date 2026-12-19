import Image from "next/image";
import { Button, Panel, Tile } from "./components/ui";
import CodeBlock from "./components/code-block";

const repository = "https://github.com/daveancheta/cocoa";

export default function Page() {
  return (
    <main className="page-shell">
      <header className="nav">
        <a className="wordmark" href="#top" aria-label="Cocoa home"><Image className="wordmark-icon" src="/icon.png" width={40} height={40} alt="" priority /><span>cocoa</span></a>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">Docs</a>
          <a href={repository} target="_blank" rel="noreferrer">GitHub <span className="nav-star">☆</span></a>
          <a href="#install">Download</a>
        </nav>
        <Button href="#install" variant="primary">Get started</Button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="hero-kicker">Local AI workspace · v0.1.0</p>
          <h1>A workspace for the models already on your machine.</h1>
          <p className="hero-description">Cocoa gives Ollama models a focused place to work with your code. Your prompts go to Ollama on your device; your project files stay in the workspace you choose.</p>
          <div className="hero-actions">
            <Button href="#install" variant="primary">Get started <span aria-hidden="true">↗</span></Button>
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
        <div className="cta-actions"><Button href="#how-it-works" variant="primary">Start locally <span aria-hidden="true">↗</span></Button><a href={repository} target="_blank" rel="noreferrer">Read the source <span aria-hidden="true">↗</span></a></div>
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
