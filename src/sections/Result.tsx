import type { Run } from "../data";
import { billTotal, oracleCase, order, score, spoken } from "../lib/results";

function Oracle() {
  const c = oracleCase;
  return (
    <>
      <h3>More evidence against the risk than for it</h3>
      <p className="res-sub">{c.name}, risk band: {c.band}. No fraud verdict given.</p>
      <div className="res-bar" aria-hidden="true">{c.evidence.map((e) => <i key={e.kind} className={`ev-${e.kind}`} style={{ flexGrow: e.n }} />)}</div>
      <ul className="res-key">{c.evidence.map((e) => <li key={e.kind}><i className={`ev-${e.kind}`} aria-hidden="true" />{e.label} <b>{e.n}</b></li>)}</ul>
      <p>Risk score <b>{c.first}</b>, or <b>{c.adjusted}</b> once facts counted twice are removed. The report shows both.</p>
    </>
  );
}

function Sanskrit() {
  const s = score();
  return (
    <>
      <h3>{s.percent}%: {s.right} of {s.total} sounds were right</h3>
      <div className="res-words" role="img" aria-label="The sentence split into sounds, with dh and j in the last word marked wrong">
        {spoken.map((word, i) => <span key={i}>{word.map((x, k) => <i key={k} className={x.wrong ? "wrong" : ""}>{x.sound}</i>)}</span>)}
      </div>
      <p>Practise <b className="warn">dh</b> and <b className="warn">j</b> in the last word. Watch your tongue position and airflow.</p>
    </>
  );
}

function Mohalla() {
  return (
    <>
      <h3>Order taken, bill ₹{billTotal()}</h3>
      <p className="res-sub">Customer says: “{order.said}”</p>
      <table>
        <thead className="hidden"><tr><th>Item</th><th>Quantity and price</th><th>Amount</th></tr></thead>
        <tbody>{order.lines.map((l) => <tr key={l.name}><td>{l.name}</td><td>{l.qty} {l.unit} × ₹{l.price}</td><td>₹{l.qty * l.price}</td></tr>)}</tbody>
      </table>
      <p>The shop’s speaker says: <span lang="hi">{order.soundbox}</span></p>
    </>
  );
}

function Mcp() {
  return (
    <>
      <h3>Two deploys today, both healthy</h3>
      <p className="res-sub">You ask: “What did we deploy today?”</p>
      <p className="res-call">AI app calls <code>list_deployments(day: "today")</code></p>
      <table>
        <thead className="hidden"><tr><th>Service</th><th>Time</th><th>Status</th></tr></thead>
        <tbody><tr><td>search-api</td><td>10:42</td><td>Healthy</td></tr><tr><td>web-app</td><td>11:15</td><td>Healthy</td></tr></tbody>
      </table>
    </>
  );
}

const views: Record<Run["demo"], { View: () => JSX.Element; source: string }> = {
  oracle: { View: Oracle, source: "Demo case from ORACLE X. Synthetic data." },
  sanskrit: { View: Sanskrit, source: "From a report SanskritAI produced." },
  mohalla: { View: Mohalla, source: "Test order and demo prices from the project." },
  mcp: { View: Mcp, source: "Made-up example, not EagleView data." },
};

/** The demo result first, then the way to the project. */
export function Result({ run }: { run: Run }) {
  const { View, source } = views[run.demo];
  return (
    <div className="res">
      <View />
      <div className="res-foot"><a className="btn" href={run.href}>{run.link}</a><span>{source}</span></div>
    </div>
  );
}
