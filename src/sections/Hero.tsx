import { useCallback, useEffect, useRef, useState } from "react";
import type { Move, Phase } from "../three/HeroScene";
import { links } from "../data";
import { clunk } from "../lib/sfx";
import { HeroScene } from "../three/lazy";
import { Wardrobe } from "./Wardrobe";


const moves: { name: string; move: NonNullable<Move> }[] = [
  { name: "Wave", move: { pose: "wave", say: "Hi, I'm Priyanshu!" } },
  { name: "Dance", move: { pose: "dance", say: "My all-tests-passed dance" } },
  { name: "Jump", move: { pose: "jump", say: "Howzat!" } },
  { name: "Spin", move: { pose: "spin", say: "Context refreshed" } },
];

export function Hero({ motion }: { motion: boolean }) {
  const [phase, setPhase] = useState<Phase>("off");
  const timers = useRef<number[]>([]);
  const lit = phase === "on";
  const [move, setMove] = useState<Move>(null);
  const next = useRef(0), rest = useRef(0);
  const play = (i: number) => {
    clearTimeout(rest.current);
    next.current = (i + 1) % moves.length;
    setMove(moves[i].move);
    rest.current = window.setTimeout(() => setMove(null), 2800);
  };
  useEffect(() => () => clearTimeout(rest.current), []);

  const start = useCallback(() => {
    timers.current.forEach(clearTimeout);
    if (!motion) return setPhase("on");
    setPhase("reach");
    timers.current = [
      window.setTimeout(() => { setPhase("pull"); clunk(); }, 550),
      window.setTimeout(() => setPhase("on"), 1150),
    ];
  }, [motion]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <section id="top" className={`hero ${lit ? "is-on" : ""}`}>
      <div className="hero-stage"><HeroScene phase={phase} motion={motion} move={phase === "off" || lit ? move : null} onPoke={() => play(next.current)} /></div>
      <div className="hero-text">
        <h1>Priyanshu Aryan</h1>
        <p className="lead">I build AI features and the backend that runs them: agents, MCP connectors, voice, and the APIs underneath.</p>
        <p className="now">Platform engineering intern at EagleView, Bengaluru</p>
        <div className="row">
          {lit
            ? <><a className="btn" href="#labs">See how it works</a><button type="button" className="btn ghost" onClick={() => setPhase("off")}>Stop the machine</button></>
            : <><button type="button" className="btn" onClick={start} disabled={phase !== "off"}>{phase === "off" ? "Start the machine" : "Starting…"}</button><a className="btn ghost" href={links.resume}>Résumé (PDF)</a></>}
        </div>
        <div className="moves" role="group" aria-label="Play with the character">
          {moves.map((m, i) => <button key={m.name} type="button" onClick={() => play(i)}>{m.name}</button>)}
          <Wardrobe />
        </div>
        <p className="hidden" role="status">{move?.say}</p>
      </div>
    </section>
  );
}
