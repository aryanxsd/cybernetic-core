import { useState } from "react";
import { runToolCall } from "../lib/tools";
import type { BotKind } from "../three/Bot3D";
import { BotRow } from "../three/lazy";

const presets: [string, string][] = [
  ["Good call", '{ "item": "milk", "qty": 2 }'], ["Wrong type", '{ "item": "milk", "qty": "two" }'],
  ["Made-up item", '{ "item": "moon rice", "qty": 1 }'], ["Sets its own price", '{ "item": "tea", "qty": 1, "price": 1 }'],
];

export function ToolLab({ motion }: { motion: boolean }) {
  const [raw, setRaw] = useState(presets[0][1]);
  const r = runToolCall(raw);
  const gates: { name: string; bot: BotKind; state: "ok" | "bad" | "wait"; note: string }[] = [
    { name: "Model", bot: "chief", state: r.ok || r.stage !== "parse" ? "ok" : "bad", note: "writes a call" },
    { name: "Checker", bot: "clerk", state: r.ok ? "ok" : r.stage === "schema" ? "bad" : "wait", note: "tests the schema" },
    { name: "Code", bot: "plug", state: r.ok ? "ok" : "wait", note: "looks up the price" },
  ];
  return (
    <>
      <div className="stage">
        <div className="gates">
          <BotRow motion={motion} label="Model, checker and code in a row" bots={gates.map((g) => ({ kind: g.bot, on: g.state !== "wait" }))} />
          {gates.map((g) => <div key={g.name} className={`node gate ${g.state}`}><strong>{g.name}</strong><span>{g.note}</span><b className="lamp">{g.state === "ok" ? "Passed" : g.state === "bad" ? "Stopped" : "Waiting"}</b></div>)}</div>
        <div className="receipt" aria-live="polite">{r.ok ? <><span>{r.qty} × {r.item}</span><b>₹{r.total}</b></> : <><span>Sent back to the model to fix:</span>{r.errors.map((e) => <b key={e} className="err">{e}</b>)}</>}</div>
      </div>
      <div className="explain">
        <h3>Tool calling: the model asks, code decides</h3>
        <p className="say">A model can only suggest a call. Checked code runs it. Break the call below and see where it stops.</p>
        <label htmlFor="call">Arguments for add_to_order</label>
        <textarea id="call" rows={3} spellCheck={false} value={raw} onChange={(e) => setRaw(e.target.value)} />
        <div className="chips">{presets.map(([n, v]) => <button type="button" key={n} aria-pressed={v === raw} onClick={() => setRaw(v)}>{n}</button>)}</div>
        <p className="used">Where I use it: Mohalla Agent follows this rule. The model picks items and quantities, and never sets a price. Prices here are samples.</p>
      </div>
    </>
  );
}
