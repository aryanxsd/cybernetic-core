import { useMemo, useState } from "react";
import { answer, chunks, MIN_SCORE, retrieve } from "../lib/rag";
import { RagScene } from "../three/lazy";

const asks = ["Which projects use voice?", "What does the Skeptic agent do?", "Did he play cricket?", "What is his salary?"];
const TOP = 3;

export function RagLab({ motion }: { motion: boolean }) {
  const [q, setQ] = useState(asks[0]);
  const hits = useMemo(() => retrieve(q), [q]);
  const result = answer(hits);
  const picked = hits.slice(0, TOP).filter((h) => h.score >= MIN_SCORE);
  const score = new Map(hits.map((h) => [h.id, h.score]));
  return (
    <>
      <div className="stage">
        <div className="shelf">
          <RagScene motion={motion} picked={chunks.map((c) => picked.some((p) => p.id === c.id))} />
          <ul>
            {chunks.map((c) => {
              const s = score.get(c.id) ?? 0, on = picked.some((p) => p.id === c.id);
              return <li key={c.id} className={on ? "on" : ""}><b>{c.source}</b><span className="bar"><i style={{ width: `${Math.round(s * 100)}%` }} /></span><em>{s.toFixed(2)}</em></li>;
            })}
          </ul>
        </div>
        <p className="cap">Similarity to your question. The closest notes go to the model.</p>
      </div>
      <div className="explain">
        <h3>RAG: look it up, then answer</h3>
        <label htmlFor="rag-q">Ask about me</label>
        <input id="rag-q" value={q} maxLength={160} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
        <div className="chips">{asks.map((a) => <button type="button" key={a} aria-pressed={a === q} onClick={() => setQ(a)}>{a}</button>)}</div>
        <div className="answer" aria-live="polite"><p>{result.text}</p>{result.source && <small>Source: {result.source}</small>}</div>
        <p className="used">This search runs in your browser. It compares words, so it misses synonyms; learned embeddings fix that. The answer is the closest note, with no model behind it. Where I use it: my candidate screening project.</p>
      </div>
    </>
  );
}
