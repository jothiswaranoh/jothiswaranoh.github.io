import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

export const ease = [0.2, 0.7, 0.2, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.7, ease, delay }}>
      {children}
    </motion.div>
  );
}

/** A darkened photo that fills a section and drifts slowly as the page scrolls. */
function Backdrop({ src, position }: { src: string; position: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0">
      <motion.img src={src} alt="" loading="lazy" style={{ y, objectPosition: position }} className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover grayscale" />
      <div className="absolute inset-0 bg-night/68" /><div className="absolute inset-0 bg-linear-to-t from-night via-transparent to-night/60" />
    </div>
  );
}

/** A numbered section on the 12-column grid. */
export function Section({ id, n, title, dark, photo, position = '50% 30%', aside, children }: { id: string; n: string; title: string; dark?: boolean; photo?: string; position?: string; aside?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative ${dark ? 'dark-band overflow-clip bg-night text-paper' : ''}`}>
      {photo && <Backdrop src={photo} position={position} />}
      <div className="shell relative py-20 md:py-32">
        <motion.div className={`h-px origin-left ${dark ? 'bg-white/20' : 'bg-ink'}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }} />
        <div className="mb-12 grid gap-x-6 gap-y-4 pt-5 md:mb-20 md:grid-cols-12">
          <p className={`label md:col-span-2 ${dark ? 'text-accent-night' : 'text-accent'}`}>{n}</p>
          <Reveal className="md:col-span-7"><h2 id={`${id}-title`} className="display">{title}</h2></Reveal>
          {aside && <p className={`max-w-[34ch] self-end text-[15px] md:col-span-3 ${dark ? 'text-paper/70' : 'text-muted'}`}>{aside}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
