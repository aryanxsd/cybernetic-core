import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { Run } from "../data";
import { Bot3D } from "./Bot3D";
import { canvasTexture, mat, palette } from "./materials";
import { Crate } from "./props";

function gear(r: number, teeth: number, depth: number) {
  const s = new THREE.Shape(), step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) ([[0, 1], [0.12, 1.2], [0.38, 1.2], [0.5, 1]] as const).forEach(([a, k], j) => {
    const x = Math.cos((i + a) * step) * r * k, y = Math.sin((i + a) * step) * r * k;
    if (i || j) s.lineTo(x, y); else s.moveTo(x, y);
  });
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2, h = new THREE.Path(); h.absarc(Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.58, r * 0.19, 0, Math.PI * 2); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 20 });
  g.translate(0, 0, -depth / 2);
  return g;
}
const softDot = () => canvasTexture(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(0.35, "rgba(255,255,255,.28)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
const fit = (c: CanvasRenderingContext2D, text: string, size: number, max: number) => { do { c.font = `700 ${size}px "Schibsted Grotesk Variable", system-ui, sans-serif`; size -= 2; } while (c.measureText(text).width > max && size > 20); };
const screen = (title: string, text: string, on: boolean, step = 0) => canvasTexture(512, 288, (c) => {
  c.fillStyle = "#050708"; c.fillRect(0, 0, 512, 288);
  c.fillStyle = on ? palette.mint : "#5b666f"; fit(c, title, 56, 432); c.fillText(title, 40, 92);
  c.fillStyle = "#eef1f2"; fit(c, text, 44, 432); c.fillText(text, 40, 162);
  for (let i = 0; i < 3; i++) { c.fillStyle = step > i ? palette.mint : "#262d33"; c.beginPath(); c.roundRect(40 + i * 148, 214, 136, 18, 9); c.fill(); }
});
const note = (text: string) => canvasTexture(512, 256, (c) => { c.fillStyle = "#14171b"; c.textAlign = "center"; c.textBaseline = "middle"; fit(c, text, 84, 470); c.fillText(text, 256, 132); });

/** Where the lever knob sits, in machine space, for a pull from 0 to 1. */
export const knobAt = (pull: number, out: THREE.Vector3) => { const a = THREE.MathUtils.lerp(0.62, 2.0, pull); return out.set(-0.18, 1.16 + Math.cos(a) * 0.42, 0.72 + Math.sin(a) * 0.42); };

/** step: 0 the problem drops in, 1 to 3 the machine works, 4 the crate is out. */
export type Making = { run: Run; step: number; id: number } | null;
type Props = { making: Making;  power: RefObject<number>; pull: RefObject<number>; on: boolean; still: boolean };

export function Machine3D({ making, power, pull, on, still }: Props) {
  const m = useMemo(() => ({ g1: gear(0.3, 14, 0.09), g2: gear(0.21, 11, 0.09), g3: gear(0.16, 9, 0.09), dot: softDot(), off: screen("Asleep", "", false), idle: screen("Ready", "Give me a problem", true), dim: new THREE.MeshStandardMaterial({ color: "#2b3238", roughness: 0.6 }),
    core: new THREE.MeshStandardMaterial({ color: "#04110b", emissive: palette.mint, emissiveIntensity: 0, toneMapped: false }), strip: new THREE.MeshStandardMaterial({ color: "#0b1512", emissive: palette.mint, emissiveIntensity: 0, toneMapped: false }),
    pipe: new THREE.CatmullRomCurve3([[2.35, 2.35, -0.1], [2.35, 2.75, -0.1], [2.5, 3.0, -0.1], [2.85, 3.05, -0.1], [3.35, 3.05, -0.1], [3.62, 2.9, -0.1], [3.7, 2.6, -0.1], [3.7, 1.5, -0.1], [3.7, 0, -0.1]].map(([x, y, z]) => new THREE.Vector3(x, y, z))) }), []);
  const gears = useRef<THREE.Group>(null), belt = useRef<THREE.Group>(null), crate = useRef<THREE.Group>(null), card = useRef<THREE.Group>(null), fall = useRef(0), pulses = useRef<THREE.Group>(null), lever = useRef<THREE.Group>(null), light = useRef<THREE.PointLight>(null), halo = useRef<THREE.SpriteMaterial>(null), spin = useRef(0);
  const step = making?.step ?? -1, id = making?.id ?? 0;
  const shown = useMemo(() => making && screen(making.step === 0 ? "Problem in" : making.step === 4 ? "Done" : `Step ${making.step} of 3`, making.step === 0 ? making.run.card : making.step === 4 ? making.run.crate : making.run.steps[making.step - 1], true, making.step), [making]);
  const label = useMemo(() => making && note(making.run.card), [making?.run]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => shown?.dispose(), [shown]);
  useEffect(() => () => label?.dispose(), [label]);
  useEffect(() => { fall.current = 0; crate.current?.position.setX(2.6); }, [id]);
  const at = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }, dt) => {
    const p = power.current ?? 0, t = clock.elapsedTime;
    if (!still) spin.current += Math.min(dt, 0.05) * p * (step >= 1 && step <= 3 ? 2.6 : 0.6);
    const s = spin.current;
    gears.current?.children.forEach((g, i) => { g.rotation.z = [s * 0.9, -s * 1.15 + 0.2, -s * 1.5][i]; });
    m.core.emissiveIntensity = p * (1.05 + Math.sin(t * 4) * 0.12); m.strip.emissiveIntensity = p * 1.0;
    if (light.current) light.current.intensity = p * 9;
    if (halo.current) halo.current.opacity = p * (0.5 + Math.sin(t * 4) * 0.05);
    belt.current?.children.forEach((b, i) => { b.position.x = 2.95 + ((i * 0.17 + s * 0.42) % 3.4); });
    fall.current = still ? 9 : fall.current + dt;
    if (card.current) { const k = Math.min(1, fall.current / 1.25), show = step === 0 && !still; card.current.position.set(0.85, 3.75 - Math.max(0, k - 0.35) ** 2 * 3.4, 0.25); card.current.rotation.set(0, Math.sin(k * 5) * 0.2, Math.sin(k * 7) * 0.08); card.current.scale.setScalar(show ? THREE.MathUtils.smoothstep(k, 0, 0.18) * (1 - THREE.MathUtils.smoothstep(k, 0.8, 1) * 0.75) + 0.0001 : 0.0001); }
    if (crate.current) { const x = crate.current.position.x, to = step === 4 ? 3.62 : 2.6; crate.current.position.x = still ? to : x + THREE.MathUtils.clamp(to - x, -9, dt * 0.75); crate.current.scale.setScalar(step === 4 ? THREE.MathUtils.smoothstep(crate.current.position.x, 2.6, 2.95) + 0.0001 : 0.0001); }
    pulses.current?.children.forEach((c, i) => { m.pipe.getPointAt((i / 5 + s * 0.14) % 1, at); c.position.copy(at); c.scale.setScalar(p + 0.0001); });
    if (lever.current) lever.current.rotation.x = THREE.MathUtils.lerp(0.62, 2.0, pull.current ?? 0);
  });
  return (
    <group>
      {/* body */}
      <RoundedBox args={[2.75, 2.05, 1.3]} radius={0.2} smoothness={8} position={[1.42, 1.3, 0]} material={mat.graphite} castShadow receiveShadow />
      <RoundedBox args={[2.55, 1.85, 0.12]} radius={0.055} smoothness={6} position={[1.42, 1.3, 0.62]} material={mat.porcelain} castShadow receiveShadow />
      <RoundedBox args={[2.95, 0.26, 1.5]} radius={0.1} position={[1.42, 0.15, 0]} material={mat.dark} castShadow receiveShadow />
      <mesh material={m.strip} position={[1.42, 0.2, 0.752]}><boxGeometry args={[2.6, 0.024, 0.012]} /></mesh>
      {[[0.25, 0.5], [2.59, 0.5], [0.25, 2.1], [2.59, 2.1]].map(([x, y]) => <mesh key={`${x}${y}`} material={mat.steel} position={[x, y, 0.685]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.028, 0.028, 0.02, 20]} /></mesh>)}
      {/* window with gears round a glowing core */}
      <group position={[1.0, 1.26, 0.66]}>
        <mesh material={mat.steel} castShadow><torusGeometry args={[0.68, 0.062, 24, 80]} /></mesh>
        <mesh material={mat.dark} position-z={0.03}><torusGeometry args={[0.605, 0.03, 16, 80]} /></mesh>
        <mesh position-z={0.026}><circleGeometry args={[0.62, 64]} /><meshStandardMaterial color="#080b0d" roughness={0.9} /></mesh>
        <group ref={gears} position-z={0.12}>
          <mesh geometry={m.g1} material={mat.steel} position={[-0.2, -0.17, 0]} castShadow /><mesh geometry={m.g2} material={mat.porcelain} position={[0.27, 0.19, 0]} castShadow /><mesh geometry={m.g3} material={mat.steel} position={[0.33, -0.27, 0]} castShadow />
        </group>
        <mesh material={m.core} position={[-0.2, -0.17, 0.14]}><sphereGeometry args={[0.1, 32, 24]} /></mesh><mesh material={m.core} position={[0.27, 0.19, 0.14]}><sphereGeometry args={[0.055, 24, 18]} /></mesh>
        <mesh material={m.strip} position-z={0.03}><torusGeometry args={[0.565, 0.014, 10, 80]} /></mesh>
        <mesh material={mat.clear} position-z={0.02} scale={[1, 1, 0.42]}><sphereGeometry args={[0.63, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <sprite position-z={0.5} scale={2.3}><spriteMaterial ref={halo} map={m.dot} color={palette.mint} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
        <pointLight ref={light} position-z={0.9} color={palette.mint} distance={5} />
      </group>
      {/* status screen and vents */}
      <RoundedBox args={[0.92, 0.58, 0.06]} radius={0.028} position={[2.17, 1.72, 0.69]} material={mat.glass} />
      <mesh position={[2.17, 1.72, 0.724]}><planeGeometry args={[0.86, 0.484]} /><meshBasicMaterial map={!on ? m.off : shown ?? m.idle} toneMapped={false} /></mesh>
      {/* one lamp for each step */}
      {[0, 1, 2].map((i) => <group key={i} position={[1.92 + i * 0.25, 1.2, 0.69]}><mesh material={mat.dark} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.092, 0.092, 0.03, 36]} /></mesh><mesh material={step > i ? mat.mint : m.dim} position-z={0.02} scale={[1, 1, 0.4]}><sphereGeometry args={[0.068, 28, 20]} /></mesh></group>)}
      {/* glass funnel for ideas */}
      <group position={[0.85, 2.32, 0]}>
        <mesh material={mat.steel} position-y={0.04} castShadow><cylinderGeometry args={[0.24, 0.3, 0.12, 40]} /></mesh>
        <mesh material={mat.clear} position-y={0.36}><cylinderGeometry args={[0.52, 0.2, 0.55, 48, 1, true]} /></mesh>
        <mesh material={mat.steel} position-y={0.64} rotation-x={Math.PI / 2}><torusGeometry args={[0.52, 0.024, 14, 56]} /></mesh>
      </group>
      {label && <group ref={card} scale={0.0001}><RoundedBox args={[0.92, 0.5, 0.04]} radius={0.018} material={mat.porcelain} castShadow /><mesh position-z={0.022}><planeGeometry args={[0.86, 0.43]} /><meshBasicMaterial map={label} transparent toneMapped={false} /></mesh></group>}
      {/* pipe */}
      <mesh material={mat.clear}><tubeGeometry args={[m.pipe, 90, 0.105, 20]} /></mesh><mesh material={mat.steel}><tubeGeometry args={[m.pipe, 90, 0.018, 8]} /></mesh>
      {([[2.35, 2.36, 0], [3.7, 1.2, 0]] as const).map(([x, y]) => <mesh key={x} material={mat.steel} position={[x, y, -0.1]} castShadow><cylinderGeometry args={[0.145, 0.145, 0.1, 32]} /></mesh>)}
      <group ref={pulses}>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} material={mat.mint}><sphereGeometry args={[0.062, 20, 16]} /></mesh>)}</group>
      {/* lever */}
      <RoundedBox args={[0.2, 0.5, 0.34]} radius={0.06} position={[-0.02, 1.16, 0.62]} material={mat.dark} castShadow />
      <group ref={lever} position={[-0.18, 1.16, 0.72]}>
        <mesh material={mat.steel} position-y={0.2} castShadow><cylinderGeometry args={[0.028, 0.034, 0.4, 20]} /></mesh>
        <mesh material={mat.amber} position-y={0.42}><sphereGeometry args={[0.082, 32, 24]} /></mesh>
        <mesh material={mat.steel} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.07, 0.07, 0.14, 28]} /></mesh>
      </group>
      {/* belt */}
      <group position-z={0.12}>
        <RoundedBox args={[0.24, 0.95, 0.98]} radius={0.06} position={[2.86, 0.95, 0]} material={mat.dark} castShadow />
        <RoundedBox args={[3.6, 0.15, 0.86]} radius={0.07} position={[4.65, 0.5, 0]} material={mat.rubber} castShadow receiveShadow />
        <mesh material={m.strip} position={[4.65, 0.5, 0.432]}><boxGeometry args={[3.4, 0.02, 0.01]} /></mesh>
        <group ref={belt}>{Array.from({ length: 20 }, (_, i) => <mesh key={i} material={mat.graphite} position-y={0.578}><boxGeometry args={[0.03, 0.01, 0.78]} /></mesh>)}</group>
        {making && <group ref={crate} position={[2.6, 0.92, 0]} scale={0.0001} onClick={() => { window.location.hash = making.run.href; }} onPointerOver={() => { document.body.style.cursor = "pointer"; }} onPointerOut={() => { document.body.style.cursor = ""; }}><Crate label={making.run.crate} size={0.68} /></group>}
        {[3.4, 4.7, 6].map((x) => <mesh key={x} material={mat.steel} position={[x, 0.22, 0]} castShadow><cylinderGeometry args={[0.05, 0.07, 0.44, 20]} /></mesh>)}
      </group>
      <Bot3D kind="scout" position={[1.62, 2.32, 0.1]} scale={0.72} rotation-y={-0.4} still={still} /><Bot3D kind="skeptic" position={[4.55, 0.75, -0.75]} scale={0.95} rotation-y={-0.25} still={still} />
    </group>
  );
}
