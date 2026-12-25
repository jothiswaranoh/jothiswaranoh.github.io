import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import type { Project } from '../content';

const Workstation = lazy(() => import('../three/Workstation'));
const ProjectScene = lazy(() => import('../three/ProjectScene'));

let webgl: boolean | undefined;
function hasWebGL() {
  if (webgl === undefined) try {
    const gl = document.createElement('canvas').getContext('webgl2');
    webgl = !!gl; gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch { webgl = false; }
  return webgl;
}

class Guard extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

type SceneProps = { still: boolean; active: boolean; onReady: () => void };

/**
 * Shows a still picture, then the 3D scene over it. A scene is only loaded when it is close to
 * the screen and is removed once it is far away. Without WebGL the picture stays.
 */
function Stage({ picture, label, children }: { picture: string; label: string; children: (p: SceneProps) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  const [near, setNear] = useState(false), [active, setActive] = useState(false), [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hasWebGL()) return;
    const close = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (!e.isIntersecting) setReady(false); }, { rootMargin: '60% 0px' });
    const seen = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    const timer = setTimeout(() => { close.observe(box.current!); seen.observe(box.current!); }, 150); // after the first paint
    return () => { clearTimeout(timer); close.disconnect(); seen.disconnect(); };
  }, []);

  return (
    <div ref={box} className="relative h-full w-full" role="img" aria-label={label}>
      <img src={picture} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${ready ? 'opacity-0' : ''}`} />
      {near && (
        <Guard onFail={() => setReady(false)}>
          <Suspense fallback={null}>
            <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? '' : 'opacity-0'}`}>{children({ still, active, onReady: () => setReady(true) })}</div>
          </Suspense>
        </Guard>
      )}
    </div>
  );
}

export const Computer = () => (
  <Stage picture="./images/workstation.webp" label="A desktop computer. Its screen shows a short Python program that serves an AI agent.">
    {(p) => <Workstation {...p} />}
  </Stage>
);

export const ProjectStage = ({ project, value, dark }: { project: Project; value: number; dark: boolean }) => (
  <Stage picture={`./images/scene-${project.demo}.webp`} label={project.scene}>
    {(p) => <ProjectScene {...p} kind={project.demo} value={value} dark={dark} />}
  </Stage>
);
