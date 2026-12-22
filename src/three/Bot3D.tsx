import { useMemo, useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { mat } from "./materials";

export type BotKind = "scout" | "analyst" | "clerk" | "skeptic" | "planner" | "plug" | "chief" | "user" | "store";

const body = new THREE.LatheGeometry([[0, 0], [0.1, 0.005], [0.19, 0.05], [0.245, 0.14], [0.262, 0.26], [0.245, 0.37], [0.18, 0.45], [0.1, 0.48], [0, 0.485]].map(([x, y]) => new THREE.Vector2(x, y)), 48);
const drum = new THREE.LatheGeometry([[0, 0], [0.28, 0], [0.31, 0.03], [0.31, 0.19], [0.28, 0.22], [0, 0.22]].map(([x, y]) => new THREE.Vector2(x, y)), 56);
const userSkin = new THREE.MeshPhysicalMaterial({ color: "#d09a72", roughness: 0.5 });
const userHair = new THREE.MeshPhysicalMaterial({ color: "#2b1a14", roughness: 0.45 });
const userTop = new THREE.MeshPhysicalMaterial({ color: "#7fa3c7", roughness: 0.9 });
const black = new THREE.MeshPhysicalMaterial({ color: "#120b08", roughness: 0.1, clearcoat: 1 });

type Props = ThreeElements["group"] & { kind: BotKind; still?: boolean; excited?: boolean };

export function Bot3D({ kind, still, excited, ...group }: Props) {
  const hover = useRef<THREE.Group>(null), head = useRef<THREE.Group>(null), eyes = useRef<THREE.Group>(null), arms = useRef<THREE.Group>(null), orbit = useRef<THREE.Group>(null);
  const off = useMemo(() => kind.charCodeAt(0) * 1.7 + kind.length, [kind]);
  useFrame(({ clock }) => {
    const t = still ? 0 : clock.elapsedTime + off, e = excited ? 1.9 : 1;
    if (hover.current) hover.current.position.y = 0.16 + Math.sin(t * 1.8 * e) * 0.035 * e;
    head.current?.rotation.set(Math.sin(t * 0.9) * 0.05, Math.sin(t * 0.7) * 0.28, kind === "skeptic" ? 0.12 : Math.sin(t * 0.8) * 0.05);
    if (eyes.current) eyes.current.scale.y = 1 - Math.pow(Math.max(0, Math.sin(t * 1.3)), 220) * 0.92;
    arms.current?.children.forEach((c, i) => { c.rotation.x = -0.25 + Math.sin(t * 2 * e + i * 2) * 0.22 * e; });
    if (orbit.current) orbit.current.rotation.y = t * 1.1;
  });

  if (kind === "store")
    return (
      <group {...group}><group ref={hover}>
        {[0, 0.27, 0.54].map((y, i) => <group key={y} position-y={y}><mesh geometry={drum} material={i === 1 ? mat.graphite : mat.porcelain} castShadow receiveShadow /><mesh material={mat.ice} position={[0, 0.245, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.27, 0.008, 8, 48]} /></mesh>{[0, 1, 2].map((j) => <mesh key={j} material={j === i ? mat.mint : mat.steel} position={[-0.09 + j * 0.06, 0.11, 0.305]}><sphereGeometry args={[0.014, 12, 10]} /></mesh>)}</group>)}
      </group></group>
    );
  if (kind === "user")
    return (
      <group {...group}><group ref={hover}>
        <mesh material={userTop} position-y={0.16} scale={[0.33, 0.32, 0.22]} castShadow><sphereGeometry args={[1, 36, 26, 0, Math.PI * 2, 0, Math.PI * 0.6]} /></mesh>
        <mesh material={userSkin} position-y={0.48}><cylinderGeometry args={[0.07, 0.085, 0.14, 24]} /></mesh>
        <group ref={head} position-y={0.72}>
          <mesh material={userSkin} scale={[0.225, 0.25, 0.225]} castShadow><sphereGeometry args={[1, 40, 30]} /></mesh>
          <mesh material={userHair} position={[0, 0.03, -0.025]} rotation-x={-0.5} castShadow><sphereGeometry args={[0.262, 40, 30, 0, Math.PI * 2, 0, Math.PI * 0.56]} /></mesh>
          <mesh material={userHair} position={[0, 0.27, -0.12]} castShadow><sphereGeometry args={[0.105, 28, 20]} /></mesh>
          <group ref={eyes}>{[-1, 1].map((s) => <mesh key={s} material={black} position={[s * 0.08, -0.01, 0.21]} scale={[0.022, 0.032, 0.014]}><sphereGeometry args={[1, 18, 14]} /></mesh>)}</group>
          <mesh material={userHair} position={[0, -0.085, 0.205]} rotation={[0.2, 0, Math.PI]}><torusGeometry args={[0.04, 0.006, 8, 20, Math.PI]} /></mesh>
        </group>
      </group></group>
    );

  const shell = kind === "skeptic" || kind === "plug" ? mat.graphite : mat.porcelain;
  const light = kind === "skeptic" ? mat.amber : kind === "plug" || kind === "clerk" ? mat.ice : mat.mint;
  return (
    <group {...group}>
      <group ref={hover}>
        <mesh geometry={body} material={shell} castShadow receiveShadow />
        <mesh material={light} position-y={0.02} rotation-x={Math.PI / 2}><torusGeometry args={[0.13, 0.012, 8, 40]} /></mesh>
        <mesh material={mat.dark} position-y={0.485}><cylinderGeometry args={[0.07, 0.09, 0.08, 28]} /></mesh>
        {kind === "analyst" ? [0.05, 0.1, 0.075].map((h, i) => <mesh key={i} material={light} position={[-0.055 + i * 0.055, 0.2 + h / 2, 0.262]}><boxGeometry args={[0.03, h, 0.012]} /></mesh>)
          : kind === "clerk" ? <RoundedBox args={[0.2, 0.26, 0.025]} radius={0.012} position={[0, 0.24, 0.3]} rotation-x={-0.25} material={mat.steel} />
          : <mesh material={light} position={[0, 0.28, 0.256]} scale={[1, 1, 0.4]}><sphereGeometry args={[0.026, 18, 14]} /></mesh>}
        <group ref={arms}>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.265, 0.37, 0]} rotation-z={s * 0.32}>
              <mesh material={mat.dark}><sphereGeometry args={[0.05, 20, 16]} /></mesh>
              <mesh material={shell} position-y={-0.13} castShadow><capsuleGeometry args={[0.042, 0.14, 8, 20]} /></mesh>
              <mesh material={mat.dark} position-y={-0.25} castShadow><sphereGeometry args={[0.05, 20, 16]} /></mesh>
            </group>
          ))}
        </group>
        <group ref={head} position-y={0.75}>
          {kind === "scout"
            ? <><mesh material={shell} castShadow><sphereGeometry args={[0.27, 44, 32]} /></mesh><mesh material={mat.dark} position-z={0.17} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.185, 0.2, 0.12, 44]} /></mesh><mesh material={mat.glass} position-z={0.2} scale={[1, 1, 0.45]}><sphereGeometry args={[0.165, 36, 26]} /></mesh></>
            : kind === "planner"
              ? <><mesh material={shell} scale={[1.18, 0.9, 1]} castShadow><sphereGeometry args={[0.28, 44, 32]} /></mesh><mesh material={mat.glass} position-z={0.09} scale={[1.02, 0.66, 0.8]}><sphereGeometry args={[0.27, 40, 28]} /></mesh></>
              : <><RoundedBox args={kind === "clerk" ? [0.58, 0.4, 0.42] : [0.6, 0.46, 0.46]} radius={kind === "clerk" ? 0.09 : 0.17} smoothness={8} material={shell} castShadow /><RoundedBox args={kind === "clerk" ? [0.48, 0.24, 0.1] : [0.49, 0.32, 0.1]} radius={0.048} smoothness={8} position-z={0.2} scale={[1, 1, 1]} material={mat.glass} /></>}
          <group ref={eyes} position-z={kind === "scout" ? 0.268 : kind === "planner" ? 0.305 : 0.252}>
            {kind === "scout" ? <><mesh material={light} scale={[1, 1, 0.3]}><sphereGeometry args={[0.05, 24, 18]} /></mesh><mesh material={light}><torusGeometry args={[0.085, 0.008, 8, 40]} /></mesh></>
              : kind === "skeptic" ? <><mesh material={light} position-x={-0.1}><boxGeometry args={[0.1, 0.022, 0.012]} /></mesh><mesh material={light} position-x={0.1} scale={[1, 1.15, 0.25]}><sphereGeometry args={[0.045, 24, 18]} /></mesh><mesh material={light} position={[0.105, 0.095, 0]} rotation-z={0.35}><boxGeometry args={[0.11, 0.016, 0.012]} /></mesh></>
              : [-1, 1].map((s) => <mesh key={s} material={light} position-x={s * 0.1} scale={[1, 1, 0.3]}><capsuleGeometry args={[0.034, 0.036, 8, 20]} /></mesh>)}
          </group>
          {kind !== "scout" && kind !== "planner" && [-1, 1].map((s) => <mesh key={s} material={mat.dark} position-x={s * 0.3} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.075, 0.075, 0.05, 28]} /></mesh>)}
          {kind === "analyst" && <><mesh material={mat.steel} position-y={0.3}><cylinderGeometry args={[0.008, 0.008, 0.16, 8]} /></mesh><mesh material={light} position-y={0.39}><sphereGeometry args={[0.03, 18, 14]} /></mesh></>}
          {kind === "plug" && [-1, 1].map((s) => <RoundedBox key={s} args={[0.05, 0.2, 0.085]} radius={0.018} position={[s * 0.11, 0.31, 0]} material={mat.steel} castShadow />)}
          {kind === "chief" && <mesh material={light} position-y={0.36} rotation-x={Math.PI / 2 - 0.15}><torusGeometry args={[0.2, 0.014, 10, 48]} /></mesh>}
          {kind === "planner" && <group ref={orbit} rotation-z={0.2}>{[0, 1, 2].map((i) => <mesh key={i} material={[mat.mint, mat.ice, mat.amber][i]} position={[Math.cos(i * 2.09) * 0.44, 0.1, Math.sin(i * 2.09) * 0.44]}><sphereGeometry args={[0.035, 18, 14]} /></mesh>)}</group>}
        </group>
      </group>
    </group>
  );
}
