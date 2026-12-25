import { useEffect, useRef, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Group, MathUtils } from 'three';

type Props = {
  still: boolean; children: ReactNode;
  yaw: number; // resting angle
  eye: [height: number, distance: number]; look: number; // camera height, distance, and the height it looks at
  aspect: number; // the width-to-height ratio the scene was framed for; narrower canvases step back
  float?: number; zoom?: number; // zoom: how much closer the camera gets while the page scrolls one screen
};

/** Turns its children toward the cursor, lets people drag them round, and frames the camera. */
export function Turntable({ still, children, yaw, eye, look, aspect, float = 0, zoom = 0 }: Props) {
  const group = useRef<Group>(null);
  const { gl, camera, invalidate, size } = useThree();
  const drag = useRef({ on: false, x: 0, y: 0, ry: 0, rx: 0 });
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = gl.domElement, d = drag.current;
    el.style.touchAction = 'pan-y'; // vertical swipes still scroll the page
    el.style.cursor = 'grab';
    const down = (e: PointerEvent) => { d.on = true; d.x = e.clientX; d.y = e.clientY; el.style.cursor = 'grabbing'; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') mouse.current = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 };
      if (!d.on) return;
      d.ry += (e.clientX - d.x) * 0.008; d.rx = MathUtils.clamp(d.rx + (e.clientY - d.y) * 0.004, -0.2, 0.45);
      d.x = e.clientX; d.y = e.clientY; invalidate();
    };
    const up = () => { d.on = false; el.style.cursor = 'grab'; };
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move);
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    return () => { el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  }, [gl, invalidate]);

  useFrame(({ clock }, dt) => {
    const g = group.current; if (!g) return;
    const d = drag.current, m = mouse.current, k = still ? 1 : 1 - Math.exp(-dt * 6);
    if (!d.on && !still) { // eases back to the front after a drag
      d.ry = MathUtils.damp(d.ry % (Math.PI * 2), 0, 0.7, dt); d.rx = MathUtils.damp(d.rx, 0, 0.7, dt);
    }
    g.rotation.y = MathUtils.lerp(g.rotation.y, yaw + d.ry + (still ? 0 : m.x * 0.34), k);
    g.rotation.x = MathUtils.lerp(g.rotation.x, d.rx + (still ? 0 : m.y * 0.12), k);
    g.position.y = still ? 0 : Math.sin(clock.elapsedTime * 0.9) * float;
    const near = still ? 0 : MathUtils.clamp(scrollY / innerHeight, 0, 1) * zoom;
    const fit = Math.max(1, aspect / (size.width / size.height));
    camera.position.set(0, eye[0] - near * 0.3, (eye[1] - near) * fit);
    camera.lookAt(0, look + near * 0.2, 0);
  });
  return <group ref={group} rotation={[0, yaw, 0]}>{children}</group>;
}
