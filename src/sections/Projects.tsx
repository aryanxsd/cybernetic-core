import { Bot, type BotKind } from "../art/Bot";
import { Engineer } from "../art/Engineer";
import { featured, projects, type Project } from "../data";
import { useInView } from "../lib/useInView";

const Links = ({ p }: { p: Project }) => (p.live || p.code ? <p className="plinks">{p.live && <a className="btn" href={p.live}>Open {p.name}</a>}{p.code && <a className="btn ghost" href={p.code} aria-label={`${p.name} code on GitHub`}>Code</a>}</p> : null);
const council: BotKind[] = ["scout", "analyst", "chief", "skeptic", "clerk", "planner"];

export function Projects() {
  const ref = useInView<HTMLElement>();
  const [oracle, sanskrit] = featured;
  return (
    <section id="projects" ref={ref} className="band mango">
      <h2>What came off the belt</h2>
      <div className="feature">
        <div className="art plum"><div className="council">{council.map((k) => <Bot key={k} kind={k} />)}</div><p><b>282</b> tests passing</p><p><b>41/41</b> eval checks, latest run</p></div>
        <div><h3>{oracle.name}</h3><p className="what">{oracle.what}</p><p>{oracle.body}</p><p className="tags">{oracle.tools.join(", ")}</p><Links p={oracle} /></div>
      </div>
      <div className="feature swap">
        <div className="art verm"><div className="speak"><Engineer pose="talk" /><div><span lang="sa" className="deva">नमस्ते</span><div className="wave">{[40, 75, 55, 95, 60, 85, 35, 70, 45].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * -0.11}s` }} />)}</div></div></div><p><b>0.94</b> ROC-AUC on 1,500+ synthetic samples</p></div>
        <div><h3>{sanskrit.name}</h3><p className="what">{sanskrit.what}</p><p>{sanskrit.body}</p><p className="tags">{sanskrit.tools.join(", ")}</p><Links p={sanskrit} /></div>
      </div>
      <div className="crate-grid">
        {projects.map((p) => <article key={p.name}><h3>{p.name}</h3><p className="what">{p.what}</p><p>{p.body}</p><p className="tags">{p.tools.join(", ")}</p><Links p={p} /></article>)}
      </div>
    </section>
  );
}
