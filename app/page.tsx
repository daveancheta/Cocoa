const agents = [
  { name: "Qwen 3", model: "qwen3:4b", role: "Code & reasoning", mark: "Q", tone: "lavender", state: "READY", ready: true },
  { name: "Llama 3.2", model: "llama3.2", role: "Writing & ideas", mark: "L", tone: "mint", state: "ADD MODEL" },
  { name: "DeepSeek Coder", model: "deepseek-coder", role: "Build & refactor", mark: "D", tone: "peach", state: "ADD MODEL" },
];

const tickerItems = [
  "qwen3:4b", "llama3.2", "deepseek-coder", "mistral", "phi4", "gemma3",
  "qwen3:4b", "llama3.2", "deepseek-coder", "mistral", "phi4", "gemma3",
];

function Arrow() {
  return <span aria-hidden="true">&#8599;</span>;
}

export default function Page() {
  return (
    <main className="site-shell">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Cocoa home">
          <span className="brand-mark">c</span>
          <span>cocoa<span className="brand-dot">.</span></span>
        </a>
        <div className="nav-links">
          <a href="#studio">The studio</a>
          <a href="#agents">Your agents</a>
          <a href="#setup">Get started</a>
        </div>
        <a className="nav-github" href="#setup">Open source <Arrow /></a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> YOUR MODELS. YOUR MACHINE. YOUR RULES.</div>
          <h1>A little more<br />you in your <em>AI.</em></h1>
          <p className="hero-lede">One calm workspace for the models already living on your machine. Give each one a role, bring them into your workflow, and keep your work yours.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#setup">Make it yours <span>&#8595;</span></a>
            <a className="text-link" href="#studio">Take a look <Arrow /></a>
          </div>
          <div className="hero-note"><span className="note-line" /> No accounts. No cloud. Just you and your local models.</div>
        </div>

        <div className="hero-art" aria-label="Illustration of the Cocoa local AI workspace">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="float-tag tag-top"><span>&#9673;</span> LOCAL BY DESIGN</div>
          <div className="float-tag tag-bottom"><span>&#10035;</span> YOUR WORKSPACE, ALWAYS</div>
          <div className="cocoa-window">
            <div className="window-bar">
              <div className="window-lights"><i /><i /><i /></div>
              <span>cocoa / studio</span>
              <span className="window-menu">&#8943;</span>
            </div>
            <div className="window-content">
              <div className="window-rail">
                <div className="rail-logo">c</div>
                <span className="rail-active">&#8962;</span>
                <span>&#9643;</span>
                <span>&#8984;</span>
                <div className="rail-bottom">?</div>
              </div>
              <div className="studio-panel">
                <div className="panel-heading">
                  <div><span className="mini-label">MONDAY, 09:41</span><h3>Good morning, maker.</h3></div>
                  <span className="avatar">&#10035;</span>
                </div>
                <div className="prompt-card">
                  <span className="prompt-label">START WITH A THOUGHT</span>
                  <p>Help me make sense of this project...</p>
                  <div className="prompt-foot"><span>&#65291; Add context</span><b>&#8599;</b></div>
                </div>
                <div className="connected-heading">
                  <span>ON YOUR DESK</span>
                  <span className="connection"><i /> 1 model ready</span>
                </div>
                <div className="model-row">
                  <span className="model-icon lavender">Q</span>
                  <span className="model-meta"><b>Qwen 3</b><small>qwen3:4b &middot; Ollama</small></span>
                  <span className="ready-pill"><i /> READY</span>
                </div>
                <div className="model-row faded">
                  <span className="model-icon mint">L</span>
                  <span className="model-meta"><b>Llama 3.2</b><small>Ready when you are</small></span>
                  <span className="plus-pill">&#65291;</span>
                </div>
                <div className="local-footer"><span>&#8961; &nbsp; Everything stays on this device</span><span>&#8599;</span></div>
              </div>
            </div>
          </div>
          <div className="art-caption">A workspace that feels like yours <span>&#10035;</span></div>
        </div>

        <div className="hero-index">
          <span>01</span><span className="index-rule" /><span>LOCAL AI, WITH A LITTLE MORE SOUL</span>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {tickerItems.map((m, i) => <span key={i}>&#9656; <b>{m}</b></span>)}
        </div>
      </div>

      <section className="manifesto" id="studio">
        <div className="section-kicker"><span>01 / A DIFFERENT KIND OF AI</span><span>BUILT FOR THE WAY YOU WORK</span></div>
        <div className="manifesto-grid">
          <h2>Not another chat box.<br /><em>Your own little AI studio.</em></h2>
          <p>Local AI should feel less like configuring software and more like setting up your desk. Cocoa gives your models a home, and gives you a simple way to make them useful.</p>
        </div>
        <div className="principles">
          <div>
            <span className="principle-no">01</span>
            <b>Bring your own brain</b>
            <p>Use the models you&rsquo;ve pulled with Ollama. Cocoa is the workspace; your model stays yours.</p>
          </div>
          <div>
            <span className="principle-no">02</span>
            <b>Give it a purpose</b>
            <p>Shape focused helpers for coding, thinking, writing, and whatever your work asks for.</p>
          </div>
          <div>
            <span className="principle-no">03</span>
            <b>Keep the keys</b>
            <p>Your prompts and project files stay on your device. You choose what your agent can touch.</p>
          </div>
        </div>
      </section>

      <section className="agents-section" id="agents">
        <div className="agents-inner">
          <div className="section-kicker"><span>02 / YOUR CAST OF CHARACTERS</span><span>ONE DESK. MANY WAYS TO THINK.</span></div>
          <div className="agents-intro">
            <div>
              <h2>A model for the<br /><em>moment you&rsquo;re in.</em></h2>
              <p>Different models have different strengths. Give each a name, a job, and a place in your process.</p>
            </div>
            <div className="model-counter">
              <span className="counter-number">01</span>
              <span>CONNECTED<br />ON THIS DEVICE</span>
            </div>
          </div>
          <div className="agent-cards">
            {agents.map((agent) => (
              <article className={`agent-card agent-${agent.tone}`} key={agent.name}>
                <div className="card-top">
                  <span className={`agent-mark ${agent.tone}`}>{agent.mark}</span>
                  <span className={agent.ready ? "card-state is-ready" : "card-state"}>
                    <i />{agent.state}
                  </span>
                </div>
                <span className="agent-kind">{agent.role}</span>
                <h3>{agent.name}</h3>
                <code>{agent.model}</code>
                <div className="card-bottom">
                  <span>{agent.ready ? "Your coding companion" : "A seat at your studio"}</span>
                  <span>{agent.ready ? "\u2197" : "\uFF0B"}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="agents-foot">
            <span>Models shown are examples. Choose any model you have in Ollama.</span>
            <a href="#setup">See how to connect yours <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="setup-section" id="setup">
        <div className="setup-panel">
          <div className="setup-copy">
            <div className="section-kicker"><span>03 / YOUR DESK IS READY</span></div>
            <h2>Start with what<br />you&rsquo;ve <em>already got.</em></h2>
            <p>Cocoa is an open-source starting point for a more personal, local AI workspace. Bring it up, point it at Ollama, and make it your own.</p>
            <a className="button button-light" href="https://ollama.com/download" target="_blank" rel="noreferrer">Get Ollama <Arrow /></a>
            <span className="setup-footnote">FREE AND OPEN SOURCE &middot; RUNS ON YOUR MACHINE</span>
          </div>
          <div className="setup-code">
            <div className="code-head"><span><i /> YOUR TERMINAL</span><span>QUICK START</span></div>
            <div className="code-line"><span>01</span><code><b>$</b> ollama pull qwen3:4b</code><span>&#8629;</span></div>
            <div className="code-line"><span>02</span><code><b>$</b> npm install</code><span>&#8629;</span></div>
            <div className="code-line"><span>03</span><code><b>$</b> npm run dev</code><span>&#8629;</span></div>
            <div className="code-ready"><i /> THEN OPEN <b>LOCALHOST:3000</b></div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">c</span>
          <span>cocoa<span className="brand-dot">.</span></span>
        </a>
        <span className="footer-note">Made for curious minds &amp; machines.</span>
        <div className="footer-links">
          <a href="#setup">Open source <Arrow /></a>
          <a href="#top">Get started &#8593;</a>
        </div>
        <span className="footer-year">&copy; 2026 COCOA</span>
      </footer>
    </main>
  );
}