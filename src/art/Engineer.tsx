import type { CSSProperties, ReactNode } from "react";

// Change these to make the character look more like you.
const LOOK = {
  skin: "#b97a50", skinShade: "#98603b", hair: "#1c1220", shirt: "#e8412b", shirtShade: "#c02f1d",
  denim: "#3d4fae", denimShade: "#2d3b88", boots: "#5a3322", lens: "#5fd3cf", brass: "#f2b01e",
};

export type Pose = "idle" | "walk" | "reach" | "pull" | "wrench" | "type" | "carry" | "wave" | "point" | "bat" | "swing" | "talk" | "hammer";

// Joint angles in degrees: left shoulder, left elbow, right shoulder, right elbow, body lean, head.
const POSES: Record<Pose, [number, number, number, number, number, number]> = {
  idle: [14, -14, -14, 14, 0, 0],
  walk: [0, -18, 0, -18, 3, 0],
  reach: [22, -30, -112, -4, 2, -8],
  pull: [34, -50, -58, 16, 9, 6],
  wrench: [28, -70, -70, -46, 4, 4],
  type: [-24, -74, -34, -66, 6, 9],
  carry: [-48, -46, -40, -58, -4, 0],
  wave: [32, -76, -146, -22, 0, -4],
  point: [26, -70, -98, -6, 0, -3],
  bat: [-42, -16, 8, -40, 6, 4],
  swing: [-96, -20, -84, -34, -8, -10],
  talk: [18, -30, -36, -92, 0, -3],
  hammer: [24, -60, -96, -40, 4, 4],
};

const J = ({ x, y, a, k, children }: { x: number; y: number; a: number; k: string; children: ReactNode }) => {
  const origin: CSSProperties = { transformOrigin: `${x}px ${y}px` };
  return (
    <g className="joint" style={{ ...origin, transform: `rotate(${a}deg)` }}>
      <g className={`m-${k}`} style={origin}>{children}</g>
    </g>
  );
};

const Hand = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="12" fill={LOOK.skin} />;

const Leg = ({ x, side }: { x: number; side: "l" | "r" }) => (
  <g className={`m-thigh-${side}`} style={{ transformOrigin: `${x}px 216px` }}>
    <path d={`M${x} 214V268`} stroke={side === "l" ? LOOK.denimShade : LOOK.denim} strokeWidth="29" strokeLinecap="round" />
    <g className={`m-shin-${side}`} style={{ transformOrigin: `${x}px 268px` }}>
      <path d={`M${x} 268V308`} stroke={side === "l" ? LOOK.denimShade : LOOK.denim} strokeWidth="26" strokeLinecap="round" />
      <path d={`M${x - 15} 330V312q0-8 8-8h16q6 0 8 6l14 6q8 4 8 14z`} fill={LOOK.boots} />
      <path d={`M${x - 15} 326h54v4h-54z`} fill="#2f1a12" />
    </g>
  </g>
);

export function EngineerFigure({ pose = "idle", prop }: { pose?: Pose; prop?: ReactNode }) {
  const [ls, le, rs, re, lean, head] = POSES[pose];
  const bat = pose === "bat" || pose === "swing";
  return (
    <g className={`eng eng-${pose}`}>
      <Leg x={92} side="l" />
      <Leg x={126} side="r" />
      <J x={110} y={216} a={lean} k="body">
        <J x={78} y={140} a={ls} k="ls">
          <path d="M78 142V182" stroke={LOOK.shirtShade} strokeWidth="25" strokeLinecap="round" />
          <J x={78} y={184} a={le} k="le">
            <path d="M78 184V222" stroke={LOOK.skinShade} strokeWidth="17" strokeLinecap="round" />
            <circle cx={78} cy={228} r="11" fill={LOOK.skinShade} />
          </J>
        </J>
        <path d="M74 146q0-24 24-24h24q24 0 24 24v72H74z" fill={LOOK.shirt} />
        <path d="M80 160h60v58q0 14-14 14H92q-14 0-14-14z" fill={LOOK.denim} />
        <path d="M74 206h72v14q0 16-16 16H90q-16 0-16-16z" fill={LOOK.denim} />
        <path d="M74 206h18v30h-2q-16 0-16-16z" fill={LOOK.denimShade} />
        <path d="M88 124v40M132 124v40" stroke={LOOK.denim} strokeWidth="10" />
        <circle cx="88" cy="166" r="4.5" fill={LOOK.brass} /><circle cx="132" cy="166" r="4.5" fill={LOOK.brass} />
        <path d="M98 176h24v12q0 8-8 8h-8q-8 0-8-8z" fill={LOOK.denimShade} />
        <path d="M112 168v14" stroke={LOOK.brass} strokeWidth="4" strokeLinecap="round" />
        <path d="M74 206h72" stroke="#5a3322" strokeWidth="9" /><rect x="103" y="200" width="15" height="12" rx="2" fill={LOOK.brass} />
        <J x={110} y={118} a={head} k="head">
          <path d="M100 100h22v24q-11 10-22 0z" fill={LOOK.skinShade} />
          <circle cx="75" cy="76" r="8" fill={LOOK.skinShade} />
          <path d="M74 60q0-34 37-34t37 34v18q0 34-37 34T74 78z" fill={LOOK.skin} />
          <path d="M70 72q-8-52 40-54 46-2 42 40-8-10-20-12-26 4-48-2-6 10-6 28z" fill={LOOK.hair} />
          <path d="M92 20q14-14 34-6 16 2 22 16-24-10-56-10z" fill={LOOK.hair} />
          <path d="M70 44q40 10 80 2" stroke="#5a3322" strokeWidth="7" fill="none" />
          <g><circle cx="102" cy="43" r="13" fill={LOOK.brass} /><circle cx="102" cy="43" r="8.5" fill={LOOK.lens} />
            <circle cx="132" cy="42" r="13" fill={LOOK.brass} /><circle cx="132" cy="42" r="8.5" fill={LOOK.lens} />
            <path d="M97 40l5-4M127 39l5-4" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g>
          <g className="blink" fill="#1c1220"><ellipse cx="106" cy="76" rx="4.6" ry="6" /><ellipse cx="135" cy="76" rx="4.6" ry="6" /></g>
          <path d="M98 64q7-5 14-1M129 63q7-4 13 1" stroke={LOOK.hair} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M122 78q7 8-1 11" stroke={LOOK.skinShade} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path className="mouth" d="M108 95q12 11 24 0z" fill="#fff" stroke="#7a2f22" strokeWidth="3" strokeLinejoin="round" />
        </J>
        {prop && <g className="held">{prop}</g>}
        <J x={142} y={140} a={rs} k="rs">
          <path d="M142 142V182" stroke={LOOK.shirt} strokeWidth="26" strokeLinecap="round" />
          <path d="M142 182v3" stroke={LOOK.shirtShade} strokeWidth="26" />
          <J x={142} y={184} a={re} k="re">
            {bat && <g transform="rotate(-20 142 228)"><path d="M142 214v30" stroke="#2a1638" strokeWidth="9" strokeLinecap="round" /><path d="M132 244h20v78q-10 10-20 0z" fill="#f3d08a" /><path d="M146 244h6v78q-3 4-6 5z" fill="#d3a75a" /></g>}
            {pose === "wrench" && <g transform="rotate(150 142 228)"><path d="M142 226V172" stroke="#8d93a8" strokeWidth="11" strokeLinecap="round" /><path d="M126 164a17 17 0 1 0 32 0l-9 9h-14z" fill="#b9bfd1" /></g>}
            {pose === "hammer" && <g transform="rotate(155 142 228)"><path d="M142 238V170" stroke="#d3a75a" strokeWidth="9" strokeLinecap="round" /><rect x="122" y="154" width="42" height="22" rx="4" fill="#8d93a8" /></g>}
            <path d="M142 184V222" stroke={LOOK.skin} strokeWidth="18" strokeLinecap="round" />
            <Hand x={142} y={228} />
          </J>
        </J>
      </J>
    </g>
  );
}

export const Engineer = ({ pose, prop, flip, className = "" }: { pose?: Pose; prop?: ReactNode; flip?: boolean; className?: string }) => (
  <svg className={`engineer ${className}`} viewBox="0 0 240 340" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
    <ellipse cx="112" cy="331" rx="66" ry="7" fill="#1c1220" opacity=".22" />
    <EngineerFigure pose={pose} prop={prop} />
  </svg>
);
