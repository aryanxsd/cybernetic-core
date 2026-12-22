import { useMemo, useRef, type ReactNode, type RefObject } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { mat, palette } from "./materials";
import { aim, lock, solve } from "./rig";

// Change these to make the character look more like you.
export const LOOK = {
  skin: "#b87a52", hair: "#15110f", hoodie: "#e9ecee", trousers: "#272d36", shoes: "#f3f5f6", accent: palette.mint,
  glasses: false, beard: false,
};

export type Pose = "idle" | "reach" | "work" | "type" | "talk" | "wave" | "carry" | "build" | "bat";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const skin = new THREE.MeshPhysicalMaterial({ color: LOOK.skin, roughness: 0.5, sheen: 0.4, sheenColor: new THREE.Color("#ff9a70"), sheenRoughness: 0.5, emissive: "#3a1206", emissiveIntensity: 0.18 });
const lips = new THREE.MeshStandardMaterial({ color: "#6d3324", roughness: 0.6 });
const hair = new THREE.MeshPhysicalMaterial({ color: LOOK.hair, roughness: 0.42, sheen: 0.6, sheenColor: new THREE.Color("#7a6250"), sheenRoughness: 0.4 });
const cloth = new THREE.MeshPhysicalMaterial({ color: LOOK.hoodie, roughness: 0.92, sheen: 0.5, sheenColor: new THREE.Color("#ffffff"), sheenRoughness: 0.7 });
const rib = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(LOOK.hoodie).multiplyScalar(0.82), roughness: 0.95 });
const denim = new THREE.MeshPhysicalMaterial({ color: LOOK.trousers, roughness: 0.9, sheen: 0.4, sheenColor: new THREE.Color("#6f86a8") });
const shoe = new THREE.MeshPhysicalMaterial({ color: LOOK.shoes, roughness: 0.5 });
const eye = new THREE.MeshPhysicalMaterial({ color: "#120b08", roughness: 0.08, clearcoat: 1 });
const spark = new THREE.MeshBasicMaterial({ color: "#ffffff" });

/** Extra leg length: everything above the ground is modelled this much lower. */
export const LEG = 0.14;
const HX = 0.4, HY = 0.46, HZ = 0.41;
function shapeHead(v: THREE.Vector3, k = 1) {
  const t = Math.max(0, -v.y), front = Math.max(0, v.z);
  return v.set(v.x * HX * k * (1 - 0.13 * t * t), v.y * HY * k, v.z * HZ * k * (1 - 0.12 * t * t) + 0.035 * t * front);
}
function faceZ(x: number, y: number) {
  const uy = y / HY, t = Math.max(0, -uy), ux = x / (HX * (1 - 0.13 * t * t)), uz = Math.sqrt(Math.max(0, 1 - ux * ux - uy * uy));
  return uz * HZ * (1 - 0.12 * t * t) + 0.035 * t * uz;
}
function headGeometry() {
  const g = new THREE.SphereGeometry(1, 56, 44), p = g.attributes.position as THREE.BufferAttribute, v = V();
  for (let i = 0; i < p.count; i++) { shapeHead(v.fromBufferAttribute(p, i)); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals();
  return g;
}
function hairGeometry() {
  const cap = new THREE.SphereGeometry(1, 72, 56), p = cap.attributes.position as THREE.BufferAttribute, v = V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const side = Math.abs(v.x), line = v.z > 0 ? THREE.MathUtils.lerp(0.42, side > 0.9 ? -0.12 : 0.36, THREE.MathUtils.smoothstep(side, 0.72, 0.95)) : THREE.MathUtils.lerp(-0.12, -0.42, Math.min(1, -v.z * 1.4));
    const in01 = THREE.MathUtils.smoothstep(v.y, line - 0.05, line + 0.05);
    shapeHead(v, THREE.MathUtils.lerp(0.9, 1.045 + Math.max(0, v.y) * 0.06, in01));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  cap.computeVertexNormals();
  const parts: THREE.BufferGeometry[] = [cap];
  // Rows of locks from the hairline to the crown, each swept back along the scalp.
  const scalp = (x: number, deg: number, out: number) => {
    const r = Math.sqrt(1 - x * x), e = THREE.MathUtils.degToRad(deg);
    return shapeHead(V(x, r * Math.sin(e), r * Math.cos(e)), out);
  };
  const noise = (n: number) => (Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1) * 2 - 1;
  [[24, 0.2, 0.094, 8], [42, 0.17, 0.1, 8], [64, 0.12, 0.1, 8], [88, 0.07, 0.098, 7], [112, 0.03, 0.09, 7]].forEach(([e, lift, r, n], row) => {
    for (let i = 0; i < n; i++) {
      const k = row * 17 + i, u = ((i + (row % 2) * 0.5) / (n - 0.5)) * 2 - 1, x = u * 0.76, tilt = e + noise(k) * 5;
      const l = lift * (1 - 0.55 * u * u) * (1 + 0.45 * u) + noise(k + 5) * 0.03, side = 0.3 * (1 - Math.abs(u) * 0.8) + noise(k + 9) * 0.07;
      const far = THREE.MathUtils.clamp(x + side, -0.8, 0.8);
      parts.push(lock([scalp(x, tilt - 5, 1.0), scalp(THREE.MathUtils.lerp(x, far, 0.2), tilt + 7, 1.06 + l), scalp(THREE.MathUtils.lerp(x, far, 0.65), tilt + 24, 1.1 + l), scalp(far, tilt + 42, 1.05 + l * 0.6)], r * (1 + noise(k + 2) * 0.14)));
    }
  });
  return mergeGeometries(parts.map((g) => { const c = g.toNonIndexed(); return c; }));
}
const curveTube = (pts: THREE.Vector3[], r: number, seg = 24) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 10);

let cache: ReturnType<typeof build> | undefined;
function build() {
  const smile = [-0.115, -0.06, 0, 0.06, 0.115].map((x) => { const y = -0.215 + 5.2 * x * x * 0.62; return V(x, y, faceZ(x, y) + 0.004); });
  const brow = [0.09, 0.15, 0.225].map((x, i) => { const y = [0.118, 0.142, 0.112][i]; return V(x, y, faceZ(x, y) + 0.012); });
  const torso = new THREE.LatheGeometry([[0, 0.74], [0.26, 0.74], [0.315, 0.78], [0.325, 0.9], [0.32, 1.05], [0.325, 1.2], [0.315, 1.32], [0.265, 1.43], [0.17, 1.5], [0.1, 1.54], [0, 1.55]].map(([x, y]) => new THREE.Vector2(x, y)), 48);
  torso.scale(1.06, 1, 0.76); torso.computeVertexNormals();
  return { head: headGeometry(), hair: hairGeometry(), smile: curveTube(smile, 0.0125), brow: curveTube(brow, 0.0165), torso };
}

const Limb = ({ r1, r2, len, m, children, innerRef }: { r1: number; r2: number; len: number; m: THREE.Material; children?: ReactNode; innerRef: RefObject<THREE.Group> }) => (
  <group ref={innerRef}>
    <mesh material={m} castShadow><sphereGeometry args={[r1, 24, 18]} /></mesh>
    <mesh material={m} position-y={-len / 2} castShadow><cylinderGeometry args={[r1, r2, len, 28, 1, true]} /></mesh>
    <mesh material={m} position-y={-len} castShadow><sphereGeometry args={[r2, 24, 18]} /></mesh>
    {children}
  </group>
);

const Hand = ({ side }: { side: 1 | -1 }) => (
  <group>
    <mesh material={skin} scale={[0.07, 0.078, 0.052]} position-y={-0.045} castShadow><sphereGeometry args={[1, 24, 18]} /></mesh>
    {[-0.045, -0.015, 0.015, 0.045].map((x, i) => (
      <group key={x} position={[x, -0.095, 0.006]} rotation={[0.45, 0, x * 2.4]}>
        <mesh material={skin} position-y={-0.022} castShadow><capsuleGeometry args={[0.019, 0.034 + (i === 1 || i === 2 ? 0.012 : 0), 6, 12]} /></mesh>
        <mesh material={skin} position={[0, -0.056, 0.016]} rotation-x={-0.9} castShadow><capsuleGeometry args={[0.0175, 0.026, 6, 12]} /></mesh>
      </group>
    ))}
    <mesh material={skin} position={[-side * 0.066, -0.05, 0.022]} rotation={[0.4, 0, -side * 0.7]} castShadow><capsuleGeometry args={[0.02, 0.05, 6, 12]} /></mesh>
  </group>
);

type State = { a: THREE.Vector3; b: THREE.Vector3; fa: THREE.Vector3; fb: THREE.Vector3; hip: number; lean: number; twist: number; yaw: number; pitch: number; roll: number };
const blank = (): State => ({ a: V(-0.46, 0.84, 0.1), b: V(0.46, 0.84, 0.1), fa: V(-0.15, -0.04, 0), fb: V(0.15, -0.04, 0.02), hip: 0, lean: 0, twist: 0, yaw: 0, pitch: 0, roll: 0 });

function pose(s: State, name: Pose, t: number) {
  const w = Math.sin;
  s.a.set(-0.46, 0.84, 0.1); s.b.set(0.46, 0.84, 0.1); s.fa.set(-0.16, -0.04, 0); s.fb.set(0.16, -0.04, 0.05);
  s.hip = w(t * 1.7) * 0.006; s.lean = 0.02; s.twist = w(t * 0.6) * 0.05; s.yaw = w(t * 0.5) * 0.18; s.pitch = 0; s.roll = w(t * 0.7) * 0.03;
  switch (name) {
    case "reach": s.b.set(0.55, 1.35, 0.42); s.a.set(-0.42, 0.95, 0.12); s.lean = 0.08; s.twist = 0.25; s.yaw = 0.3; s.pitch = -0.08; break;
    case "work": s.b.set(0.42 + w(t * 3) * 0.1, 1.22 + Math.cos(t * 3) * 0.1, 0.55); s.a.set(-0.34, 0.92, 0.1); s.lean = 0.1; s.twist = 0.2; s.yaw = 0.2; s.pitch = 0.05; break;
    case "type": s.a.set(-0.15 + w(t * 9) * 0.02, 1.04 + Math.max(0, w(t * 13)) * 0.025, 0.55); s.b.set(0.15 + w(t * 8 + 1) * 0.02, 1.04 + Math.max(0, w(t * 15 + 2)) * 0.025, 0.55); s.lean = 0.1; s.pitch = 0.2 + w(t * 0.8) * 0.04; s.yaw = w(t * 0.4) * 0.1; break;
    case "talk": s.b.set(0.42 + w(t * 2.1) * 0.08, 1.2 + w(t * 3.1) * 0.1, 0.42); s.a.set(-0.36, 1.0 + w(t * 2.6 + 2) * 0.06, 0.38); s.twist = w(t * 1.1) * 0.1; s.pitch = w(t * 2.2) * 0.05; break;
    case "wave": s.b.set(0.62 + w(t * 7) * 0.13, 1.86, 0.24); s.a.set(-0.36, 0.93, 0.02); s.roll = 0.1; s.yaw = 0.05; break;
    case "carry": s.a.set(-0.24, 1.08, 0.48); s.b.set(0.24, 1.08, 0.48); s.lean = -0.07; s.hip = -0.02 + w(t * 2.4) * 0.008; break;
    case "build": s.b.set(0.4 + w(t * 1.3) * 0.18, 1.45 + Math.cos(t * 1.3) * 0.14, 0.5); s.a.set(-0.4 + w(t * 1.1 + 2) * 0.1, 1.3 + w(t * 1.5) * 0.14, 0.48); s.pitch = -0.08; s.yaw = w(t * 1.3) * 0.25; break;
    case "bat": s.fa.set(-0.16, -0.04, -0.22); s.fb.set(0.16, -0.04, 0.24); s.hip = -0.07; s.lean = 0.2; s.pitch = -0.12; break;
  }
  return s;
}

export type EngineerProps = ThreeElements["group"] & {
  pose?: Pose; hold?: ReactNode; front?: ReactNode;
  /** Optional live hand targets in the character's own space. */
  handA?: RefObject<THREE.Vector3 | null>; handB?: RefObject<THREE.Vector3 | null>; still?: boolean;
};

export function Engineer3D({ pose: name = "idle", hold, front, handA, handB, still, ...group }: EngineerProps) {
  const g = useMemo(() => (cache ??= build()), []);
  const r = {
    body: useRef<THREE.Group>(null), head: useRef<THREE.Group>(null), eyes: useRef<THREE.Group>(null),
    ua: useRef<THREE.Group>(null), la: useRef<THREE.Group>(null), ha: useRef<THREE.Group>(null), ub: useRef<THREE.Group>(null), lb: useRef<THREE.Group>(null), hb: useRef<THREE.Group>(null),
    ta: useRef<THREE.Group>(null), sa: useRef<THREE.Group>(null), oa: useRef<THREE.Group>(null), tb: useRef<THREE.Group>(null), sb: useRef<THREE.Group>(null), ob: useRef<THREE.Group>(null),
  };
  const now = useRef(pose(blank(), name, 0)), want = useRef(blank());
  const tmp = useMemo(() => ({ from: V(), mid: V(), end: V(), pole: V() }), []);

  useFrame(({ clock }, dt) => {
    const t = still ? 0.4 : clock.elapsedTime, n = now.current, w = pose(want.current, name, t);
    if (handA?.current) w.a.copy(handA.current);
    if (handB?.current) w.b.copy(handB.current);
    const k = still ? 1 : 1 - Math.exp(-dt * 11);
    (["a", "b", "fa", "fb"] as const).forEach((x) => n[x].lerp(w[x], handA && x !== "fa" && x !== "fb" ? Math.max(k, 0.6) : k));
    (["hip", "lean", "twist", "yaw", "pitch", "roll"] as const).forEach((x) => { n[x] += (w[x] - n[x]) * k; });
    const body = r.body.current!;
    body.position.set(0, n.hip, 0); body.rotation.set(n.lean, n.twist, 0);
    body.updateMatrix();
    r.head.current!.rotation.set(n.pitch - n.lean * 0.7, n.yaw - n.twist * 0.6, n.roll);
    const blink = still ? 1 : 1 - Math.pow(Math.max(0, Math.sin(t * 1.55)), 260) * 0.95;
    r.eyes.current!.scale.y = blink;
    const limb = (side: number, y: number, x: number, target: THREE.Vector3, l1: number, l2: number, pole: [number, number, number], u: THREE.Group, l: THREE.Group, e: THREE.Group, foot: boolean) => {
      tmp.from.set(side * x, y, 0);
      if (foot) tmp.from.y += n.hip; else tmp.from.applyMatrix4(body.matrix);
      solve(tmp.from, target, l1, l2, tmp.pole.set(...pole), tmp.mid, tmp.end);
      aim(u, tmp.from, tmp.mid); aim(l, tmp.mid, tmp.end);
      e.position.copy(tmp.end);
      if (!foot) e.quaternion.copy(l.quaternion);
    };
    limb(-1, 1.36, 0.325, n.a, 0.33, 0.31, [-0.7, -0.35, -0.7], r.ua.current!, r.la.current!, r.ha.current!, false);
    limb(1, 1.36, 0.325, n.b, 0.33, 0.31, [0.7, -0.35, -0.7], r.ub.current!, r.lb.current!, r.hb.current!, false);
    limb(-1, 0.8, 0.15, n.fa, 0.44, 0.42, [-0.1, 0, 1], r.ta.current!, r.sa.current!, r.oa.current!, true);
    limb(1, 0.8, 0.15, n.fb, 0.44, 0.42, [0.1, 0, 1], r.tb.current!, r.sb.current!, r.ob.current!, true);
  });

  const Shoe = () => (
    <group>
      <mesh material={shoe} position={[0, -0.02, 0.05]} scale={[0.112, 0.088, 0.185]} castShadow><sphereGeometry args={[1, 28, 20]} /></mesh>
      <RoundedBox args={[0.185, 0.045, 0.35]} radius={0.024} position={[0, -0.072, 0.052]} material={rib} castShadow />
      <mesh material={mat.mint} position={[0, -0.05, 0.215]} rotation-x={0.5}><boxGeometry args={[0.07, 0.008, 0.012]} /></mesh>
      <mesh material={shoe} position={[0, 0.035, 0]} castShadow><cylinderGeometry args={[0.085, 0.092, 0.07, 24]} /></mesh>
    </group>
  );
  return (
    <group {...group}><group position-y={LEG}>
      <group ref={r.body}>
        <mesh geometry={g.torso} material={cloth} castShadow receiveShadow />
        <mesh material={rib} position-y={0.775} scale={[1.06, 1, 0.76]} castShadow><cylinderGeometry args={[0.317, 0.3, 0.075, 40]} /></mesh>
        <mesh material={denim} position-y={0.75} scale={[1, 0.62, 0.74]} castShadow><sphereGeometry args={[0.3, 32, 20]} /></mesh>
        {/* pocket, cords and hood */}
        <RoundedBox args={[0.36, 0.2, 0.06]} radius={0.03} position={[0, 0.95, 0.228]} rotation-x={0.02} material={rib} />
        {[-0.055, 0.055].map((x) => <group key={x}><mesh material={cloth} position={[x, 1.34, 0.236]} rotation-x={-0.22}><capsuleGeometry args={[0.009, 0.17, 4, 8]} /></mesh><mesh material={mat.mint} position={[x, 1.245, 0.258]}><capsuleGeometry args={[0.012, 0.03, 4, 8]} /></mesh></group>)}
        <mesh material={cloth} position={[0, 1.485, -0.03]} rotation-x={Math.PI / 2 - 0.22} scale={[1.05, 0.95, 1]} castShadow><torusGeometry args={[0.17, 0.068, 18, 40]} /></mesh>
        <mesh material={cloth} position={[0, 1.42, -0.21]} rotation-x={0.35} scale={[0.22, 0.17, 0.1]} castShadow><sphereGeometry args={[1, 28, 20]} /></mesh>
        <mesh material={skin} position-y={1.55} castShadow><cylinderGeometry args={[0.108, 0.125, 0.22, 28]} /></mesh>
        {/* headphones around the neck */}
        <group position={[0, 1.555, 0.02]} rotation-x={0.2}>
          <mesh material={mat.graphite} rotation-x={Math.PI / 2} rotation-z={Math.PI} castShadow><torusGeometry args={[0.205, 0.02, 12, 40, Math.PI]} /></mesh>
          {[-1, 1].map((s) => <group key={s} position={[s * 0.2, -0.035, 0.05]} rotation={[0.2, s * 0.5, s * 0.25]}><mesh material={mat.graphite} rotation-z={Math.PI / 2} castShadow><cylinderGeometry args={[0.078, 0.084, 0.05, 32]} /></mesh><mesh material={mat.mint} rotation-y={Math.PI / 2} position-x={s * 0.027}><torusGeometry args={[0.05, 0.005, 8, 32]} /></mesh></group>)}
        </group>
        <group position={[0, 1.66, 0.01]}>
          <group ref={r.head} scale={0.84}>
            <group position-y={0.41}>
              <mesh geometry={g.head} material={skin} castShadow receiveShadow />
              <mesh geometry={g.hair} material={hair} castShadow />
              {[-1, 1].map((s) => (
                <group key={s}>
                  <mesh material={skin} position={[s * 0.4, -0.045, -0.02]} rotation={[0, s * 0.35, s * -0.12]} scale={[0.045, 0.088, 0.06]} castShadow><sphereGeometry args={[1, 24, 18]} /></mesh>
                  <mesh geometry={g.brow} material={hair} scale-x={s} />
                </group>
              ))}
              <group ref={r.eyes} position-y={0.012}>
                {[-1, 1].map((s) => (
                  <group key={s} position={[s * 0.148, 0, faceZ(0.148, 0.012) - 0.012]} rotation-y={s * 0.32}>
                    <mesh material={eye} scale={[0.04, 0.054, 0.026]}><sphereGeometry args={[1, 28, 20]} /></mesh>
                    <mesh material={spark} position={[0.012, 0.024, 0.026]} scale={[0.0125, 0.0145, 0.006]}><sphereGeometry args={[1, 12, 10]} /></mesh>
                    <mesh material={spark} position={[-0.014, -0.022, 0.0255]} scale={[0.006, 0.006, 0.004]}><sphereGeometry args={[1, 10, 8]} /></mesh>
                  </group>
                ))}
              </group>
              <mesh material={skin} position={[0, -0.075, faceZ(0, -0.075) + 0.008]} scale={[0.044, 0.04, 0.045]} castShadow><sphereGeometry args={[1, 24, 18]} /></mesh>
              <mesh geometry={g.smile} material={lips} />
              {LOOK.glasses && [-1, 1].map((s) => <mesh key={s} material={mat.glass} position={[s * 0.148, 0.005, faceZ(0.148, 0) + 0.05]} rotation-y={s * 0.2}><torusGeometry args={[0.095, 0.011, 10, 40]} /></mesh>)}
            </group>
          </group>
        </group>
        {front}
      </group>
      {([["a", -1], ["b", 1]] as const).map(([k, s]) => (
        <group key={k}>
          <Limb innerRef={r[`u${k}`]} r1={0.118} r2={0.098} len={0.33} m={cloth} />
          <Limb innerRef={r[`l${k}`]} r1={0.098} r2={0.076} len={0.27} m={cloth}><mesh material={rib} position-y={-0.275} castShadow><cylinderGeometry args={[0.076, 0.068, 0.06, 28]} /></mesh></Limb>
          <group ref={r[`h${k}`]}><Hand side={s} />{s === 1 && hold}</group>
          <Limb innerRef={r[`t${k}`]} r1={0.142} r2={0.112} len={0.44} m={denim} />
          <Limb innerRef={r[`s${k}`]} r1={0.112} r2={0.094} len={0.37} m={denim} />
          <group ref={r[`o${k}`]} rotation-y={s * 0.16}><Shoe /></group>
        </group>
      ))}
    </group></group>
  );
}
