import { useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { useInView } from "../lib/useInView";
import { AgentsLab } from "../labs/AgentsLab";
import { EvalLab } from "../labs/EvalLab";
import { McpLab } from "../labs/McpLab";
import { RagLab } from "../labs/RagLab";
import { ToolLab } from "../labs/ToolLab";

const labs: { id: string; name: string; C: ComponentType<{ motion: boolean }> }[] = [
  { id: "mcp", name: "MCP", C: McpLab }, { id: "agents", name: "Agent council", C: AgentsLab }, { id: "rag", name: "RAG", C: RagLab },
  { id: "tools", name: "Tool calling", C: ToolLab }, { id: "evals", name: "Evals", C: EvalLab },
];

export function Labs({ motion }: { motion: boolean }) {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const ref = useInView<HTMLElement>();
  const onKey = (e: KeyboardEvent) => {
    const next = e.key === "ArrowRight" ? at + 1 : e.key === "ArrowLeft" ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? labs.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const i = (next + labs.length) % labs.length;
    setAt(i);
    tabs.current[i]?.focus();
  };
  const { id, C } = labs[at];
  return (
    <section id="labs" ref={ref} className="band cream">
      <h2>How the machine works</h2>
      <p className="intro">Five parts of a modern AI system. Try each one.</p>
      <div className="tabs" role="tablist" aria-label="AI demos" onKeyDown={onKey}>
        {labs.map((l, i) => (
          <button key={l.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${l.id}`} aria-controls="lab-panel" aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>{l.name}</button>
        ))}
      </div>
      <div className="lab" role="tabpanel" id="lab-panel" aria-labelledby={`tab-${id}`}><C key={id} motion={motion} /></div>
    </section>
  );
}
