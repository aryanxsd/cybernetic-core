import { useCallback, useEffect, useRef, useState } from "react";
import type { Phase } from "../three/HeroScene";
import { links } from "../data";
import { clunk } from "../lib/sfx";
import { HeroScene } from "../three/lazy";


export function Hero({ motion }: { motion: boolean }) {
  const [phase, setPhase] = useState<Phase>("off");
  const timers = useRef<number[]>([]);
  const lit = phase === "on";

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
      <div className="hero-stage"><HeroScene phase={phase} motion={motion} /></div>
      <div className="hero-text">
        <h1>Priyanshu Aryan</h1>
        <p className="lead">I build AI features and the backend that runs them: agents, MCP connectors, voice, and the APIs underneath.</p>
        <p className="now">Platform engineering intern at EagleView, Bengaluru</p>
        <div className="row">
          {lit
            ? <><a className="btn" href="#labs">See how it works</a><button type="button" className="btn ghost" onClick={() => setPhase("off")}>Stop the machine</button></>
            : <><button type="button" className="btn" onClick={start} disabled={phase !== "off"}>{phase === "off" ? "Start the machine" : "Starting…"}</button><a className="btn ghost" href={links.resume}>Résumé (PDF)</a></>}
        </div>
      </div>
    </section>
  );
}
