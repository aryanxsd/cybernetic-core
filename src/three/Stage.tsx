import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

/** Studio light built from shapes, so nothing is downloaded. */
export const Studio = ({ power = 1 }: { power?: number }) => (
  <Environment resolution={256} frames={1} environmentIntensity={power}>
    <color attach="background" args={["#0a0c0e"]} />
    <Lightformer form="rect" intensity={2.6} color="#ffffff" position={[-3, 5, 4]} scale={[6, 4, 1]} target={[0, 1, 0]} />
    <Lightformer form="rect" intensity={3.4} color="#bfe0ff" position={[6, 2.5, -2]} scale={[2, 6, 1]} target={[0, 1, 0]} />
    <Lightformer form="rect" intensity={1.8} color="#d6ffec" position={[-6, 2, -3]} scale={[2, 6, 1]} target={[0, 1, 0]} />
    <Lightformer form="rect" intensity={0.6} color="#ffffff" position={[0, -3, 3]} scale={[8, 3, 1]} target={[0, 1, 0]} />
  </Environment>
);

export const Lights = () => (
  <>
    <directionalLight position={[-3, 6, 5]} intensity={1.7} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-3} shadow-bias={-0.0004} shadow-normalBias={0.03} />
    <directionalLight position={[5, 3, -4]} intensity={1.5} color="#a9d4ff" />
  </>
);

const target = new THREE.Vector3();
/** Points the camera and backs it off until `width` units fit, whatever the shape of the box. */
function Rig({ at, look, width, height, sway, cols }: { at: [number, number, number]; look: [number, number, number]; width: number; height: number; sway: number; cols?: number }) {
  const { camera, size } = useThree();
  const base = useRef(new THREE.Vector3()), eye = useRef(new THREE.Vector3()), seen = useRef("");
  useEffect(() => {
    if (cols) {
      camera.position.set(0, look[1] + 1.2, 8); camera.lookAt(0, look[1], 0);
      (camera as THREE.OrthographicCamera).zoom = size.width / cols; camera.updateProjectionMatrix();
      return;
    }
    const cam = camera as THREE.PerspectiveCamera, dir = new THREE.Vector3(...at).sub(new THREE.Vector3(...look)).normalize();
    const half = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), dist = Math.max(height / 2 / half, width / 2 / (half * (size.width / size.height)));
    base.current.copy(dir.multiplyScalar(dist)).add(new THREE.Vector3(...look));
    // Jump on first draw and on resize. Otherwise glide there.
    const box = `${size.width}x${size.height}`;
    if (sway && seen.current === box) return;
    seen.current = box; eye.current.set(...look);
    cam.position.copy(base.current); cam.lookAt(eye.current);
  }, [camera, size, at, look, width, height, cols, sway]);
  useFrame(({ pointer }, dt) => {
    if (!sway) return;
    const k = 1 - Math.exp(-dt * 3);
    camera.position.x += (base.current.x + pointer.x * sway - camera.position.x) * k;
    camera.position.y += (base.current.y + pointer.y * sway * 0.4 - camera.position.y) * k;
    camera.position.z += (base.current.z - camera.position.z) * k;
    eye.current.lerp(target.set(...look), k);
    camera.lookAt(eye.current);
  });
  return null;
}

type StageProps = { children: ReactNode; at?: [number, number, number]; look?: [number, number, number]; width?: number; height?: number; motion?: boolean; className?: string; label: string; shadow?: boolean; sway?: number; fov?: number; cols?: number };
const AT: [number, number, number] = [0, 1.9, 6], LOOK: [number, number, number] = [0, 1.15, 0];

/** A 3D scene that only exists while it is near the screen. */
export function Stage({ children, at = AT, look = LOOK, width = 4, height = 2.9, motion = true, className = "", label, shadow = true, sway = 0.25, fov = 28, cols }: StageProps) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false), [seen, setSeen] = useState(false);
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio, 1.75));
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const a = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "500px" });
    const b = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    a.observe(el); b.observe(el);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  return (
    <div ref={box} className={`stage3d ${className}`} role="img" aria-label={label}>
      {near && (
        <Guard>
          <Canvas shadows dpr={dpr} orthographic={!!cols} camera={{ fov, position: at, near: 0.1, far: 60 }} frameloop={seen && motion ? "always" : "demand"} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
            {/* Slow graphics chip: draw fewer pixels rather than drop frames. */}
            <PerformanceMonitor ms={200} iterations={5} bounds={() => [40, 90]} flipflops={2} onDecline={() => setDpr((d) => Math.max(0.8, d * 0.8))} />
            <Suspense fallback={null}>
              <Studio /><Lights />
              <Rig at={at} look={look} width={width} height={height} sway={motion && !cols ? sway : 0} cols={cols} />
              {children}
              {shadow && <ContactShadows position={[0, 0.002, 0]} opacity={0.65} scale={9} blur={2.2} far={2.2} resolution={256} frames={motion ? Infinity : 1} color="#000" />}
            </Suspense>
          </Canvas>
        </Guard>
      )}
    </div>
  );
}
