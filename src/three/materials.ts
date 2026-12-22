import { invalidate } from "@react-three/fiber";
import * as THREE from "three";

export const palette = {
  mint: "#4df0a8", ice: "#a9d4ff", amber: "#ffb35c", porcelain: "#eceff1", steel: "#8b939c", graphite: "#24292f", ink: "#0b0d10",
};

const physical = (p: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial(p);
const glow = (color: string, power = 1.05) => new THREE.MeshStandardMaterial({ color: "#000", emissive: color, emissiveIntensity: power, toneMapped: false });

export const mat = {
  porcelain: physical({ color: palette.porcelain, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 }),
  graphite: physical({ color: palette.graphite, roughness: 0.42, metalness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.3 }),
  dark: physical({ color: "#14171b", roughness: 0.55, metalness: 0.4 }),
  steel: physical({ color: "#b9c0c8", roughness: 0.24, metalness: 0.95 }),
  glass: physical({ color: "#07090b", roughness: 0.06, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02 }),
  clear: physical({ color: "#dff5ee", roughness: 0.05, transparent: true, opacity: 0.16, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }),
  rubber: physical({ color: "#16181b", roughness: 0.8 }),
  slate: physical({ color: "#66717c", roughness: 0.5, metalness: 0.2 }),
  mintBall: physical({ color: "#2fd48c", roughness: 0.25, clearcoat: 1 }), amberBall: physical({ color: "#ff9d3a", roughness: 0.25, clearcoat: 1 }),
  mint: glow(palette.mint), ice: glow(palette.ice), amber: glow(palette.amber), white: glow("#ffffff", 0.9),
};

/** Draws text or shapes to a texture, so 3D labels need no font download. */
export function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  const c = canvas.getContext("2d");
  if (c) draw(c);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  // Draw again once the web fonts have arrived.
  if (c && document.fonts) Promise.all([document.fonts.load('700 60px "Schibsted Grotesk Variable"'), document.fonts.load("700 60px Mukta", "नमस्ते")]).then(() => { c.clearRect(0, 0, w, h); draw(c); t.needsUpdate = true; invalidate(); }).catch(() => {});
  return t;
}
