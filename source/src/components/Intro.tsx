import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { hero, photos } from '../content';

const frames = [...photos.slice(0, 4).map((p) => p.src), hero.portrait.src];

/** A short opening: photos flash by in a frame, then the frame opens onto the page. Any key, click or scroll skips it. */
export default function Intro() {
  const still = useReducedMotion();
  const [open, setOpen] = useState(!still && !location.hash), [at, setAt] = useState(-1);

  useEffect(() => {
    if (!open) return;
    let live = true, timer = 0;
    const end = () => setOpen(false);
    const step = (i: number) => { if (!live) return; if (i === frames.length) return end(); setAt(i); timer = window.setTimeout(step, i === frames.length - 1 ? 420 : 230, i + 1); };
    const loaded = Promise.all(frames.map((src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); }));
    Promise.race([loaded, new Promise((r) => setTimeout(r, 1500))]).then(() => step(0));
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    events.forEach((e) => addEventListener(e, end, { passive: true }));
    return () => { live = false; clearTimeout(timer); events.forEach((e) => removeEventListener(e, end)); };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div aria-hidden="true" className="fixed inset-0 z-40 grid place-items-center overflow-hidden bg-night" exit={{ clipPath: 'inset(0 0 100% 0)' }} initial={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}>
          <div className="relative aspect-4/5 h-[58vh] max-w-[76vw] overflow-hidden">
            {frames.map((src, i) => <motion.img key={src} src={src} alt="" className="absolute inset-0 h-full w-full object-cover" initial={false} animate={{ clipPath: i <= at ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)', scale: i <= at ? 1 : 1.25 }} transition={{ duration: 0.42, ease: [0.2, 0.7, 0.2, 1] }} />)}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
