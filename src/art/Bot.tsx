export type BotKind = "scout" | "analyst" | "clerk" | "skeptic" | "planner" | "plug" | "chief" | "user" | "store";

const C: Record<BotKind, [string, string]> = {
  scout: ["#19a7a1", "#0d7d79"], analyst: ["#ffc533", "#d99a10"], clerk: ["#f7e8cb", "#d8bf93"], skeptic: ["#e8412b", "#b52d1b"],
  planner: ["#8a6bd8", "#664ab0"], plug: ["#3d4fae", "#2d3b88"], chief: ["#f58b3c", "#cb6518"], user: ["#ef7f9a", "#c95a77"], store: ["#8d93a8", "#686e85"],
};
const ink = "#2a1638";

export function BotFigure({ kind }: { kind: BotKind }) {
  const [a, b] = C[kind];
  const eyes = <g className="blink" fill={ink}><circle cx="49" cy="52" r="5.5" /><circle cx="73" cy="52" r="5.5" /></g>;
  if (kind === "store")
    return (
      <g className="bot">
        {[96, 66, 36].map((y) => <g key={y}><path d={`M22 ${y}v26a38 13 0 0 0 76 0v-26z`} fill={y === 66 ? b : a} /><ellipse cx="60" cy={y} rx="38" ry="13" fill={y === 36 ? "#b9bfd1" : b} /></g>)}
        <g className="blink" fill={ink}><circle cx="49" cy="58" r="4.5" /><circle cx="71" cy="58" r="4.5" /></g>
      </g>
    );
  if (kind === "user")
    return (
      <g className="bot">
        <path d="M18 138q0-44 42-44t42 44z" fill="#3d4fae" /><rect x="50" y="78" width="20" height="24" rx="8" fill="#98603b" />
        <circle cx="60" cy="56" r="30" fill="#c98d62" /><path d="M27 62q-6-46 34-46 40 2 32 48-6-20-20-24-20 8-40 2-4 8-6 20z" fill="#4a2436" />
        <g className="blink" fill={ink}><circle cx="50" cy="58" r="4" /><circle cx="71" cy="58" r="4" /></g><path d="M52 70q8 7 16 0" stroke="#7a2f22" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      </g>
    );
  return (
    <g className="bot">
      <path d="M42 118v20M78 118v20" stroke={ink} strokeWidth="9" strokeLinecap="round" /><path d="M34 142h18M69 142h18" stroke={ink} strokeWidth="9" strokeLinecap="round" />
      <path d="M22 92q-14 8-10 24" className="bot-arm-l" stroke={b} strokeWidth="9" fill="none" strokeLinecap="round" />
      <rect x="24" y="78" width="72" height="46" rx="13" fill={a} /><path d="M24 104h72v7q0 13-13 13H37q-13 0-13-13z" fill={b} />
      {kind === "plug"
        ? <><path d="M44 8v22M76 8v22" stroke="#b9bfd1" strokeWidth="9" strokeLinecap="round" /><path d="M22 28h76v24q0 26-26 26H48q-26 0-26-26z" fill={a} /></>
        : kind === "scout" ? <><path d="M60 20V6" stroke={ink} strokeWidth="4" /><circle cx="60" cy="6" r="6" fill="#e8412b" /><path d="M20 76V56q0-38 40-38t40 38v20z" fill={a} /></>
        : kind === "planner" ? <><path d="M34 26 26 8M60 22V4M86 26l8-18" stroke={ink} strokeWidth="4" /><g fill="#ffc533"><circle cx="26" cy="8" r="6" /><circle cx="60" cy="5" r="6" /><circle cx="94" cy="8" r="6" /></g><rect x="22" y="24" width="76" height="52" rx="24" fill={a} /></>
        : kind === "skeptic" ? <path d="M34 20h52l16 28-14 28H32L18 48z" fill={a} />
        : kind === "chief" ? <><rect x="20" y="28" width="80" height="48" rx="12" fill={a} /><path d="M26 28q2-24 34-24t34 24z" fill="#fff6e3" /><path d="M16 28h88" stroke="#d8bf93" strokeWidth="8" strokeLinecap="round" /></>
        : <><path d="M60 24V10" stroke={ink} strokeWidth="4" /><circle cx="60" cy="9" r="6" fill={kind === "clerk" ? "#e8412b" : "#19a7a1"} /><rect x="20" y="24" width="80" height="52" rx={kind === "clerk" ? 6 : 16} fill={a} /></>}
      <rect x="32" y="36" width="58" height="31" rx="12" fill="#fffaf0" />
      {kind === "scout" ? <g><circle cx="61" cy="51" r="14" fill={ink} /><circle className="lens" cx="61" cy="51" r="7" fill="#5fd3cf" /></g>
        : kind === "skeptic" ? <g fill={ink}><path d="M42 53h14" stroke={ink} strokeWidth="6" strokeLinecap="round" /><circle cx="75" cy="53" r="6.5" /><path className="brow" d="M66 40q9-8 18 0" stroke={ink} strokeWidth="4.5" fill="none" strokeLinecap="round" /></g>
        : eyes}
      {kind === "analyst" && <g fill={ink}><rect x="42" y="100" width="7" height="14" /><rect x="55" y="92" width="7" height="22" /><rect x="68" y="96" width="7" height="18" /></g>}
      {kind === "clerk" && <g><rect x="44" y="88" width="32" height="28" rx="3" fill="#fff" /><path d="M50 97h20M50 105h14" stroke={ink} strokeWidth="3" /></g>}
      {kind === "skeptic" && <path d="M54 92q12-6 12 4 0 5-6 7v3" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />}
      <path d="M98 92q14 8 10 24" className="bot-arm-r" stroke={b} strokeWidth="9" fill="none" strokeLinecap="round" />
    </g>
  );
}

export const Bot = ({ kind, className = "" }: { kind: BotKind; className?: string }) => (
  <svg className={`bot-svg ${className}`} viewBox="0 0 120 150" aria-hidden="true"><BotFigure kind={kind} /></svg>
);
