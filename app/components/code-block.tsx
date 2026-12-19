"use client";

import { useState } from "react";
import { Panel } from "./ui";

interface Command {
  label: string;
  command: string;
}

export default function CodeBlock({ commands }: { commands: Command[] }) {
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  async function copy(command: string) {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCommand(command);
      window.setTimeout(() => setCopiedCommand((current) => current === command ? null : current), 1600);
    } catch {
      setCopiedCommand(null);
    }
  }

  return (
    <Panel className="commands-panel">
      <div className="commands-header"><span>Terminal</span><span>Run from the repository root</span></div>
      {commands.map(({ label, command }, index) => (
        <div className="command-row" key={command}>
          <span className="command-index">0{index + 1}</span>
          <div className="command-content"><span className="command-label">{label}</span><code><span>$</span> {command}</code></div>
          <button className="copy-button" type="button" onClick={() => void copy(command)} aria-label={`Copy ${command}`}>
            {copiedCommand === command ? "Copied" : "Copy"}
          </button>
        </div>
      ))}
      <p className="command-status" aria-live="polite">{copiedCommand ? `Copied ${copiedCommand}` : "Ollama must be running locally before you start Cocoa."}</p>
    </Panel>
  );
}
