import { useMemo, useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { canvasTexture, mat, palette } from "./materials";

const FONT = '700 PXpx "Schibsted Grotesk Variable", system-ui, sans-serif';

/** A box with its name printed on the front. */
export function Crate({ label, size = 0.62, dark, ...group }: ThreeElements["group"] & { label: string; size?: number; dark?: boolean }) {
  const map = useMemo(() => canvasTexture(512, 256, (c) => {
    let px = 104;
    do { px -= 4; c.font = FONT.replace("PX", String(px)); } while (c.measureText(label).width > 470);
    c.fillStyle = dark ? palette.mint : "#14171b"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(label, 256, 134);
  }), [label, dark]);
  return (
    <group {...group}>
      <RoundedBox args={[size, size, size]} radius={size * 0.13} smoothness={5} material={dark ? mat.graphite : mat.porcelain} castShadow receiveShadow />
      <mesh position-z={size / 2 + 0.003}><planeGeometry args={[size * 0.84, size * 0.42]} /><meshBasicMaterial map={map} transparent toneMapped={false} /></mesh>
      <mesh material={mat.mint} position={[0, -size * 0.31, size / 2 + 0.002]}><boxGeometry args={[size * 0.3, size * 0.03, 0.006]} /></mesh>
    </group>
  );
}

/** Bars that move like speech. */
export function Voice({ count = 11, height = 0.9, still, ...group }: ThreeElements["group"] & { count?: number; height?: number; still?: boolean }) {
  const bars = useRef<THREE.Group>(null);
  useFrame(({ clock }) => bars.current?.children.forEach((b, i) => {
    const t = still ? 1 : clock.elapsedTime, mid = 1 - Math.abs(i / (count - 1) - 0.5) * 1.3;
    b.scale.y = 0.12 + mid * height * (0.35 + 0.65 * Math.abs(Math.sin(t * 3.1 + i * 0.9) * Math.cos(t * 1.7 + i * 0.5)));
  }));
  return <group {...group}><group ref={bars}>{Array.from({ length: count }, (_, i) => <mesh key={i} material={i % 3 ? mat.mint : mat.ice} position-x={(i - (count - 1) / 2) * 0.12}><capsuleGeometry args={[0.032, 0.9, 6, 14]} /></mesh>)}</group></group>;
}

const panel = (kind: number) => canvasTexture(384, 256, (c) => {
  c.fillStyle = "rgba(77,240,168,.13)"; c.beginPath(); c.roundRect(4, 4, 376, 248, 26); c.fill();
  c.strokeStyle = palette.mint; c.lineWidth = 4; c.stroke();
  c.fillStyle = palette.mint;
  if (kind === 0) [[40, 150], [92, 100], [144, 125], [196, 70], [248, 95], [300, 48]].forEach(([x, y]) => { c.beginPath(); c.roundRect(x, y, 34, 212 - y, 8); c.fill(); });
  if (kind === 1) [250, 190, 280, 150, 220].forEach((w, i) => { c.globalAlpha = i % 2 ? 0.55 : 1; c.beginPath(); c.roundRect(36 + (i % 3) * 24, 38 + i * 38, w, 16, 8); c.fill(); });
  if (kind === 2) { const n = [[70, 128], [180, 64], [180, 192], [310, 100], [310, 180]]; c.lineWidth = 5; [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4]].forEach(([a, b]) => { c.beginPath(); c.moveTo(n[a][0], n[a][1]); c.lineTo(n[b][0], n[b][1]); c.stroke(); }); n.forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 19, 0, 7); c.fill(); }); }
});

/** A floating see-through screen. */
export function Holo({ kind, w = 0.66, show = 1, ...group }: ThreeElements["group"] & { kind: 0 | 1 | 2; w?: number; show?: number }) {
  const map = useMemo(() => panel(kind), [kind]), g = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (g.current) g.current.scale.setScalar(Math.max(0.001, g.current.scale.x + (show - g.current.scale.x) * (1 - Math.exp(-dt * 6)))); });
  return <group {...group}><group ref={g}><mesh><planeGeometry args={[w, w * 0.667]} /><meshBasicMaterial map={map} transparent side={THREE.DoubleSide} depthWrite={false} toneMapped={false} /></mesh></group></group>;
}
