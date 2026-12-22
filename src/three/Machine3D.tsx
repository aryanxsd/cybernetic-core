import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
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
const screen = (on: boolean) => canvasTexture(512, 288, (c) => {
  c.fillStyle = "#050708"; c.fillRect(0, 0, 512, 288); c.fillStyle = on ? palette.mint : "#5b666f"; c.font = '700 58px "Schibsted Grotesk Variable", system-ui, sans-serif'; c.fillText(on ? "Running" : "Asleep", 40, 92);
  [.5, .8, .6, .95, .7, .85, .55, .9].forEach((h, i) => { c.globalAlpha = on ? 1 : 0.4; const v = on ? h * 130 : 10; c.beginPath(); c.roundRect(40 + i * 55, 252 - v, 36, v, 6); c.fill(); });
});

const crates = ["ORACLE X", "SanskritAI", "Mohalla", "MCP"];
/** Where the lever knob sits, in machine space, for a pull from 0 to 1. */
export const knobAt = (pull: number, out: THREE.Vector3) => { const a = THREE.MathUtils.lerp(0.62, 2.0, pull); return out.set(-0.18, 1.16 + Math.cos(a) * 0.42, 0.72 + Math.sin(a) * 0.42); };

type Props = { power: RefObject<number>; pull: RefObject<number>; on: boolean; still: boolean };

export function Machine3D({ power, pull, on, still }: Props) {
  const m = useMemo(() => ({ g1: gear(0.3, 14, 0.09), g2: gear(0.21, 11, 0.09), g3: gear(0.16, 9, 0.09), dot: softDot(), off: screen(false), on: screen(true),
    core: new THREE.MeshStandardMaterial({ color: "#04110b", emissive: palette.mint, emissiveIntensity: 0, toneMapped: false }), strip: new THREE.MeshStandardMaterial({ color: "#0b1512", emissive: palette.mint, emissiveIntensity: 0, toneMapped: false }),
    pipe: new THREE.CatmullRomCurve3([[2.35, 2.35, -0.1], [2.35, 2.75, -0.1], [2.5, 3.0, -0.1], [2.85, 3.05, -0.1], [3.35, 3.05, -0.1], [3.62, 2.9, -0.1], [3.7, 2.6, -0.1], [3.7, 1.5, -0.1], [3.7, 0, -0.1]].map(([x, y, z]) => new THREE.Vector3(x, y, z))) }), []);
  const gears = useRef<THREE.Group>(null), belt = useRef<THREE.Group>(null), line = useRef<THREE.Group>(null), cards = useRef<THREE.Group>(null), pulses = useRef<THREE.Group>(null), lever = useRef<THREE.Group>(null), light = useRef<THREE.PointLight>(null), halo = useRef<THREE.SpriteMaterial>(null), spin = useRef(0);
  const at = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }, dt) => {
    const p = power.current ?? 0, t = clock.elapsedTime;
    if (!still) spin.current += Math.min(dt, 0.05) * p;
    const s = spin.current;
    gears.current?.children.forEach((g, i) => { g.rotation.z = [s * 0.9, -s * 1.15 + 0.2, -s * 1.5][i]; });
    m.core.emissiveIntensity = p * (1.05 + Math.sin(t * 4) * 0.12); m.strip.emissiveIntensity = p * 1.0;
    if (light.current) light.current.intensity = p * 9;
    if (halo.current) halo.current.opacity = p * (0.5 + Math.sin(t * 4) * 0.05);
    belt.current?.children.forEach((b, i) => { b.position.x = 2.95 + ((i * 0.17 + s * 0.42) % 3.4); });
    line.current?.children.forEach((b, i) => { const x = (i * 0.95 + 0.75 + s * 0.42) % 3.8; b.position.x = 2.55 + x; b.scale.setScalar(THREE.MathUtils.smoothstep(x, 0.02, 0.35)); });
    cards.current?.children.forEach((c, i) => { const k = (i / 4 + s * 0.22) % 1; c.position.set(0.85 + Math.sin(i * 2 + s) * 0.12 * (1 - k), 3.9 - k * 1.5, Math.cos(i * 3 + s) * 0.1); c.rotation.set(s * 0.8 + i, s * 0.6 + i * 2, 0.3); c.scale.setScalar(p * THREE.MathUtils.smoothstep(k, 0, 0.15) * (1 - THREE.MathUtils.smoothstep(k, 0.8, 1)) + 0.0001); });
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
      <RoundedBox args={[0.8, 0.5, 0.06]} radius={0.028} position={[2.17, 1.72, 0.69]} material={mat.glass} />
      <mesh position={[2.17, 1.72, 0.724]}><planeGeometry args={[0.72, 0.405]} /><meshBasicMaterial map={on ? m.on : m.off} toneMapped={false} /></mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} material={mat.dark} position={[2.17, 1.27 - i * 0.08, 0.685]} rotation-z={Math.PI / 2}><capsuleGeometry args={[0.014, 0.6, 6, 12]} /></mesh>)}
      {/* glass funnel for ideas */}
      <group position={[0.85, 2.32, 0]}>
        <mesh material={mat.steel} position-y={0.04} castShadow><cylinderGeometry args={[0.24, 0.3, 0.12, 40]} /></mesh>
        <mesh material={mat.clear} position-y={0.36}><cylinderGeometry args={[0.52, 0.2, 0.55, 48, 1, true]} /></mesh>
        <mesh material={mat.steel} position-y={0.64} rotation-x={Math.PI / 2}><torusGeometry args={[0.52, 0.024, 14, 56]} /></mesh>
      </group>
      <group ref={cards}>{[0, 1, 2, 3].map((i) => <group key={i}><RoundedBox args={[0.24, 0.17, 0.03]} radius={0.014} material={mat.porcelain} /><mesh material={mat.mint} position={[-0.02, 0.02, 0.018]}><boxGeometry args={[0.13, 0.018, 0.004]} /></mesh><mesh material={mat.steel} position={[-0.04, -0.025, 0.018]}><boxGeometry args={[0.09, 0.014, 0.004]} /></mesh></group>)}</group>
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
        <group ref={line} position-y={0.86}>{crates.map((c, i) => <group key={c} onClick={() => { window.location.hash = c === "MCP" ? "labs" : "projects"; }} onPointerOver={() => { document.body.style.cursor = "pointer"; }} onPointerOut={() => { document.body.style.cursor = ""; }}><Crate label={c} size={0.56} dark={i % 2 === 1} /></group>)}</group>
        {[3.4, 4.7, 6].map((x) => <mesh key={x} material={mat.steel} position={[x, 0.22, 0]} castShadow><cylinderGeometry args={[0.05, 0.07, 0.44, 20]} /></mesh>)}
      </group>
      <Bot3D kind="scout" position={[1.62, 2.32, 0.1]} scale={0.72} rotation-y={-0.4} still={still} /><Bot3D kind="skeptic" position={[4.55, 0.75, -0.75]} scale={0.95} rotation-y={-0.25} still={still} />
    </group>
  );
}
