import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fbf8f2] px-6 text-[#302017]">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-center justify-between border-b border-[#e9dfd4] py-5">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Cocoa home">
            <Image src="/cocoa.png" alt="" width={36} height={36} className="h-9 w-9 rounded-xl object-cover" priority />
            <span className="font-semibold tracking-tight">cocoa</span>
          </a>
          <a href="#install" className="text-sm text-[#805234] underline decoration-[#d8c4b1] underline-offset-4 hover:text-[#4b2818]">
            Get started
          </a>
        </header>

        <article id="top" className="py-12 sm:py-16">
          <p className="mb-3 text-sm font-medium text-[#9a5d35]">A local coding assistant</p>
          <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Meet Cocoa.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#68584c]">
            Cocoa is a simple coding companion for your terminal. It runs with Ollama on your computer and can help you read, create, and update files in your project workspace.
          </p>

          <section id="install" className="mt-12 border-t border-[#e9dfd4] pt-8">
            <h2 className="text-xl font-semibold tracking-tight">Get started</h2>
            <p className="mt-2 leading-7 text-[#68584c]">After downloading the Cocoa project, run these commands from its folder. The final command starts the local service and opens Cocoa in your terminal:</p>
            <div className="mt-5 space-y-2 rounded-xl border border-[#e9dfd4] bg-white/70 p-5 font-mono text-sm leading-6 sm:px-6">
              <p><span className="mr-3 text-[#aa7b5b]">$</span>npm install</p>
              <p><span className="mr-3 text-[#aa7b5b]">$</span>npm link</p>
              <p><span className="mr-3 text-[#aa7b5b]">$</span>ollama pull qwen3:4b</p>
              <p><span className="mr-3 text-[#aa7b5b]">$</span>cocoa</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#807064]">
              <code className="rounded bg-[#f0e8de] px-1.5 py-0.5 font-mono text-xs text-[#59351f]">npm link</code> makes the local <code className="rounded bg-[#f0e8de] px-1.5 py-0.5 font-mono text-xs text-[#59351f]">cocoa</code> command available in your terminal. Run it from the project folder you want Cocoa to work in.
            </p>
          </section>

          <section id="prerequisites" className="mt-10 border-t border-[#e9dfd4] pt-8">
            <h2 className="text-xl font-semibold tracking-tight">Prerequisites</h2>
            <ul className="mt-4 space-y-3 leading-7 text-[#68584c]">
              <li><span className="mr-2 text-[#a66b3e]">•</span>Node.js 20.9 or newer, with npm.</li>
              <li><span className="mr-2 text-[#a66b3e]">•</span>Ollama installed and running locally.</li>
              <li><span className="mr-2 text-[#a66b3e]">•</span>The <code className="rounded bg-[#f0e8de] px-1.5 py-0.5 font-mono text-xs text-[#59351f]">qwen3:4b</code> model pulled in Ollama.</li>
            </ul>
            <p className="mt-4 text-sm leading-6 text-[#807064]">If Ollama isn’t running yet, start it with <code className="rounded bg-[#f0e8de] px-1.5 py-0.5 font-mono text-xs text-[#59351f]">ollama serve</code>.</p>
          </section>
        </article>

        <footer className="border-t border-[#e9dfd4] py-5 text-sm text-[#807064]">
          Cocoa · Your files stay in your workspace.
        </footer>
      </div>
    </main>
  );
}
