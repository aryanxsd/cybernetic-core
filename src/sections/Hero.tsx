import { useCallback, useEffect, useRef, useState } from "react";
import type { Move, Phase } from "../three/HeroScene";
import type { Making } from "../three/Machine3D";
import { links, runs } from "../data";
import { clunk } from "../lib/sfx";
import { HeroScene } from "../three/lazy";
import { Result } from "./Result";
import { Wardrobe } from "./Wardrobe";

const moves: { name: string; move: NonNullable<Move> }[] = [
  { name: "Wave", move: { pose: "wave", say: "Hi, I'm Priyanshu!" } },
  { name: "Dance", move: { pose: "dance", say: "My all-tests-passed dance" } },
  { name: "Jump", move: { pose: "jump", say: "Howzat!" } },
  { name: "Spin", move: { pose: "spin", say: "Context refreshed" } },
];
const STEP_MS = 1500;

export function Hero({ motion }: { motion: boolean }) {
  const [phase, setPhase] = useState<Phase>("off");
  const [making, setMaking] = useState<Making>(null);
  const [move, setMove] = useState<Move>(null);
  const timers = useRef<number[]>([]), next = useRef(0), rest = useRef(0), count = useRef(0);
  const lit = phase === "on", starting = phase === "reach" || phase === "pull";
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => () => { clear(); clearTimeout(rest.current); }, []);

  const make = useCallback((i: number) => {
    clear();
    const id = ++count.current, run = runs[i], at = (step: number) => setMaking({ run, step, id });
    if (!motion) return at(4);
    at(0);
    timers.current = [1, 2, 3, 4].map((step) => window.setTimeout(() => at(step), step * STEP_MS));
  }, [motion]);

  // Any problem can also wake the machine.
  const pick = (i: number) => {
    if (starting) return;
    if (lit) return make(i);
    clear();
    if (!motion) { setPhase("on"); return make(i); }
    setPhase("reach");
    timers.current = [
      window.setTimeout(() => { setPhase("pull"); clunk(); }, 550),
      window.setTimeout(() => { setPhase("on"); make(i); }, 1150),
    ];
  };
  const stop = () => { clear(); setPhase("off"); setMaking(null); };
  const play = (i: number) => {
    clearTimeout(rest.current);
    next.current = (i + 1) % moves.length;
    setMove(moves[i].move);
    rest.current = window.setTimeout(() => setMove(null), 2800);
  };

  const step = making?.step ?? -1;
  return (
    <section id="top" className={`hero ${lit ? "is-on" : ""}`}>
      <div className="hero-main">
        <div className="hero-stage"><HeroScene phase={phase} motion={motion} making={making} move={starting ? null : move} onPoke={() => play(next.current)} /></div>
        <div className="hero-text">
          <h1>Priyanshu Aryan</h1>
          <p className="lead">I build AI features and the backend that runs them: agents, MCP connectors, voice, and the APIs underneath.</p>
          <p className="now">Platform engineering intern at EagleView, Bengaluru</p>
          <div className="row">
            {lit
              ? <><a className="btn" href="#labs">See how it works</a><button type="button" className="btn ghost" onClick={stop}>Stop the machine</button></>
              : <><button type="button" className="btn" onClick={() => pick(0)} disabled={starting}>{starting ? "Starting…" : "Start the machine"}</button><a className="btn ghost" href={links.resume}>Résumé (PDF)</a></>}
          </div>
          <div className="moves" role="group" aria-label="Play with the character">
            {moves.map((m, i) => <button key={m.name} type="button" onClick={() => play(i)}>{m.name}</button>)}
            <Wardrobe />
          </div>
          <p className="hidden" role="status">{move?.say}</p>
        </div>
      </div>
      <div className="desk">
        <div>
          <h2>Give the machine a problem</h2>
          <div className="chips">{runs.map((r, i) => <button key={r.crate} type="button" aria-pressed={making?.run === r} disabled={starting} onClick={() => pick(i)}>{r.problem}</button>)}</div>
        </div>
        <div>
          <h2>What happens inside</h2>
          {making
            ? <ol>{making.run.steps.map((s, i) => <li key={s} className={step > i + 1 ? "done" : step === i + 1 ? "now-step" : ""}>{s}</li>)}</ol>
            : <p>Three steps, shown on the machine's screen.</p>}
        </div>
        <div aria-live="polite">
          <h2>What comes out</h2>
          {step === 4 && making ? <Result key={making.id} run={making.run} /> : <p>{making ? "Working on it…" : "Pick a problem to see a demo result."}</p>}
        </div>
      </div>
    </section>
  );
}
