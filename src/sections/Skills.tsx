import { Engineer } from "../art/Engineer";
import { learning, skills } from "../data";
import { useInView } from "../lib/useInView";

export function Skills() {
  const ref = useInView<HTMLElement>();
  return (
    <section id="skills" ref={ref} className="band cream">
      <h2>Tools on the wall</h2>
      <div className="pegs">
        {skills.map((s) => <div className="peg" key={s.name}><h3>{s.name}</h3><p>{s.proof}</p><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
      </div>
      <div className="bench">
        <Engineer pose="type" prop={<g><path d="M150 206h76l10 8h-92z" fill="#8d93a8" /><path d="M222 206l14-52h-6l-16 52z" fill="#c9cee0" /></g>} />
        <div><h3>On the workbench: currently learning</h3><ul>{learning.map((i) => <li key={i}>{i}</li>)}</ul></div>
      </div>
    </section>
  );
}
