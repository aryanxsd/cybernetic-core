import { useMemo, useState } from "react";
import { matchJob, type Level } from "../lib/match";
import { FitScene } from "../three/lazy";
import { mailto } from "./Contact";

const sample = `AI Engineer (entry level)
You will build LLM features and AI agents, and the REST APIs behind them.
Python, FastAPI and PostgreSQL. RAG with a vector database. Docker and AWS.
You write evals and care about observability. LangChain or Azure is a plus.`;
const groups: { level: Level; title: string }[] = [
  { level: "have", title: "I've used it" }, { level: "bench", title: "On my workbench" }, { level: "gap", title: "Not on this site" },
];

export function JobFit({ motion }: { motion: boolean }) {
  const [post, setPost] = useState("");
  const found = useMemo(() => matchJob(post), [post]);
  const have = found.filter((f) => f.level === "have");
  const note = `Hi Priyanshu,\n\nI have a role that asks for: ${found.map((f) => f.name).join(", ")}.\n\n`;
  return (
    <section id="fit" className="band fit">
      <div>
        <h2>Hiring? Check the fit</h2>
        <p className="intro">Paste a job post. It stays in your browser.</p>
        <label htmlFor="post">Job post</label>
        <textarea id="post" rows={8} maxLength={20000} value={post} onChange={(e) => setPost(e.target.value)} />
        <div className="chips"><button type="button" onClick={() => setPost(sample)}>Try a sample</button>{post && <button type="button" onClick={() => setPost("")}>Clear</button>}</div>
      </div>
      <div className="fit-out">
        <FitScene motion={motion} state={!post.trim() ? "wait" : have.length > found.length / 2 ? "yes" : "talk"} />
        <div aria-live="polite">
          {found.length > 0 && <p className="tally"><b>{have.length} of {found.length}</b> skills in this post are ones I've used</p>}
          {post.trim() && !found.length && <p>No skills I recognise in that text yet. Paste the requirements part of the post.</p>}
          {groups.map(({ level, title }) => {
            const items = found.filter((f) => f.level === level);
            return items.length > 0 && <div key={level} className={`fit-${level}`}><h3>{title}</h3><ul>{items.map((f) => <li key={f.name} title={f.proof || undefined}>{f.name}</li>)}</ul></div>;
          })}
          {have.length > 0 && <a className="btn" href={mailto("a hiring team", note)}>Email me about this role</a>}
        </div>
      </div>
    </section>
  );
}
