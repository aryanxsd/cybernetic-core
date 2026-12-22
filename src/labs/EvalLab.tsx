import { useState } from "react";
import { measure, rocAuc, samples } from "../lib/evals";
import { EvalScene } from "../three/lazy";

const pct = (n: number | null) => (n === null ? "n/a" : `${Math.round(n * 100)}%`);

export function EvalLab({ motion }: { motion: boolean }) {
  const [t, setT] = useState(50);
  const m = measure(samples, t / 100);
  const say = m.fp > m.fn ? `Too easy: ${m.fp} wrong sounds are praised.` : m.fn > m.fp ? `Too strict: ${m.fn} good sounds are marked wrong.` : `Balanced: ${m.fp} wrong sounds praised, ${m.fn} good sounds marked wrong.`;
  return (
    <>
      <div className="stage evals">
        <EvalScene marks={samples} cut={t / 100} motion={motion} />
        <p className="cap">Each ball is one recording, placed by the model's score: said correctly on the top rail, said wrong below. Amber rings are mistakes.</p>
        <dl><div><dt>Precision</dt><dd>{pct(m.precision)}</dd></div><div><dt>Recall</dt><dd>{pct(m.recall)}</dd></div><div><dt>ROC-AUC</dt><dd>{rocAuc(samples).toFixed(2)}</dd></div></dl>
      </div>
      <div className="explain">
        <h3>Evals: know when it's wrong</h3>
        <p className="say" aria-live="polite">{say}</p>
        <label htmlFor="cut">Pass mark: {(t / 100).toFixed(2)}</label>
        <input id="cut" type="range" min="5" max="95" value={t} onChange={(e) => setT(+e.target.value)} />
        <p>Moving the pass mark trades precision for recall. ROC-AUC stays the same, because it measures how well the model ranks good above bad.</p>
        <p className="used">Where I use it: SanskritAI reached 0.94 ROC-AUC on 1,500+ synthetic samples, and ORACLE X passed 41 of 41 checks in its latest run. The balls here are sample data.</p>
      </div>
    </>
  );
}
