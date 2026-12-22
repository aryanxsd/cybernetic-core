import { Bot } from "../art/Bot";
import { Engineer } from "../art/Engineer";
import { jobs, type Job } from "../data";
import { useInView } from "../lib/useInView";

const Scene = ({ scene }: { scene: Job["scene"] }) => (
  <div className={`scene ${scene}`}>
    {scene === "platform" && <><Engineer pose="carry" prop={<g><rect x="128" y="160" width="84" height="62" rx="6" fill="#d9903d" /><path d="M128 178h84M128 206h84" stroke="#b56f22" strokeWidth="5" /></g>} /><div className="stack">{["Python", "n8n", "MCP"].map((b) => <span key={b}>{b}</span>)}</div></>}
    {scene === "voice" && <><Engineer pose="talk" /><div className="wave">{[30, 60, 95, 50, 80, 40, 65, 25].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * -0.13}s` }} />)}</div><Bot kind="planner" /></>}
    {scene === "build" && <><Engineer pose="hammer" /><div className="blocks"><i /><i /><i /><i /><i /></div></>}
  </div>
);

export function Work() {
  const ref = useInView<HTMLElement>();
  return (
    <section id="work" ref={ref} className="band teal">
      <h2>Where I've worked</h2>
      {jobs.map((j) => (
        <article className="job" key={j.company}>
          <Scene scene={j.scene} />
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
