import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import { BufferGeometry, Float32BufferAttribute, InstancedMesh, Object3D } from 'three';
import { createScreen } from './screenTexture';
import { Turntable } from './Turntable';

const silver = { color: '#c9cbcf', metalness: 0.92, roughness: 0.3 };
const graphite = { color: '#2a2c31', metalness: 0.55, roughness: 0.42 };
const black = { color: '#0c0d10', metalness: 0.3, roughness: 0.35 };

function Screen({ still }: { still: boolean }) {
  const screen = useMemo(createScreen, []);
  const invalidate = useThree((s) => s.invalidate);
  const typed = useRef({ n: 0, wait: 0.9, blink: 0, on: true });
  useEffect(() => {
    let live = true;
    const paint = () => { if (live) { screen.draw(still ? screen.total : typed.current.n); invalidate(); } };
    paint();
    document.fonts.load('500 30px "JetBrains Mono"').then(paint, () => {});
    return () => { live = false; };
  }, [screen, still, invalidate]);
  useFrame((_, dt) => {
    if (still) return;
    const t = typed.current;
    if (t.n < screen.total) {
      t.wait -= dt;
      if (t.wait <= 0) { t.n += 1; t.wait = 0.022 + Math.random() * 0.05; screen.draw(t.n); }
    } else {
      t.blink += dt;
      if (t.blink > 0.55) { t.blink = 0; t.on = !t.on; screen.draw(t.n, t.on); }
    }
  });
  return (
    <mesh position={[0, 0, 0.073]}>
      <planeGeometry args={[6.26, 3.6]} />
      <meshBasicMaterial map={screen.texture} toneMapped={false} />
    </mesh>
  );
}

function Monitor({ still }: { still: boolean }) {
  return (
    <group>
      <group position={[0, 2.95, -0.55]} rotation={[-0.045, 0, 0]}>
        <RoundedBox args={[6.44, 3.78, 0.1]} radius={0.05} smoothness={5} castShadow><meshStandardMaterial {...silver} /></RoundedBox>
        <RoundedBox args={[6.38, 3.72, 0.06]} radius={0.028} smoothness={4} position={[0, 0, 0.04]}><meshStandardMaterial {...black} /></RoundedBox>
        <RoundedBox args={[4.2, 2.1, 0.2]} radius={0.09} smoothness={5} position={[0, -0.1, -0.12]} castShadow><meshStandardMaterial {...graphite} /></RoundedBox>
        <Screen still={still} />
      </group>
      <RoundedBox args={[1.05, 2.4, 0.12]} radius={0.05} smoothness={5} position={[0, 1.24, -0.92]} rotation={[0.12, 0, 0]} castShadow receiveShadow><meshStandardMaterial {...silver} /></RoundedBox>
      <RoundedBox args={[2.1, 0.09, 1.5]} radius={0.04} smoothness={5} position={[0, 0.045, -0.6]} castShadow receiveShadow><meshStandardMaterial {...silver} /></RoundedBox>
    </group>
  );
}

// Key widths per row, in key units; every row adds up to 15.
const ROWS = [
  Array(15).fill(1), [...Array(13).fill(1), 2], [1.5, ...Array(12).fill(1), 1.5],
  [1.8, ...Array(11).fill(1), 2.2], [2.3, ...Array(10).fill(1), 2.7], [1.2, 1.2, 1.2, 6.4, 1, 1, 1, 1, 1],
] as number[][];

/** A key cap: a box whose top is slightly smaller than its base. */
function keyGeometry() {
  const g = new BufferGeometry(), b = 0.5, t = 0.43;
  const p = [[-b, 0, -b], [b, 0, -b], [b, 0, b], [-b, 0, b], [-t, 1, -t], [t, 1, -t], [t, 1, t], [-t, 1, t]];
  const faces = [[4, 7, 6, 5], [3, 2, 6, 7], [2, 1, 5, 6], [1, 0, 4, 5], [0, 3, 7, 4]];
  g.setAttribute('position', new Float32BufferAttribute(faces.flatMap(([a, c, d, e]) => [a, c, d, a, d, e].flatMap((i) => p[i])), 3));
  g.computeVertexNormals();
  return g;
}

function Keyboard() {
  const ref = useRef<InstancedMesh>(null);
  const geometry = useMemo(keyGeometry, []);
  const keys = useMemo(() => ROWS.flatMap((row, r) => {
    let x = -7.5;
    return row.map((w) => { const k = { x: x + w / 2, w, r }; x += w; return k; });
  }), []);
  useLayoutEffect(() => {
    const o = new Object3D(), u = 0.228;
    keys.forEach((k, i) => {
      o.position.set(k.x * u, 0.085, (k.r - 2.5) * u);
      o.scale.set(k.w * u - 0.03, 0.055, u - 0.03);
      o.updateMatrix(); ref.current!.setMatrixAt(i, o.matrix);
    });
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [keys]);
  return (
    <group position={[-0.35, 0.02, 1.32]} rotation={[0.035, 0, 0]}>
      <RoundedBox args={[3.62, 0.1, 1.56]} radius={0.045} smoothness={5} position={[0, 0.05, 0]} castShadow receiveShadow><meshStandardMaterial {...silver} /></RoundedBox>
      <instancedMesh ref={ref} args={[geometry, undefined, keys.length]} castShadow receiveShadow><meshStandardMaterial {...graphite} metalness={0.1} roughness={0.6} /></instancedMesh>
    </group>
  );
}

function Mouse() {
  return (
    <group position={[2.35, 0.02, 1.4]} rotation={[0, -0.12, 0]}>
      <mesh scale={[0.31, 0.2, 0.52]} castShadow><sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial {...graphite} roughness={0.35} /></mesh>
      <mesh position={[0, 0.165, -0.27]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.055, 0.055, 0.05, 24]} /><meshStandardMaterial {...silver} /></mesh>
    </group>
  );
}

function Desk({ still }: { still: boolean }) {
  return (
    <Turntable still={still} yaw={-0.42} eye={[3.9, 15.2]} look={1.75} aspect={1.24} float={0.07} zoom={2.2}>
      <RoundedBox args={[7.5, 0.2, 4.3]} radius={0.09} smoothness={6} position={[0, -0.1, 0.35]} castShadow receiveShadow><meshStandardMaterial color="#33363d" metalness={0.35} roughness={0.5} /></RoundedBox>
      <Monitor still={still} />
      <Keyboard />
      <Mouse />
    </Turntable>
  );
}

export default function Workstation({ still, active, onReady }: { still: boolean; active: boolean; onReady: () => void }) {
  return (
    <Canvas
      shadows="percentage" dpr={[1, 1.75]} camera={{ fov: 29, position: [0, 3.9, 15.2] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={still ? 'demand' : active ? 'always' : 'never'}
      onCreated={() => requestAnimationFrame(onReady)}
      aria-hidden="true"
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 5, -7]} intensity={2.4} color="#c9ccff" />
      <directionalLight position={[-4.5, 9, 6.5]} intensity={1.7} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={6} shadow-bias={-0.0004} shadow-normalBias={0.02}>
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 1, 24]} />
      </directionalLight>
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#8d8f94']} />
        <Lightformer intensity={3} position={[0, 7, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[11, 7, 1]} />
        <Lightformer intensity={2.2} position={[-8, 3, 3]} rotation={[0, Math.PI / 2, 0]} scale={[7, 4, 1]} />
        <Lightformer intensity={1} position={[8, 2, 4]} rotation={[0, -Math.PI / 2, 0]} scale={[5, 3, 1]} />
      </Environment>
      <Desk still={still} />
      <ContactShadows position={[0, -0.75, 0]} scale={13} blur={2.4} opacity={0.8} far={3} resolution={512} frames={still ? 1 : Infinity} color="#000000" />
    </Canvas>
  );
}
