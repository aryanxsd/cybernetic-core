import { featured, projects, slug, type Project } from "../data";
import { CouncilScene, SpeakScene } from "../three/lazy";

const Links = ({ p }: { p: Project }) => (p.live || p.code ? <p className="plinks">{p.live && <a className="btn" href={p.live}>Open {p.name}</a>}{p.code && <a className="btn ghost" href={p.code} aria-label={`${p.name} code on GitHub`}>Code</a>}</p> : null);

export function Projects({ motion }: { motion: boolean }) {
  const [oracle, sanskrit] = featured;
  return (
    <section id="projects" className="band">
      <h2>What came off the belt</h2>
      <div className="feature" id={slug(oracle.name)}>
        <div className="art"><CouncilScene motion={motion} /><p className="nums"><span><b>282</b> tests passing</span><span><b>41/41</b> eval checks, latest run</span></p></div>
        <div><h3>{oracle.name}</h3><p className="what">{oracle.what}</p><p>{oracle.body}</p><p className="tags">{oracle.tools.join(", ")}</p><Links p={oracle} /></div>
      </div>
      <div className="feature swap" id={slug(sanskrit.name)}>
        <div className="art"><SpeakScene motion={motion} /><p className="nums"><span><b>0.94</b> ROC-AUC on 1,500+ synthetic samples</span></p></div>
        <div><h3>{sanskrit.name}</h3><p className="what">{sanskrit.what}</p><p>{sanskrit.body}</p><p className="tags">{sanskrit.tools.join(", ")}</p><Links p={sanskrit} /></div>
      </div>
      <div className="crate-grid">
        {projects.map((p) => <article key={p.name} id={slug(p.name)}><h3>{p.name}</h3><p className="what">{p.what}</p><p>{p.body}</p><p className="tags">{p.tools.join(", ")}</p><Links p={p} /></article>)}
      </div>
    </section>
  );
}
