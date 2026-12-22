import { useEffect, useRef, useState } from "react";
import { Bot } from "../art/Bot";
import { Engineer } from "../art/Engineer";
import { research } from "../data";
import { knock } from "../lib/sfx";
import { useInView } from "../lib/useInView";

const runs = [1, 4, 2, 6, 1, 4, 6];

export function Story({ motion }: { motion: boolean }) {
  const ref = useInView<HTMLElement>();
  const [ball, setBall] = useState<"ready" | "in" | "hit">("ready");
  const [score, setScore] = useState({ total: 0, balls: 0, last: 0 });
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const play = () => {
    const wait = motion ? 1 : 0;
    setBall("in");
    timers.current = [
      window.setTimeout(() => {
        setBall("hit"); knock();
        setScore((s) => { const last = runs[s.balls % runs.length]; return { total: s.total + last, balls: s.balls + 1, last }; });
      }, 700 * wait),
      window.setTimeout(() => setBall("ready"), 1700 * wait + 10),
    ];
  };
  return (
    <section id="story" ref={ref} className="band verm">
      <div className="story">
        <div>
          <h2>Before the machines, cricket</h2>
          <p>My father played district-level cricket. I played for my district too, and club cricket in Delhi. Money and family responsibilities meant I had to step away.</p>
          <p>It taught me that talent and opportunity don't always meet. Good players go unseen because they lack money, access or the right contacts.</p>
          <p>That is why I'm working on SportsIn, a place for grassroots athletes to show what they can do and be found by scouts and academies.</p>
        </div>
        <div className="pitch">
          <Engineer pose={ball === "hit" ? "swing" : "bat"} />
          <Bot kind="scout" className="bowler" />
          <i className={`ball ${ball}`} />
          <div className="scoreboard" aria-live="polite"><b>{score.total}</b> {score.balls ? `${score.total === 1 ? "run" : "runs"} off ${score.balls} ${score.balls === 1 ? "ball" : "balls"}, last shot ${score.last}` : "runs, waiting to bat"}</div>
          <button type="button" className="btn" onClick={play} disabled={ball !== "ready"}>Bowl a ball</button>
        </div>
      </div>
      <div className="papers">
        <div><h3>Amrita Vishwa Vidyapeetham</h3><p>B.Tech in Electronics and Computer Engineering (Computer Science), 2022 to 2026</p></div>
        {research.map((r) => <div key={r.title}><h3>{r.title}</h3><p>{r.kind}</p></div>)}
      </div>
    </section>
  );
}
