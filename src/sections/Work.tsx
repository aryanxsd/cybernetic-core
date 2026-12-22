import { jobs } from "../data";
import { WorkScene } from "../three/lazy";

export function Work({ motion }: { motion: boolean }) {
  return (
    <section id="work" className="band">
      <h2>Where I've worked</h2>
      {jobs.map((j) => (
        <article className="job" key={j.company}>
          <div className="scene"><WorkScene scene={j.scene} motion={motion} /></div>
          <div>
            <h3>{j.url ? <a href={j.url}>{j.company}</a> : j.company}</h3>
            <p className="role">{j.role}, {j.when}</p>
            <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="tags">{j.tools.join(", ")}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
