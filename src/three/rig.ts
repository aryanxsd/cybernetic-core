import * as THREE from "three";

const DOWN = new THREE.Vector3(0, -1, 0);
const dir = new THREE.Vector3(), perp = new THREE.Vector3(), seg = new THREE.Vector3();

/** Two-bone IK. Writes the middle joint and the reachable end point. */
export function solve(from: THREE.Vector3, to: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3, mid: THREE.Vector3, end: THREE.Vector3) {
  dir.subVectors(to, from);
  const d = THREE.MathUtils.clamp(dir.length(), 0.08, (l1 + l2) * 0.998);
  dir.normalize();
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const out = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  perp.copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize();
  mid.copy(from).addScaledVector(dir, along).addScaledVector(perp, out);
  end.copy(from).addScaledVector(dir, d);
}

/** Places a limb modelled along -Y so it runs from a to b. */
export function aim(o: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) {
  o.position.copy(a);
  o.quaternion.setFromUnitVectors(DOWN, seg.subVectors(b, a).normalize());
}

/** A soft tapered lock of hair along a curve. */
export function lock(points: THREE.Vector3[], radius: number) {
  const curve = new THREE.CatmullRomCurve3(points), rings = 14, sides = 10;
  const g = new THREE.TubeGeometry(curve, rings, 1, sides);
  const p = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i <= rings; i++) {
    const t = i / rings, r = radius * Math.pow(Math.sin(Math.PI * Math.min(0.97, 0.16 + t * 0.84)), 0.7);
    curve.getPointAt(t, c);
    for (let j = 0; j <= sides; j++) {
      const k = i * (sides + 1) + j;
      v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r).add(c);
      p.setXYZ(k, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return g;
}
