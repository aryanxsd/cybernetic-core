import { useState } from "react";
import { claims, survives } from "../lib/council";
import type { BotKind } from "../three/Bot3D";
import { BotRow } from "../three/lazy";
import { useSteps } from "./useSteps";

const crew: { name: string; bot: BotKind; say: string }[] = [
  { name: "Investigator", bot: "scout", say: "Collects facts from the records and makes the first claims." },
  { name: "Risk Analyst", bot: "analyst", say: "Checks the score alone, without seeing the first report, so it stays independent." },
  { name: "Compliance", bot: "clerk", say: "Tests which policies really apply and lists missing evidence." },
  { name: "Skeptic", bot: "skeptic", say: "Assumes every claim is wrong until the records prove it." },
  { name: "Scenario", bot: "planner", say: "Compares doing nothing, monitoring and blocking." },
  { name: "Orchestrator", bot: "chief", say: "Writes one report from what is left, and keeps disagreements visible." },
];

export function AgentsLab({ motion }: { motion: boolean }) {
  const [skeptic, setSkeptic] = useState(true);
  const { step, controls } = useSteps(crew.length, motion);
  const judged = step >= 3;
  const off = !skeptic && step === 3;
  return (
    <>
      <div className="stage">
        <div>
          <BotRow motion={motion} label="The six agents, with the one speaking lit up" bots={crew.map((c, i) => ({ kind: c.bot, on: i === step, hidden: i === 3 && !skeptic }))} />
          <ol className="crew">
          {crew.map((c, i) => <li key={c.name} className={`${i === step ? "active" : ""} ${i === 3 && !skeptic ? "away" : ""}`}>{c.name}</li>)}
          </ol>
        </div>
        <ul className="claims">
          {claims.map((c) => {
            const drop = judged && !survives(c, skeptic);
            return <li key={c.text} className={drop ? "drop" : judged && skeptic ? "keep" : ""}><span>{c.text}</span><small>{drop ? `Dropped: ${c.challenge}` : `Evidence: ${c.indicators.join(", ")}`}</small></li>;
          })}
        </ul>
      </div>
      <div className="explain">
        <h3>Agents that argue before they answer</h3>
        <p className="say" aria-live="polite"><b>{crew[step].name}.</b> {off ? "The Skeptic is off shift, so weak claims go straight into the report." : crew[step].say}</p>
        <label className="check"><input id="skeptic" type="checkbox" checked={skeptic} onChange={(e) => setSkeptic(e.target.checked)} /> Keep the Skeptic on the team</label>
        <p className="tally"><b>{claims.filter((c) => survives(c, skeptic)).length} of {claims.length}</b> claims reach the report</p>
        {controls}
        <p className="used">Where I use it: this is the order of work in ORACLE X. The case and the rule are simplified for the demo.</p>
      </div>
    </>
  );
}
