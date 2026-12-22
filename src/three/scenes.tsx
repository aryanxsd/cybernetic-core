import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { Job } from "../data";
import { Bot3D, type BotKind } from "./Bot3D";
import { Engineer3D } from "./Engineer3D";
import { canvasTexture, mat, palette } from "./materials";
import { aim } from "./rig";
import { Crate, Holo, Voice } from "./props";
import { Stage } from "./Stage";

type M = { motion: boolean };

/* A row of robots. Column n of the canvas lines up with column n of the page grid. */
export type RowBot = { kind: BotKind; on?: boolean; hidden?: boolean };
function Packet({ from, to, n, still }: { from: number; to: number; n: number; still: boolean }) {
  const ref = useRef<THREE.Group>(null), t = useRef(still ? 1 : 0), x = (i: number) => i - (n - 1) / 2;
  useFrame((_, dt) => { t.current = Math.min(1, t.current + dt / 1.1); const k = THREE.MathUtils.smootherstep(t.current, 0, 1); ref.current?.position.set(THREE.MathUtils.lerp(x(from), x(to), k), 1.28 + Math.sin(k * Math.PI) * 0.16, 0.2); if (ref.current) ref.current.rotation.set(t.current * 5, t.current * 6, 0); });
  return <group ref={ref}><mesh material={mat.mint}><icosahedronGeometry args={[0.075, 1]} /></mesh></group>;
}
const rowLook: [number, number, number] = [0, 0.74, 0];
export function BotRow({ bots, packet, motion, label }: M & { bots: RowBot[]; packet?: { from: number; to: number; id: number }; label: string }) {
  const n = bots.length;
  return (
    <Stage className={`botrow n${n}`} cols={n} look={rowLook} motion={motion} label={label} shadow={false}>
      {bots.map((b, i) => <Bot3D key={b.kind + i} kind={b.kind} visible={!b.hidden} excited={b.on} still={!motion} position-x={i - (n - 1) / 2} scale={b.on ? 0.86 : 0.74} />)}
      {packet && <Packet key={packet.id} from={packet.from} to={packet.to} n={n} still={!motion} />}
    </Stage>
  );
}

const workLook: [number, number, number] = [0.45, 1.36, 0], workAt: [number, number, number] = [0.2, 1.7, 7];
export function WorkScene({ scene, motion }: M & { scene: Job["scene"] }) {
  const still = !motion;
  return (
    <Stage at={workAt} look={workLook} width={3.9} height={3.2} motion={motion} label={{ platform: "Priyanshu stacking blocks named Python, n8n, MCP and AWS", voice: "Priyanshu talking with a voice robot", build: "Priyanshu arranging floating app screens" }[scene]}>
      {scene === "platform" && <><Engineer3D pose="carry" still={still} position-x={-0.55} rotation-y={0.4} front={<Crate label="K8s" size={0.42} dark position={[0, 1.1, 0.56]} />} /><Crate label="Python" position={[0.85, 0.31, 0]} rotation-y={-0.2} /><Crate label="n8n" dark position={[1.55, 0.31, -0.05]} rotation-y={-0.1} /><Crate label="MCP" position={[1.2, 0.94, 0]} rotation-y={-0.25} /></>}
      {scene === "voice" && <><Engineer3D pose="talk" still={still} position-x={-0.6} rotation-y={0.45} /><Voice position={[0.72, 1.45, 0.2]} count={9} height={0.55} still={still} /><Bot3D kind="planner" position={[1.65, 0.1, 0]} rotation-y={-0.5} scale={1.2} still={still} /></>}
      {scene === "build" && <><Engineer3D pose="build" still={still} position-x={-0.4} rotation-y={0.5} /><Holo kind={0} w={0.95} position={[1.0, 1.65, 0.1]} rotation-y={-0.35} /><Holo kind={2} w={0.72} position={[0.75, 0.92, 0.35]} rotation-y={-0.2} /><Holo kind={1} w={0.72} position={[1.6, 0.98, 0]} rotation-y={-0.45} /></>}
    </Stage>
  );
}

const council: BotKind[] = ["scout", "analyst", "planner", "skeptic", "clerk", "chief"];
function Table({ still }: { still: boolean }) {
  const h = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (h.current && !still) { h.current.rotation.y = clock.elapsedTime * 0.35; h.current.position.y = 1.35 + Math.sin(clock.elapsedTime) * 0.05; } });
  return (
    <>
      <mesh material={mat.graphite} position-y={0.62} castShadow receiveShadow><cylinderGeometry args={[1.0, 0.95, 0.1, 72]} /></mesh><mesh material={mat.glass} position-y={0.675}><cylinderGeometry args={[0.93, 0.93, 0.02, 72]} /></mesh><mesh material={mat.mint} position-y={0.68} rotation-x={Math.PI / 2}><torusGeometry args={[0.95, 0.012, 10, 96]} /></mesh>
      <mesh material={mat.dark} position-y={0.3} castShadow><cylinderGeometry args={[0.16, 0.4, 0.6, 40]} /></mesh>
      <group ref={h} position-y={1.35}><mesh><icosahedronGeometry args={[0.42, 1]} /><meshBasicMaterial color={palette.mint} wireframe transparent opacity={0.5} toneMapped={false} /></mesh>
        {[[0.3, 0.2, 0.2], [-0.28, 0.1, 0.28], [0.05, -0.36, 0.15], [-0.15, 0.36, -0.12], [0.2, -0.1, -0.35]].map(([x, y, z], i) => <mesh key={i} material={i === 1 ? mat.amber : mat.mint} position={[x, y, z]}><sphereGeometry args={[0.045, 20, 16]} /></mesh>)}</group>
    </>
  );
}
const councilAt: [number, number, number] = [0, 4.2, 7.5], councilLook: [number, number, number] = [0, 0.88, 0];
export function CouncilScene({ motion }: M) {
  return <Stage at={councilAt} look={councilLook} width={4.7} height={3.3} motion={motion} label="Six AI agents around a glowing table"><Table still={!motion} />{council.map((k, i) => { const a = (i / 6) * Math.PI * 2 + Math.PI / 6; return <Bot3D key={k} kind={k} still={!motion} position={[Math.sin(a) * 1.65, 0.05, Math.cos(a) * 1.65]} rotation-y={Math.cos(a) > -0.1 ? (Math.sin(a) > 0 ? -0.95 : 0.95) : a + Math.PI} scale={0.98} />; })}</Stage>;
}

const word = () => canvasTexture(1024, 400, (c) => { c.fillStyle = "#f2f6f5"; c.font = '700 230px Mukta, "Nirmala UI", sans-serif'; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("नमस्ते", 512, 210); });
const speakLook: [number, number, number] = [0.4, 1.36, 0];
export function SpeakScene({ motion }: M) {
  const map = useMemo(word, []);
  return <Stage at={workAt} look={speakLook} width={3.9} height={3.2} motion={motion} label="Priyanshu saying namaste, shown as a sound wave"><Engineer3D pose="talk" still={!motion} position-x={-0.65} rotation-y={0.4} /><mesh position={[1.05, 1.72, 0]}><planeGeometry args={[1.9, 0.742]} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh><Voice position={[1.05, 0.95, 0]} count={13} height={0.7} still={!motion} /></Stage>;
}

const deskAt: [number, number, number] = [-2.6, 2.5, 6.5], deskLook: [number, number, number] = [0.05, 1.05, 0.3];
export function BenchScene({ motion }: M) {
  return (
    <Stage at={deskAt} look={deskLook} width={3.5} height={2.8} motion={motion} label="Priyanshu typing at a workbench beside a small robot">
      <Engineer3D pose="type" still={!motion} />
      <RoundedBox args={[2.5, 0.09, 0.95]} radius={0.04} position={[0.1, 1.06, 0.78]} material={mat.graphite} castShadow receiveShadow />{[-1.02, 1.22].map((x) => <RoundedBox key={x} args={[0.08, 1.02, 0.8]} radius={0.03} position={[x, 0.51, 0.78]} material={mat.dark} castShadow />)}
      <RoundedBox args={[0.62, 0.028, 0.4]} radius={0.013} position={[0, 1.12, 0.72]} material={mat.steel} castShadow /><group position={[0, 1.13, 0.93]} rotation-x={0.32}><RoundedBox args={[0.62, 0.42, 0.022]} radius={0.01} position-y={0.21} material={mat.steel} castShadow /><mesh material={mat.mint} position={[0, 0.22, 0.013]}><circleGeometry args={[0.035, 28]} /></mesh></group>
      <mesh material={mat.porcelain} position={[-0.72, 1.19, 0.86]} castShadow><cylinderGeometry args={[0.07, 0.06, 0.16, 32]} /></mesh><mesh material={mat.porcelain} position={[-0.8, 1.19, 0.86]}><torusGeometry args={[0.042, 0.013, 10, 28]} /></mesh>
      <Bot3D kind="scout" position={[0.92, 1.1, 0.75]} scale={0.6} rotation-y={-0.7} still={!motion} />
    </Stage>
  );
}

export type Ball = "ready" | "in" | "hit";
const TURN = 0.95, CREASE = -1.15, HIT = new THREE.Vector3(-0.62, 0.68, 0.55), FROM = new THREE.Vector3(1.62, 1.0, 0.25);
function Cricket({ ball, still }: { ball: Ball; still: boolean }) {
  const bat = useRef<THREE.Group>(null), sphere = useRef<THREE.Mesh>(null), a = useRef<THREE.Vector3 | null>(new THREE.Vector3()), b = useRef<THREE.Vector3 | null>(new THREE.Vector3()), t = useRef(0), was = useRef<Ball>("ready");
  const v = useMemo(() => ({ h: new THREE.Vector3(-0.14, 1.0, 0.38), d: new THREE.Vector3(-0.15, -1, 0.25), e: new THREE.Vector3(), wantH: new THREE.Vector3(), wantD: new THREE.Vector3() }), []);
  useFrame(({ clock }, dt) => {
    if (was.current !== ball) { was.current = ball; t.current = 0; }
    t.current += dt;
    // Hands and bat direction for: waiting, bat lifted, meeting the ball, follow-through.
    if (ball === "hit") { v.wantH.set(-0.06, 1.22, 0.42); v.wantD.set(-0.25, 0.5, 0.9); }
    else if (ball === "in" && t.current < 0.5) { v.wantH.set(-0.2, 1.12, 0.34); v.wantD.set(-0.9, 0.45, -0.1); }
    else if (ball === "in") { v.wantH.set(-0.12, 1.04, 0.42); v.wantD.set(-0.15, -0.85, 0.55); }
    else { v.wantH.set(-0.14, 1.0, 0.38); v.wantD.set(-0.22, -1, 0.3 + (still ? 0 : Math.sin(clock.elapsedTime * 3) * 0.08)); }
    const k = still ? 1 : 1 - Math.exp(-dt * (ball === "ready" ? 5 : 17));
    v.h.lerp(v.wantH, k); v.d.lerp(v.wantD.normalize(), k).normalize();
    a.current!.copy(v.h); b.current!.copy(v.h).addScaledVector(v.d, 0.12);
    if (bat.current) aim(bat.current, v.h, v.e.copy(v.h).add(v.d));
    const s = sphere.current;
    if (!s) return;
    if (ball === "ready") s.position.copy(FROM);
    else if (ball === "in") { const k = Math.min(1, t.current / 0.68); s.position.lerpVectors(FROM, HIT, k); s.position.y = k < 0.62 ? THREE.MathUtils.lerp(FROM.y, 0.06, (k / 0.62) ** 1.6) : THREE.MathUtils.lerp(0.06, HIT.y, (k - 0.62) / 0.38); }
    else s.position.set(HIT.x + t.current * 3.4, HIT.y + t.current * 3.6 - t.current * t.current * 0.9, HIT.z - t.current * 1.5);
  });
  return (
    <>
      <mesh position={[0.2, 0.004, 0.1]} rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[4.6, 1.3]} /><meshStandardMaterial color="#4a4438" roughness={1} /></mesh>
      {[CREASE + 0.55, 1.2].map((x) => <mesh key={x} material={mat.white} position={[x, 0.008, 0.1]} rotation-x={-Math.PI / 2}><planeGeometry args={[0.03, 1.2]} /></mesh>)}
      {[-0.11, 0, 0.11].map((z) => <mesh key={z} material={mat.mint} position={[CREASE - 0.72, 0.36, z]} castShadow><cylinderGeometry args={[0.022, 0.022, 0.72, 16]} /></mesh>)}
      <group position={[CREASE, 0, 0]} rotation-y={TURN}>
        <Engineer3D pose="bat" handA={a} handB={b} still={still} />
        <group position-y={0.14}><group ref={bat}><mesh material={mat.rubber} position-y={-0.08} castShadow><cylinderGeometry args={[0.026, 0.026, 0.36, 18]} /></mesh><RoundedBox args={[0.17, 0.66, 0.055]} radius={0.024} position-y={-0.56} castShadow><meshPhysicalMaterial color="#d9b07a" roughness={0.45} clearcoat={0.5} /></RoundedBox><mesh material={mat.mint} position={[0, -0.42, 0.03]}><boxGeometry args={[0.1, 0.03, 0.004]} /></mesh></group></group>
      </group>
      <Bot3D kind="scout" position={[1.85, 0.05, 0.1]} rotation-y={-0.75} scale={1.15} still={still} excited={ball === "in"} />
      <mesh ref={sphere} castShadow><sphereGeometry args={[0.055, 24, 18]} /><meshPhysicalMaterial color="#c4362f" roughness={0.4} clearcoat={0.7} /></mesh>
    </>
  );
}
const pitchAt: [number, number, number] = [0.3, 2.1, 7], pitchLook: [number, number, number] = [0.2, 1.12, 0];
export const CricketScene = ({ ball, motion }: M & { ball: Ball }) => <Stage at={pitchAt} look={pitchLook} width={4.6} height={3.7} motion={motion} label="Priyanshu batting against a robot bowler"><Cricket ball={ball} still={!motion} /></Stage>;

const helloLook: [number, number, number] = [0, 1.36, 0];
export const HelloScene = ({ motion }: M) => <Stage look={helloLook} width={3} height={3.2} motion={motion} label="Priyanshu waving with two robots"><Engineer3D pose="wave" still={!motion} /><Bot3D kind="chief" position={[-0.95, 0.05, 0.1]} rotation-y={0.35} scale={0.9} still={!motion} /><Bot3D kind="skeptic" position={[1.0, 0.05, 0.25]} rotation-y={-0.35} scale={0.78} still={!motion} /></Stage>;

/* Notes on a shelf. The ones that match the question come forward. */
function Notes({ picked, still }: { picked: boolean[]; still: boolean }) {
  const g = useRef<THREE.Group>(null), n = picked.length;
  useFrame(({ clock }, dt) => g.current?.children.forEach((c, i) => {
    const k = still ? 1 : 1 - Math.exp(-dt * 7), a = (i / (n - 1) - 0.5) * 2.1, r = picked[i] ? 1.5 : 2.15;
    c.position.x += (Math.sin(a) * r * 1.35 - c.position.x) * k;
    c.position.z += (Math.cos(a) * r - 1.55 - c.position.z) * k;
    c.position.y += ((picked[i] ? 1.12 : 0.78) + (still ? 0 : Math.sin(clock.elapsedTime * 1.4 + i) * 0.03) - c.position.y) * k;
    c.rotation.y = a * 0.55;
  }));
  return <group ref={g}>{picked.map((on, i) => <group key={i}><RoundedBox args={[0.42, 0.56, 0.05]} radius={0.022} material={on ? mat.porcelain : mat.slate} castShadow />{[0.14, 0.05, -0.04].map((y, j) => <mesh key={y} material={mat.dark} position={[-0.03 * j, y, 0.028]}><boxGeometry args={[0.26 - j * 0.06, 0.024, 0.006]} /></mesh>)}{on && <mesh material={mat.mint} position={[0, -0.18, 0.028]}><boxGeometry args={[0.3, 0.05, 0.006]} /></mesh>}</group>)}</group>;
}
const ragLook: [number, number, number] = [0, 0.72, 0], ragAt: [number, number, number] = [0, 1.7, 7];
export const RagScene = ({ picked, motion }: M & { picked: boolean[] }) => <Stage className="wide3d" at={ragAt} look={ragLook} width={4.4} height={1.75} motion={motion} label="A robot in front of a shelf of notes. Matching notes come forward."><Notes picked={picked} still={!motion} /><Bot3D kind="scout" position={[0, 0, 0.75]} scale={0.85} excited still={!motion} /></Stage>;

/* Recordings on two rails, with the pass mark as a sheet of glass. */
export type Mark = { score: number; good: boolean };
function Rails({ marks, cut, still }: { marks: Mark[]; cut: number; still: boolean }) {
  const gate = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (gate.current) gate.current.position.x += ((cut - 0.5) * 9 - gate.current.position.x) * (still ? 1 : 1 - Math.exp(-dt * 14)); });
  return (
    <>
      {[2.35, 0.55].map((y) => <RoundedBox key={y} args={[9.8, 0.14, 0.7]} radius={0.06} position={[0, y, 0]} material={mat.graphite} />)}
      {marks.map((m) => { const right = m.score >= cut === m.good; return <group key={`${m.good}${m.score}`} position={[(m.score - 0.5) * 9, m.good ? 2.72 : 0.92, 0]}>{right ? <mesh material={mat.mintBall}><sphereGeometry args={[0.24, 32, 24]} /></mesh> : <mesh material={mat.amberBall}><torusGeometry args={[0.2, 0.06, 14, 40]} /></mesh>}</group>; })}
      <group ref={gate}><mesh position={[0, 1.85, 0.4]}><boxGeometry args={[0.06, 3, 0.9]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.6} /></mesh><Bot3D kind="skeptic" position={[0, 3.2, 0.3]} scale={1.05} still={still} /></group>
    </>
  );
}
const evalLook: [number, number, number] = [0, 2.3, 0];
export const EvalScene = ({ marks, cut, motion }: M & { marks: Mark[]; cut: number }) => <Stage className="evals3d" cols={10.4} look={evalLook} motion={motion} shadow={false} label="Recordings placed by score on two rails, with the pass mark between them"><Rails marks={marks} cut={cut} still={!motion} /></Stage>;

const fitLook: [number, number, number] = [0, 1.62, 0];
export type Fit = "wait" | "talk" | "yes";
export const FitScene = ({ state, motion }: M & { state: Fit }) => (
  <Stage look={fitLook} width={3.6} height={3.9} motion={motion} label="Priyanshu reacting to the job post">
    <Engineer3D pose={state === "yes" ? "jump" : state === "talk" ? "talk" : "idle"} still={!motion} />
    <Bot3D kind="clerk" position={[-1.05, 0.05, 0.1]} rotation-y={0.4} scale={0.95} excited={state !== "wait"} still={!motion} /><Bot3D kind="analyst" position={[1.1, 0.05, 0.1]} rotation-y={-0.4} scale={0.95} excited={state === "yes"} still={!motion} />
  </Stage>
);
