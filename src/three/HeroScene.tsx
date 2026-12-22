import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useWide } from "../lib/useWide";
import { Engineer3D, LEG, type Pose } from "./Engineer3D";
import { knobAt, Machine3D, type Making } from "./Machine3D";
import { canvasTexture, palette } from "./materials";
import { Holo } from "./props";
import { Stage } from "./Stage";

export type Phase = "off" | "reach" | "pull" | "on";
const MACHINE = new THREE.Vector3(0.95, 0, -0.35), SELF = { x: 0, z: 0.35, turn: 0.42 };
const pose: Record<Phase, Pose> = { off: "idle", reach: "reach", pull: "reach", on: "build" };

function Dust({ power }: { power: React.RefObject<number> }) {
  const ref = useRef<THREE.Points>(null), mat = useRef<THREE.PointsMaterial>(null);
  const pos = useMemo(() => Float32Array.from({ length: 270 }, (_, i) => { const r = Math.abs(Math.sin(i * 127.1) * 43758.5) % 1; return i % 3 === 0 ? r * 11 - 4 : i % 3 === 1 ? r * 4.5 : r * 5 - 3.5; }), []);
  useFrame(({ clock }) => { if (ref.current) { ref.current.position.y = Math.sin(clock.elapsedTime * 0.15) * 0.3; ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.05) * 0.08; } if (mat.current) mat.current.opacity = 0.1 + (power.current ?? 0) * 0.45; });
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry><pointsMaterial ref={mat} size={0.022} color="#b9ffdf" transparent depthWrite={false} /></points>;
}

function Floor({ power }: { power: React.RefObject<number> }) {
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const fade = useMemo(() => canvasTexture(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, "#fff"); g.addColorStop(0.45, "#bbb"); g.addColorStop(1, "#000"); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }), []);
  useFrame(() => { if (mat.current) mat.current.emissiveIntensity = (power.current ?? 0) * 0.05; });
  return <mesh position={[1.8, -0.004, 0]} rotation-x={-Math.PI / 2} receiveShadow><circleGeometry args={[7.5, 64]} /><meshStandardMaterial ref={mat} color="#39424c" roughness={0.75} emissive={palette.mint} emissiveIntensity={0} alphaMap={fade} transparent depthWrite={false} /></mesh>;
}

export type Move = { pose: Pose; say: string } | null;
type Props = { making: Making; phase: Phase; motion: boolean; move: Move; onPoke: () => void };

function World({ making, phase, motion, move, onPoke }: Props) {
  const power = useRef(0), pull = useRef(0), hand = useRef<THREE.Vector3 | null>(null), spot = useRef<THREE.SpotLight>(null);
  const { scene, invalidate } = useThree(), v = useMemo(() => new THREE.Vector3(), []), target = useMemo(() => { const o = new THREE.Object3D(); o.position.set(0, 1.1, 0.3); return o; }, []);
  const on = phase === "on", settle = useRef(0);
  // With motion off, frames are drawn on demand. Draw a few so every part sees the new state.
  useEffect(() => { settle.current = 4; invalidate(); }, [phase, motion, move, making, invalidate]);
  useFrame((_, dt) => {
    const ease = (x: number, to: number, k: number) => (motion ? x + (to - x) * (1 - Math.exp(-dt * k)) : to);
    power.current = ease(power.current, on ? 1 : 0, 2.2);
    pull.current = ease(pull.current, phase === "pull" || on ? 1 : 0, 9);
    scene.environmentIntensity = 0.16 + power.current * 0.72;
    if (spot.current) spot.current.intensity = 60 - power.current * 30;
    if (phase === "reach" || phase === "pull") {
      knobAt(pull.current, v).add(MACHINE); v.x -= SELF.x; v.z -= SELF.z; v.y -= LEG;
      hand.current = v.applyAxisAngle(THREE.Object3D.DEFAULT_UP, -SELF.turn).addScaledVector(v.clone().setY(0).normalize(), -0.1);
    } else hand.current = null;
    if (!motion && settle.current-- > 0) invalidate();
  });
  return (
    <>
      <primitive object={target} />
      <spotLight ref={spot} position={[-1.2, 5.5, 3.4]} target={target} angle={0.36} penumbra={0.9} color="#fff3e2" />
      <group position={MACHINE}><Machine3D making={making} power={power} pull={pull} on={on} still={!motion} /></group>
      <Engineer3D pose={move && motion ? move.pose : pose[phase]} position={[SELF.x, 0, SELF.z]} rotation-y={move ? 0 : on ? 0.12 : SELF.turn} handB={hand} still={!motion} />
      <mesh position={[SELF.x, 1.4, SELF.z]} visible={false} onClick={onPoke} onPointerOver={() => { document.body.style.cursor = "pointer"; }} onPointerOut={() => { document.body.style.cursor = ""; }}><capsuleGeometry args={[0.45, 1.9, 4, 12]} /></mesh>
      {move && <Html position={[SELF.x + 0.12, move.pose === "jump" ? 3.3 : 2.98, SELF.z]} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}><div className="bubble" aria-hidden="true">{move.say}</div></Html>}
      <group position={[0, 1.62, 1.0]}>
        <Holo kind={1} show={on && !move ? 1 : 0} position={[0.6, 0.62, -0.1]} rotation-y={-0.35} w={0.5} /><Holo kind={2} show={on && !move ? 1 : 0} position={[0.6, 0.14, -0.05]} rotation-y={-0.35} w={0.5} />
      </group>
      <Floor power={power} />
      <Dust power={power} />
    </>
  );
}

const wideLook: [number, number, number] = [0.42, 1.84, 0], tallLook: [number, number, number] = [1.35, 1.88, 0], at: [number, number, number] = [0.42, 2.9, 9], atTall: [number, number, number] = [1.35, 2.9, 9];
// On narrow screens the belt is out of view, so the camera slides over when a crate comes out.
const beltLook: [number, number, number] = [3.0, 1.88, 0], beltAt: [number, number, number] = [3.0, 2.9, 9];

export default function HeroScene(props: Props) {
  const wide = useWide(), { motion, making, move } = props, belt = !wide && making?.step === 4 && !move;
  return <Stage className="hero3d" label="A 3D workshop: Priyanshu beside a machine with a glass window, robots and a conveyor belt" at={wide ? at : belt ? beltAt : atTall} look={wide ? wideLook : belt ? beltLook : tallLook} width={wide ? 9.9 : 4.9} height={4.4} motion={motion} sway={0.5} fov={26} shadow={false}><World {...props} /></Stage>;
}
