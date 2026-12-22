import { bench, skills } from "../data";
import { BenchScene } from "../three/lazy";

export function Skills({ motion }: { motion: boolean }) {
  return (
    <section id="skills" className="band light">
      <h2>Tools on the wall</h2>
      <div className="pegs">
        {skills.map((s) => <div className="peg" key={s.name}><h3>{s.name}</h3><p>{s.proof}</p><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
      </div>
      <div className="bench">
        <BenchScene motion={motion} />
        <div>
          <h3>On the workbench</h3>
          <dl>{bench.map((b) => <div key={b.name}><dt>{b.name}</dt><dd><ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul></dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
