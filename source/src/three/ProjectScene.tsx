import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import { Color, Group, MathUtils, Mesh, MeshStandardMaterial } from 'three';
import type { Project } from '../content';
import { Turntable } from './Turntable';

type Vec = [number, number, number];
type SceneProps = { value: number; still: boolean };

const M = {
  ivory: { color: '#eeece6', roughness: 0.55 },
  silver: { color: '#c4c6cb', metalness: 0.9, roughness: 0.28 },
  graphite: { color: '#2b2e35', metalness: 0.45, roughness: 0.42 },
  accent: { color: '#2a29ff', roughness: 0.32, emissive: '#2a29ff', emissiveIntensity: 0.35 },
} as const;
type Mat = keyof typeof M;

const Box = ({ size, at = [0, 0, 0], m = 'ivory', r = 0.05, turn = [0, 0, 0] }: { size: Vec; at?: Vec; m?: Mat; r?: number; turn?: Vec }) => (
  <RoundedBox args={size} radius={Math.min(r, Math.min(...size) / 2.05)} smoothness={4} position={at} rotation={turn} castShadow receiveShadow><meshStandardMaterial {...M[m]} /></RoundedBox>
);
const Cyl = ({ r, h, at = [0, 0, 0], m = 'ivory', turn = [0, 0, 0] }: { r: number; h: number; at?: Vec; m?: Mat; turn?: Vec }) => (
  <mesh position={at} rotation={turn} castShadow receiveShadow><cylinderGeometry args={[r, r, h, 64]} /><meshStandardMaterial {...M[m]} /></mesh>
);
const Ball = ({ r, at = [0, 0, 0], m = 'ivory' }: { r: number; at?: Vec; m?: Mat }) => (
  <mesh position={at} castShadow receiveShadow><sphereGeometry args={[r, 40, 28]} /><meshStandardMaterial {...M[m]} /></mesh>
);
/** Eases toward a target, or jumps there when motion is reduced. */
const go = (a: number, b: number, dt: number, still: boolean, speed = 6) => (still ? b : MathUtils.damp(a, b, speed, dt));

const blue = new Color('#2a29ff'), off = new Color('#565a64');
function Lamp({ on, at }: { on: boolean; at: Vec }) {
  return <mesh position={at}><sphereGeometry args={[0.075, 20, 16]} /><meshStandardMaterial color={on ? blue : off} emissive={on ? blue : '#000000'} emissiveIntensity={on ? 1.6 : 0} /></mesh>;
}

/** 1. A request rolls to a gate. The gate lets it reach a model or turns it back. */
function GuardScene({ value, still }: SceneProps) {
  const req = useRef<Group>(null), door = useRef<Group>(null), t = useRef(still ? 0.99 : 0), ok = value === 0;
  useEffect(() => { t.current = still ? 0.99 : 0; }, [value, still]);
  useFrame((_, dt) => {
    if (!still) t.current = (t.current + Math.min(dt, 0.05) / 3.6) % 1;
    const p = t.current, ease = MathUtils.smootherstep(p, 0.05, 0.42), after = MathUtils.smootherstep(p, 0.5, 0.85);
    const x = ok ? -2.5 + ease * 1.85 + after * 2.35 : -2.5 + ease * 1.85 - after * 1.1;
    req.current!.position.x = x; req.current!.rotation.z = -(x + 2.5) * 0.9;
    req.current!.scale.setScalar(still ? 1 : Math.min(1, p * 14, (1 - p) * 14) || 0.001);
    door.current!.position.y = go(door.current!.position.y, ok && p > 0.42 ? 2.05 : 0.93, dt, still, 9);
  });
  return (
    <>
      <Box size={[6, 0.14, 1.1]} at={[0, 0.07, 0]} m="silver" />
      <Box size={[5.8, 0.04, 0.16]} at={[0, 0.15, 0]} m="graphite" r={0.01} />
      {[-0.85, 0.85].map((z) => <Box key={z} size={[0.5, 2.7, 0.34]} at={[0, 1.4, z]} m="graphite" r={0.08} />)}
      <Box size={[0.62, 0.5, 2.2]} at={[0, 2.9, 0]} m="graphite" r={0.1} />
      <Lamp on={ok} at={[-0.32, 2.9, 0.4]} /><Lamp on={!ok} at={[-0.32, 2.9, -0.4]} />
      <group ref={door} position={[0, 0.93, 0]}><Box size={[0.1, 1.5, 1.34]} m={ok ? 'ivory' : 'accent'} r={0.04} /></group>
      <group ref={req} position={[-2.5, 0.52, 0]}><Ball r={0.36} m={ok ? 'accent' : 'ivory'} /><mesh><torusGeometry args={[0.365, 0.035, 12, 48]} /><meshStandardMaterial {...M.graphite} /></mesh></group>
      {[-1.15, 0, 1.15].map((z, i) => <group key={z} position={[2.55, 0, z]}><Box size={[0.78, 1.1 + i * 0.35, 0.86]} at={[0, 0.55 + i * 0.175, 0]} m={i === 1 ? 'silver' : 'ivory'} r={0.12} />{[0, 1, 2].map((k) => <Box key={k} size={[0.03, 0.06, 0.5]} at={[-0.39, 0.35 + k * 0.2, 0]} m="graphite" r={0.01} />)}</group>)}
    </>
  );
}

/** 2. A database, and the answer as rows that rise out of a table. */
const LIFT = [[0, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0], [0.2, 0.5, 0.35, 0.75, 0.4, 0.3, 0.6, 2, 0.45, 0.25, 0.5, 0.35]];
function SqlScene({ value, still }: SceneProps) {
  const cells = useRef<(Group | null)[]>([]), discs = useRef<(Group | null)[]>([]);
  useFrame(({ clock }, dt) => {
    cells.current.forEach((c, i) => { if (c) c.scale.y = go(c.scale.y, 0.25 + LIFT[value][i] * 0.8, dt, still, 4 + (i % 4)); });
    if (!still) discs.current.forEach((d, i) => { if (d) d.position.y = 0.42 + i * 0.66 + Math.max(0, Math.sin(clock.elapsedTime * 1.6 - i * 0.7)) * 0.07; });
  });
  return (
    <>
      <group position={[-1.75, 0, 0]}>
        {[0, 1, 2, 3].map((i) => <group key={i} ref={(g) => { discs.current[i] = g; }} position={[0, 0.42 + i * 0.66, 0]}><Cyl r={1} h={0.5} m={i === 3 ? 'ivory' : 'silver'} /><Cyl r={0.93} h={0.62} m="graphite" /><Lamp on at={[0.56, 0, 0.84]} /></group>)}
      </group>
      <Box size={[1.1, 0.1, 0.1]} at={[-0.35, 0.18, 0]} m="accent" />
      <group position={[1.55, 0, 0]}>
        <Box size={[3, 0.26, 2.4]} at={[0, 0.13, 0]} m="graphite" r={0.1} />
        {LIFT[0].map((_, i) => {
          const hot = value === 0 ? LIFT[0][i] === 1 : i === 7;
          return <group key={i} ref={(g) => { cells.current[i] = g; }} position={[-1.02 + (i % 4) * 0.68, 0.26, -0.72 + Math.floor(i / 4) * 0.72]}><Box size={[0.54, 1, 0.56]} at={[0, 0.5, 0]} m={hot ? 'accent' : 'ivory'} r={0.06} /></group>;
        })}
      </group>
    </>
  );
}

/** 3. Pages standing in a tray. The page with the answer lifts out, and the lens moves to it. */
const PAGE_OF = [1, 3, 2];
function DocsScene({ value, still }: SceneProps) {
  const pages = useRef<(Group | null)[]>([]), lens = useRef<Group>(null), hit = PAGE_OF[value];
  useFrame(({ clock }, dt) => {
    pages.current.forEach((p, i) => { if (!p) return; p.position.y = go(p.position.y, i === hit ? 2.4 : 1.35, dt, still, 5); p.rotation.x = go(p.rotation.x, i === hit ? -0.06 : -0.2, dt, still, 5); });
    const l = lens.current!, w = still ? 0 : clock.elapsedTime;
    l.position.set(0.55 + Math.sin(w * 0.8) * 0.3, go(l.position.y, 2.86, dt, still, 4), go(l.position.z, 1.55 - hit * 0.72, dt, still, 4));
  });
  return (
    <>
      <Box size={[3.1, 0.5, 3.5]} at={[0, 0.25, 0]} m="graphite" r={0.12} />
      {[0, 1, 2, 3].map((i) => (
        <group key={i} ref={(g) => { pages.current[i] = g; }} position={[0, 1.35, 1.1 - i * 0.72]} rotation={[-0.2, 0, 0]}>
          <Box size={[2.3, 2.5, 0.07]} r={0.03} />
          <Box size={[0.95, 0.15, 0.03]} at={[-0.45, 0.93, 0.045]} m="graphite" r={0.01} />
          {[0.6, 0.38, 0.16, -0.06, -0.28].map((y, k) => <Box key={y} size={[k === 4 ? 1.1 : 1.8, 0.09, 0.03]} at={[k === 4 ? -0.35 : 0, y, 0.045]} m={i === hit && (k === 1 || k === 2) ? 'accent' : 'silver'} r={0.01} />)}
        </group>
      ))}
      <group ref={lens} position={[0.55, 2.86, 1]} rotation={[-0.06, 0, 1.8]}>
        <mesh castShadow><torusGeometry args={[0.56, 0.08, 20, 64]} /><meshStandardMaterial {...M.silver} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.54, 0.54, 0.03, 48]} /><meshPhysicalMaterial color="#ffffff" transparent opacity={0.16} roughness={0.05} clearcoat={1} /></mesh>
        <Cyl r={0.09} h={1} at={[0, -1.12, 0]} m="graphite" />
      </group>
    </>
  );
}

/** A limb between two points. */
function Limb({ to, r, m = 'ivory' }: { to: number; r: number; m?: Mat }) {
  return <mesh position={[0, -to / 2, 0]} castShadow receiveShadow><capsuleGeometry args={[r, to, 12, 28]} /><meshStandardMaterial {...M[m]} /></mesh>;
}
/** 4. A figure lifts a dumbbell once for each press, watched by a phone on a stand. */
function RepsScene({ value, still }: SceneProps) {
  const fore = useRef<Group>(null), lift = useRef(1), was = useRef(value);
  useFrame(({ clock }, dt) => {
    if (was.current !== value) { was.current = value; lift.current = 0; }
    lift.current = still ? 1 : Math.min(1, lift.current + dt / 0.95);
    const up = still ? (value % 2 ? 1 : 0.25) : Math.sin(lift.current * Math.PI) + (lift.current === 1 ? 0.16 + Math.sin(clock.elapsedTime * 1.4) * 0.05 : 0);
    fore.current!.rotation.x = -0.5 - Math.min(1, up) * 1.85;
  });
  const arm = (x: number, moving: boolean) => (
    <group position={[x, 3.02, 0]} rotation={[0.06, 0, x * 0.1]}>
      <Ball r={0.23} m={moving ? 'accent' : 'ivory'} /><Limb to={0.82} r={0.17} />
      <group ref={moving ? fore : undefined} position={[0, -0.88, 0]} rotation={[-0.25, 0, 0]}>
        <Ball r={0.18} m={moving ? 'accent' : 'ivory'} /><Limb to={0.72} r={0.14} />
        <group position={[0, -0.9, 0]}><Ball r={0.17} m={moving ? 'accent' : 'ivory'} />
          {moving && <><Cyl r={0.06} h={1.1} turn={[0, 0, Math.PI / 2]} m="silver" />{[-0.5, -0.36, 0.36, 0.5].map((d) => <Cyl key={d} r={Math.abs(d) > 0.4 ? 0.24 : 0.33} h={0.13} at={[d, 0, 0]} turn={[0, 0, Math.PI / 2]} m="graphite" />)}</>}
        </group>
      </group>
    </group>
  );
  return (
    <>
      <group position={[-0.75, 0, -0.2]}>
        <Ball r={0.42} at={[0, 4.02, 0]} /><Cyl r={0.14} h={0.4} at={[0, 3.52, 0]} />
        <mesh position={[0, 2.6, 0]} scale={[1.18, 1, 0.72]} castShadow receiveShadow><capsuleGeometry args={[0.46, 0.75, 16, 36]} /><meshStandardMaterial {...M.ivory} /></mesh>
        <mesh position={[0, 1.88, 0]} scale={[1.05, 0.7, 0.72]} castShadow><sphereGeometry args={[0.46, 36, 24]} /><meshStandardMaterial {...M.graphite} /></mesh>
        {[-0.27, 0.27].map((x) => <group key={x} position={[x, 1.72, 0]}><Limb to={1.3} r={0.2} m="graphite" /><Box size={[0.32, 0.18, 0.62]} at={[0, -1.6, 0.12]} r={0.08} /></group>)}
        {arm(-0.76, false)}{arm(0.76, true)}
      </group>
      <group position={[1.95, 0, 1.35]} rotation={[0, -2.35, 0]}>
        {[0, 2.1, 4.2].map((a) => <group key={a} rotation={[0, a, 0]}><Cyl r={0.035} h={1.05} at={[0.24, 0.46, 0]} turn={[0, 0, 0.45]} m="silver" /></group>)}
        <Cyl r={0.05} h={0.9} at={[0, 1.3, 0]} m="silver" />
        <Box size={[0.72, 1.35, 0.1]} at={[0, 2.35, 0]} m="graphite" r={0.05} /><Box size={[0.62, 1.22, 0.02]} at={[0, 2.35, -0.05]} m="accent" r={0.009} /><Lamp on at={[0, 2.85, 0.06]} />
      </group>
    </>
  );
}

/** 5. A sample tube moves through four stations. */
function PipelineScene({ value, still }: SceneProps) {
  const tube = useRef<Group>(null), rollers = useRef<(Group | null)[]>([]);
  useFrame(({ clock }, dt) => {
    const x = value === 0 ? -3.05 : value > 4 ? 3.05 : -2.1 + (value - 1) * 1.4;
    tube.current!.position.x = go(tube.current!.position.x, x, dt, still, 3.4);
    tube.current!.position.y = 1.02 + (still ? 0 : Math.sin(clock.elapsedTime * 2) * 0.03);
    if (!still && value > 0 && value <= 4) rollers.current.forEach((r) => { if (r) r.rotation.z -= dt * 5; });
  });
  return (
    <>
      <Box size={[6.9, 0.18, 1.3]} at={[0, 0.3, 0]} m="graphite" r={0.08} />
      {Array.from({ length: 15 }, (_, i) => <group key={i} ref={(g) => { rollers.current[i] = g; }} position={[-3.22 + i * 0.46, 0.45, 0]}><Cyl r={0.09} h={1.1} turn={[Math.PI / 2, 0, 0]} m="silver" /></group>)}
      {[0, 1, 2, 3].map((i) => (
        <group key={i} position={[-2.1 + i * 1.4, 0, 0]}>
          <Box size={[0.86, 2.05, 0.24]} at={[0, 1.05, -0.78]} m={i % 2 ? 'silver' : 'ivory'} r={0.08} />
          {[-0.36, 0.36].map((x) => <Box key={x} size={[0.13, 2.05, 0.2]} at={[x, 1.05, 0.78]} m={i % 2 ? 'silver' : 'ivory'} r={0.05} />)}
          <Box size={[0.94, 0.5, 1.84]} at={[0, 2.3, 0]} m={value === i + 1 ? 'accent' : i % 2 ? 'silver' : 'ivory'} r={0.12} />
          <Lamp on={value > i} at={[0, 2.3, 0.94]} />
        </group>
      ))}
      <group ref={tube} position={[-3.05, 1.02, 0]}>
        <Box size={[0.42, 0.26, 0.42]} at={[0, -0.36, 0]} m="graphite" r={0.05} />
        <mesh position={[0, 0.12, 0]}><capsuleGeometry args={[0.15, 0.66, 10, 28]} /><meshPhysicalMaterial color="#ffffff" transparent opacity={0.32} roughness={0.06} clearcoat={1} /></mesh>
        <mesh position={[0, 0, 0]}><capsuleGeometry args={[0.115, 0.4, 10, 28]} /><meshStandardMaterial {...M.accent} emissiveIntensity={0.7} /></mesh>
        <Cyl r={0.17} h={0.14} at={[0, 0.62, 0]} m="graphite" />
      </group>
    </>
  );
}

/** 6. A tall pile of paper beside a clock. After, only a thin report is left. */
function ReportScene({ value, still }: SceneProps) {
  const sheets = useRef<(Group | null)[]>([]), hand = useRef<Group>(null), n = 34;
  const pose = useMemo(() => Array.from({ length: n }, (_, i) => ({ turn: Math.sin(i * 12.9898) * 0.16, x: Math.sin(i * 78.233) * 0.07, z: Math.sin(i * 39.42) * 0.07 })), []);
  useFrame((_, dt) => {
    sheets.current.forEach((s, i) => {
      if (!s) return;
      const keep = i < 2, y = value ? (keep ? 0.05 + i * 0.1 : 4.6 + (i - 2) * 0.03) : 0.05 + i * 0.1;
      const size = value && !keep ? 0.001 : 1, k = go(s.scale.x, size, dt, still, 9 - (i / n) * 5);
      s.scale.setScalar(k); s.position.y = go(s.position.y, y, dt, still, 4); s.rotation.y = go(s.rotation.y, value && keep ? 0 : pose[i].turn, dt, still, 4);
    });
    if (!still) hand.current!.rotation.z -= dt * (value ? 1.1 : 5);
  });
  return (
    <>
      <group position={[-1.15, 0, 0.1]}>
        {pose.map((p, i) => <group key={i} ref={(g) => { sheets.current[i] = g; }} position={[p.x, 0.05 + i * 0.1, p.z]} rotation={[0, p.turn, 0]}><Box size={[2.1, 0.085, 2.6]} m={i % 9 === 4 ? 'silver' : 'ivory'} r={0.02} />{i === 1 && <Box size={[1.5, 0.02, 0.24]} at={[0, 0.05, -0.8]} m="accent" r={0.009} />}</group>)}
      </group>
      <group position={[1.75, 1.72, 0.2]} rotation={[0, 0.12, 0]}>
        <Cyl r={1.45} h={0.42} turn={[Math.PI / 2, 0, 0]} m="graphite" /><Cyl r={1.3} h={0.04} at={[0, 0, 0.21]} turn={[Math.PI / 2, 0, 0]} />
        {Array.from({ length: 12 }, (_, i) => <group key={i} rotation={[0, 0, (i * Math.PI) / 6]}><Box size={[0.055, i % 3 ? 0.13 : 0.26, 0.03]} at={[0, 1.08, 0.24]} m="graphite" r={0.01} /></group>)}
        <group rotation={[0, 0, -1.05]}><Box size={[0.1, 0.72, 0.04]} at={[0, 0.3, 0.27]} m="graphite" r={0.015} /></group>
        <group ref={hand}><Box size={[0.07, 1.05, 0.04]} at={[0, 0.44, 0.31]} m="accent" r={0.015} /></group>
        <Cyl r={0.1} h={0.12} at={[0, 0, 0.3]} turn={[Math.PI / 2, 0, 0]} m="graphite" />
        {[-0.75, 0.75].map((x) => <Cyl key={x} r={0.1} h={0.62} at={[x, -1.42, 0]} turn={[0, 0, x > 0 ? 0.45 : -0.45]} m="silver" />)}
      </group>
    </>
  );
}

const SCENES: Record<Project['demo'], { Scene: (p: SceneProps) => ReactNode; yaw: number; eye: [number, number]; look: number; base: number }> = {
  guard: { Scene: GuardScene, yaw: 0.5, eye: [4.7, 14.6], look: 1.15, base: 3.75 },
  sql: { Scene: SqlScene, yaw: -0.4, eye: [5.8, 14.4], look: 1.0, base: 3.75 },
  docs: { Scene: DocsScene, yaw: -0.55, eye: [4.8, 14.2], look: 1.55, base: 3 },
  reps: { Scene: RepsScene, yaw: -0.55, eye: [3.6, 14.2], look: 1.95, base: 3 },
  pipeline: { Scene: PipelineScene, yaw: 0.45, eye: [5.4, 15.7], look: 0.95, base: 4.1 },
  report: { Scene: ReportScene, yaw: -0.35, eye: [4.1, 14.4], look: 1.5, base: 3.6 },
};

function Redraw({ value }: { value: number }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => { invalidate(); }, [value, invalidate]);
  return null;
}

/** Dims the plinth to suit a dark or light stage. */
function Plinth({ r, dark }: { r: number; dark: boolean }) {
  const mesh = useRef<Mesh>(null);
  useEffect(() => { (mesh.current!.material as MeshStandardMaterial).needsUpdate = true; }, [dark]);
  return <mesh ref={mesh} position={[0, -0.3, 0]} receiveShadow castShadow><cylinderGeometry args={[r, r, 0.6, 96]} /><meshStandardMaterial color={dark ? '#1d2027' : '#f3f1ec'} roughness={0.6} metalness={dark ? 0.3 : 0} /></mesh>;
}

export default function ProjectScene({ kind, value, still, active, dark, onReady }: { kind: Project['demo']; value: number; still: boolean; active: boolean; dark: boolean; onReady: () => void }) {
  const { Scene, yaw, eye, look, base } = SCENES[kind];
  return (
    <Canvas shadows="percentage" dpr={[1, 1.75]} camera={{ fov: 29, position: [0, eye[0], eye[1]] }} gl={{ antialias: true, alpha: true }}
      frameloop={still ? 'demand' : active ? 'always' : 'never'} onCreated={() => requestAnimationFrame(onReady)} aria-hidden="true">
      <ambientLight intensity={0.3} />
      <directionalLight position={[-5, 10, 6.5]} intensity={2} castShadow shadow-mapSize={[1024, 1024]} shadow-radius={5} shadow-bias={-0.0005} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 1, 26]} />
      </directionalLight>
      <directionalLight position={[6, 5, -6]} intensity={dark ? 2.2 : 0.7} color="#cfd1ff" />
      <Environment resolution={128} frames={1}>
        <color attach="background" args={[dark ? '#5d6068' : '#9a9b9f']} />
        <Lightformer intensity={3} position={[0, 7, 1]} rotation={[Math.PI / 2, 0, 0]} scale={[11, 7, 1]} />
        <Lightformer intensity={2} position={[-8, 3, 3]} rotation={[0, Math.PI / 2, 0]} scale={[7, 4, 1]} />
      </Environment>
      <Turntable still={still} yaw={yaw} eye={eye} look={look} aspect={1.02}>
        <Plinth r={base} dark={dark} />
        <Scene value={value} still={still} />
      </Turntable>
      <Redraw value={value} />
    </Canvas>
  );
}
