import { BotFigure } from "./Bot";
import { EngineerFigure, type Pose } from "./Engineer";

const Gear = ({ x, y, r, teeth, fill, back, hole = "#0a4f54" }: { x: number; y: number; r: number; teeth: number; fill: string; back?: boolean; hole?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={back ? "spin back" : "spin"}>
      {Array.from({ length: teeth }, (_, i) => <rect key={i} x={-r * 0.14} y={-r * 1.2} width={r * 0.28} height={r * 0.5} rx={r * 0.05} fill={fill} transform={`rotate(${(360 / teeth) * i})`} />)}
      <circle r={r} fill={fill} /><circle r={r * 0.62} fill={hole} opacity=".35" />
      <path d={`M0 ${-r * 0.7}V${r * 0.7}M${-r * 0.7} 0H${r * 0.7}`} stroke={fill} strokeWidth={r * 0.2} /><circle r={r * 0.24} fill={hole === "#ffc533" ? hole : "#2a1638"} />
    </g>
  </g>
);

const crates = ["ORACLE X", "SanskritAI", "Mohalla", "MCP"];

export function Workshop({ pose, lit, leverDown }: { pose: Pose; lit: boolean; leverDown: boolean }) {
  return (
    <svg className={`workshop ${lit ? "lit" : ""}`} viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="enamel" x1="0" x2="1"><stop offset="0" stopColor="#1cb0aa" /><stop offset="1" stopColor="#0b7f80" /></linearGradient>
        <linearGradient id="steel" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c9cee0" /><stop offset="1" stopColor="#7f859e" /></linearGradient>
        <radialGradient id="torch"><stop offset=".45" stopColor="#000" /><stop offset="1" stopColor="#fff" /></radialGradient>
        <linearGradient id="light" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff6e3" stopOpacity=".6" /><stop offset="1" stopColor="#fff6e3" stopOpacity="0" /></linearGradient>
        <clipPath id="chute"><rect x="1160" y="480" width="460" height="140" /></clipPath>
        <mask id="dark"><rect width="1600" height="760" fill="#fff" /><ellipse cx="620" cy="540" rx="250" ry="250" fill="url(#torch)" /></mask>
        <clipPath id="win"><path d="M1300 380V210q0-90 120-90t120 90v170z" /></clipPath>
        <clipPath id="port"><circle cx="960" cy="480" r="104" /></clipPath>
      </defs>

      <rect width="1600" height="760" fill="#ffc533" />
      <g opacity=".5"><Gear x={1480} y={60} r={120} teeth={12} fill="#f5b012" hole="#ffc533" /><Gear x={660} y={90} r={80} teeth={10} fill="#f5b012" back hole="#ffc533" /></g>
      {[600, 1010, 1400].map((x) => <path key={x} className="glow" d={`M${x - 24} 44 L${x - 170} 400 H${x + 170} L${x + 24} 44z`} fill="url(#light)" />)}
      {/* window with the metro going by */}
      <path d="M1284 396V210q0-106 136-106t136 106v186z" fill="#2a1638" />
      <g clipPath="url(#win)">
        <rect x="1290" y="110" width="260" height="280" fill="#8fdcf0" />
        <circle cx="1480" cy="180" r="30" fill="#fff3c4" />
        <path d="M1290 330v-60h36v-34h40v50h30v-70h44v44h40v-26h70v96z" fill="#5bb3d6" />
        <path d="M1290 336h260" stroke="#f7e8cb" strokeWidth="12" /><path d="M1330 340v60M1420 340v60M1510 340v60" stroke="#d8bf93" strokeWidth="14" />
        <g className="metro"><rect x="1300" y="300" width="190" height="32" rx="8" fill="#7a3fa0" /><path d="M1312 312h166" stroke="#fff6e3" strokeWidth="11" strokeDasharray="22 8" /></g>
      </g>
      <path d="M1420 110v276M1290 250h260" stroke="#2a1638" strokeWidth="8" />

      {/* floor */}
      <rect y="686" width="1600" height="74" fill="#c4561f" /><rect y="686" width="1600" height="12" fill="#e0702f" />

      {/* pipes */}
      <path d="M1130 260V120q0-40 40-40h70V-10" stroke="#0a6468" strokeWidth="44" fill="none" /><path d="M1122 260V120q0-48 48-48h62V-10" stroke="#19a7a1" strokeWidth="12" fill="none" />
      <g fill="#f2b01e"><rect x="1100" y="222" width="60" height="22" rx="5" /><rect x="1210" y="30" width="60" height="20" rx="5" /></g>
      <g className="puffs" fill="#fff6e3"><circle cx="760" cy="190" r="18" /><circle cx="742" cy="170" r="24" /><circle cx="766" cy="150" r="16" /></g>
      <path d="M764 260v-56" stroke="#7f859e" strokeWidth="26" /><path d="M744 200h40" stroke="#c9cee0" strokeWidth="14" strokeLinecap="round" />

      {/* hopper and the bot that feeds it */}
      <g className="ideas">{[0, 1, 2].map((i) => <g key={i} className={`idea i${i}`}><rect x="852" y="70" width="42" height="32" rx="3" fill="#fff" /><path d="M860 81h26M860 91h16" stroke="#e8412b" strokeWidth="4" /></g>)}</g>
      <path d="M800 166h150l-36 94h-78z" fill="#e8412b" /><path d="M800 166h40l12 94h-16z" fill="#c02f1d" /><rect x="790" y="152" width="170" height="20" rx="8" fill="#ff6a4d" />
      <text x="876" y="212" className="svg-label" fill="#fff" fontSize="26">ideas</text>
      <svg x="968" y="120" width="112" height="140" viewBox="0 0 120 150" overflow="visible" className="feeder"><BotFigure kind="scout" /></svg>

      {/* machine body */}
      <rect x="735" y="250" width="500" height="438" rx="34" fill="#0a6468" /><rect x="735" y="250" width="488" height="428" rx="34" fill="url(#enamel)" />
      <path d="M752 284q4-20 24-20h330" stroke="#7fe0d8" strokeWidth="8" fill="none" strokeLinecap="round" />
      <rect x="735" y="640" width="500" height="48" fill="#084b50" />
      {[772, 1186].map((x) => [290, 612].map((y) => <circle key={x + y} cx={x} cy={y} r="8" fill="#f2b01e" />))}
      {/* gears */}
      <circle cx="960" cy="480" r="128" fill="#f2b01e" /><circle cx="960" cy="480" r="104" fill="#073b40" />
      {[0, 60, 120, 180, 240, 300].map((d) => <circle key={d} cx="960" cy="364" r="7" fill="#a86f00" transform={`rotate(${d} 960 480)`} />)}
      <g clipPath="url(#port)"><Gear x={922} y={510} r={52} teeth={10} fill="#ffc533" hole="#073b40" /><Gear x={1014} y={448} r={38} teeth={8} fill="#ff6a4d" back hole="#073b40" /><Gear x={1030} y={552} r={34} teeth={8} fill="#c9cee0" back hole="#073b40" /></g>
      <path d="M886 428q28-34 70-38" stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" opacity=".5" />
      {/* gauge */}
      <circle cx="826" cy="340" r="44" fill="#f2b01e" /><circle cx="826" cy="340" r="35" fill="#fffaf0" /><path d="M802 352a26 26 0 0 1 40-32" stroke="#19a7a1" strokeWidth="6" fill="none" /><path d="M843 321a26 26 0 0 1 8 28" stroke="#e8412b" strokeWidth="6" fill="none" />
      <path className="needle" d="M826 342V314" stroke="#2a1638" strokeWidth="6" strokeLinecap="round" /><circle cx="826" cy="342" r="6" fill="#2a1638" />
      {/* screen face */}
      <rect x="1064" y="290" width="138" height="88" rx="14" fill="#2a1638" />
      <g className="screen-off" stroke="#8a6bd8" strokeWidth="8" strokeLinecap="round"><path d="M1096 330h22M1148 330h22" /></g>
      <g className="screen-on" fill="#7ff0df"><rect className="blink" x="1098" y="314" width="16" height="26" rx="8" /><rect className="blink" x="1152" y="314" width="16" height="26" rx="8" /><path d="M1118 350q15 12 30 0" stroke="#7ff0df" strokeWidth="6" fill="none" strokeLinecap="round" /></g>
      <g className="bulbs">{[0, 1, 2, 3].map((i) => <circle key={i} className={`b${i}`} cx={1082 + i * 34} cy="406" r="10" />)}</g>
      <rect x="772" y="636" width="180" height="34" rx="6" fill="#f2b01e" /><text x="862" y="661" className="svg-label" fill="#2a1638" fontSize="24">Workshop No. 1</text>

      {/* conveyor */}
      <svg x="1330" y="446" width="124" height="155" viewBox="0 0 120 150" overflow="visible"><BotFigure kind="skeptic" /></svg>
      <rect x="1140" y="500" width="120" height="124" rx="10" fill="#084b50" /><path d="M1156 516h104v92h-104z" fill="#042c30" />
      <g clipPath="url(#chute)">{crates.map((c, i) => <g key={c} className={`crate k${i}`}><rect x="1150" y="526" width="128" height="84" rx="6" fill="#d9903d" /><path d="M1150 546h128M1150 592h128" stroke="#b56f22" strokeWidth="5" /><rect x="1160" y="552" width="108" height="34" rx="3" fill="#fff6e3" /><text x="1214" y="576" className="svg-label" fill="#2a1638" fontSize="21">{c}</text></g>)}</g>
      <rect x="1180" y="610" width="440" height="26" rx="13" fill="#2a1638" /><path className="belt" d="M1196 614h420" stroke="#8a6bd8" strokeWidth="5" strokeDasharray="22 18" />
      {[1216, 1316, 1416, 1516].map((x) => <g key={x}><path d={`M${x} 640v46`} stroke="#7f859e" strokeWidth="14" /><circle cx={x} cy="640" r="16" fill="url(#steel)" /><circle cx={x} cy="640" r="6" fill="#2a1638" /></g>)}

      {/* dog */}
      <g className="dog" transform="translate(236 616)">
        <path className="tail" d="M6 52q-26-4-24-26" stroke="#b56f22" strokeWidth="11" fill="none" strokeLinecap="round" />
        <path d="M0 72q-4-40 40-40h44q30 0 30 40z" fill="#d9903d" /><path d="M20 72q0-14 18-14h44q14 0 14 14z" fill="#f7e8cb" />
        <g className="dog-head"><path d="M78 40q0-28 28-28 34 0 36 30 0 18-28 18-36 0-36-20z" fill="#d9903d" /><path d="M88 18 82-6l22 16z" fill="#b56f22" /><path d="M118 14l18-18 4 28z" fill="#b56f22" /><circle cx="140" cy="38" r="6" fill="#2a1638" />
          <g className="dog-awake" fill="#2a1638"><circle cx="112" cy="32" r="4.5" /></g><path className="dog-asleep" d="M105 33q7 5 14 0" stroke="#2a1638" strokeWidth="4" fill="none" strokeLinecap="round" /></g>
        <g className="zz svg-label" fill="#fff6e3"><text x="150" y="0" fontSize="26">z</text><text x="170" y="-22" fontSize="34">z</text></g>
      </g>

      {/* chai on a stool */}
      <path d="M446 640v48M494 640v48" stroke="#5a3322" strokeWidth="9" /><rect x="432" y="630" width="76" height="13" rx="5" fill="#8a5230" /><path d="M456 600h28l-4 30h-20z" fill="#fff6e3" /><path d="M458 607h24l-3 20h-18z" fill="#c4702f" />
      <path className="steam" d="M464 592q-6-9 0-18t0-18M476 592q-6-9 0-18t0-18" stroke="#fff6e3" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* lever */}
      <rect x="722" y="486" width="28" height="74" rx="8" fill="#7f859e" />
      <g className="lever" style={{ transform: `rotate(${leverDown ? -78 : 0}deg)` }}><path d="M735 520 690 464" stroke="#c9cee0" strokeWidth="13" strokeLinecap="round" /><circle cx="687" cy="460" r="17" fill="#e8412b" /><circle cx="682" cy="455" r="5" fill="#ff9c86" /></g>
      <circle cx="735" cy="522" r="13" fill="#2a1638" />

      <ellipse cx="585" cy="692" rx="76" ry="9" fill="#5a1f10" opacity=".4" />
      <svg x="470" y="358" width="240" height="340" viewBox="0 0 240 340" overflow="visible"><EngineerFigure pose={pose} /></svg>

      <rect className="night" width="1600" height="760" fill="#1d0e28" mask="url(#dark)" />
      <g className="lamps">{[600, 1010, 1400].map((x) => <g key={x}><path d={`M${x} -4v26`} stroke="#2a1638" strokeWidth="5" /><path d={`M${x - 42} 46q4-28 42-28t42 28z`} fill="#2a1638" /><ellipse className="bulb" cx={x} cy="47" rx="20" ry="7" /></g>)}</g>
    </svg>
  );
}
