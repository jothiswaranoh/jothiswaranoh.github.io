import { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig, useScroll, useTransform } from 'framer-motion';
import { about, awards, contact, experience, hero, nav, person, photos, security, services, skills, work, type Project } from './content';
import Intro from './components/Intro';
import { Computer, ProjectStage } from './components/Stage';
import Demo from './components/Demos';
import { ease, Reveal, Section } from './components/ui';

const Btn = ({ href, children, solid, download }: { href: string; children: string; solid?: boolean; download?: boolean }) => (
  <a href={href} download={download} className={`inline-flex min-h-13 items-center rounded-full border border-paper px-5 font-medium transition-colors sm:px-7 ${solid ? 'bg-paper text-ink hover:border-accent hover:bg-accent hover:text-paper' : 'text-paper hover:bg-paper hover:text-ink'}`}>{children}</a>
);

function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true); // dark while the opening is behind the header
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setDark(e.isIntersecting), { rootMargin: '-64px 0px 0px 0px' });
    seen.observe(document.getElementById('top')!);
    return () => seen.disconnect();
  }, []);
  const link = 'inline-flex min-h-11 items-center underline-offset-6 hover:underline';
  return (
    <header className={`sticky top-0 z-20 border-b transition-colors duration-300 ${dark ? 'dark-band border-white/15 bg-night text-paper' : 'border-line bg-paper'}`} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="shell flex min-h-16 items-center justify-between gap-6">
        <a href="#top" className="font-head text-xl font-semibold tracking-tight">{person.name}</a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] md:flex">
          {nav.map((n) => <a key={n.id} href={`#${n.id}`} className={link}>{n.label}</a>)}
          <a href="#contact" className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 font-medium text-white transition-opacity hover:opacity-85">Contact</a>
        </nav>
        <button type="button" className="min-h-11 px-2 font-medium md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="shell absolute inset-x-0 top-full border-b border-line bg-paper pb-5 text-ink md:hidden">
          {[...nav, { label: 'Contact', id: 'contact' }].map((n) => <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="flex min-h-14 items-center border-t border-line font-head text-2xl font-semibold tracking-tight">{n.label}</a>)}
        </nav>
      )}
      <motion.div className="absolute inset-x-0 -bottom-px h-px origin-left bg-current" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  return (
    <section id="top" ref={ref} className="dark-band relative overflow-clip bg-night text-paper lg:h-[calc(100svh-4rem)] lg:min-h-160">
      <motion.div style={{ y: drift }} className="absolute inset-x-0 top-0 h-[118vw] max-h-[44rem] lg:right-[9%] lg:left-auto lg:aspect-2/3 lg:h-[112%] lg:max-h-none">
        <motion.img src={hero.portrait.src} alt={hero.portrait.alt} initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.6, ease, delay: 0.2 }} className="h-full w-full object-cover object-[50%_18%] mix-blend-lighten lg:object-center" />
      </motion.div>
      <div className="absolute inset-x-0 top-[52vw] h-[68vw] bg-linear-to-t from-night via-night/80 to-transparent lg:hidden" aria-hidden="true" />

      <div className="shell relative flex h-full flex-col pt-[86vw] lg:justify-center lg:pt-0">
        <div className="relative z-10 lg:max-w-[56%]">
          <h1 className="text-[clamp(3.1rem,8.2vw,8.6rem)] leading-[0.9]" aria-label={hero.headline}>
            {hero.headline.split(' ').map((w, i) => (
              <span key={i} aria-hidden="true" className="-mb-[0.16em] inline-block overflow-hidden pr-[0.2em] pb-[0.16em]">
                <motion.span className="inline-block" initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: 0.35 + 0.07 * i }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.8 }}>
            <p className="mt-7 max-w-[32ch] text-lg text-paper/80 md:text-xl">{hero.subline}</p>
            <div className="mt-8 flex flex-wrap gap-3"><Btn href="#work" solid>{hero.primary}</Btn><Btn href={person.resume} download>{hero.secondary}</Btn></div>
          </motion.div>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease, delay: 0.6 }} className="relative mt-4 h-[92vw] max-h-120 lg:absolute lg:right-[2%] lg:bottom-0 lg:mt-0 lg:h-[53%] lg:max-h-none lg:w-[50%]"><Computer /></motion.div>
    </section>
  );
}

/** A wide photo that drifts inside its frame as the page scrolls. */
function PhotoBand({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '0%']);
  return <div ref={ref} className="aspect-4/3 overflow-hidden rounded-sm md:aspect-2/1"><motion.img src={src} alt={alt} loading="lazy" style={{ y }} className="h-[108%] w-full object-cover object-top" /></div>;
}

/** Photos that slide sideways as the page scrolls. */
function PhotoStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-52%']);
  return (
    <div ref={ref} className="dark-band overflow-clip bg-night pt-6 pb-20 text-paper md:pb-28">
      <motion.ul style={{ x }} className="flex w-max gap-4 pl-5 md:gap-6">
        {photos.map((p) => (
          <li key={p.src}><figure><img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" className="h-[62vw] max-h-[30rem] w-auto max-w-none rounded-sm md:h-[34vw]" /><figcaption className="mt-3 text-[15px] text-paper/70">{p.caption}</figcaption></figure></li>
        ))}
      </motion.ul>
    </div>
  );
}

function ProjectRow({ project: p, index }: { project: Project; index: number }) {
  const [value, set] = useState(0), dark = index % 2 === 0;
  return (
    <article className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-line py-10 md:py-16 lg:grid-cols-12">
      <Reveal className={`lg:col-span-7 ${dark ? '' : 'lg:order-2'}`}>
        <div className={`relative h-[96vw] max-h-140 overflow-hidden rounded-xl lg:h-full lg:max-h-none lg:min-h-160 ${dark ? 'backdrop-night' : 'backdrop-stone'}`}><ProjectStage project={p} value={value} dark={dark} /></div>
      </Reveal>
      <Reveal delay={0.08} className="flex flex-col lg:col-span-5 lg:py-4">
        <h3 className="text-[clamp(2rem,3.5vw,3.4rem)]">{p.name}</h3>
        <p className="label mt-5 text-muted">{p.role}<br />{p.period}</p>
        <p className="mt-6 mb-7 max-w-[48ch] text-lg">{p.text}</p>
        <div className="lg:mb-10"><Tags list={p.tags} /></div>
        <div role="group" aria-label={`Try it: ${p.name}`} className="mt-10 flex flex-col gap-6 border-t border-ink pt-6 lg:mt-auto"><Demo kind={p.demo} value={value} set={set} /></div>
      </Reveal>
    </article>
  );
}

const Tags = ({ list }: { list: string[] }) => <ul className="flex flex-wrap gap-2">{list.map((t) => <li key={t} className="label rounded-full border border-line bg-surface px-3 py-1.5">{t}</li>)}</ul>;

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="fixed top-2 left-2 z-30 -translate-y-24 rounded bg-ink px-4 py-3 text-paper focus:translate-y-0">Skip to content</a>
      <Intro />
      <Header />
      <main id="main">
        <Hero />
        <PhotoStrip />

        <Section id="about" n="01" title={about.title}>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-12">
            <Reveal className="md:col-span-6">
              <p className="font-head text-[clamp(1.7rem,3.1vw,3.1rem)] leading-[1.1] font-medium tracking-[-0.03em] text-balance">{about.statement}</p>
              <p className="mt-8 max-w-[56ch] text-lg text-muted">{about.body}</p>
            </Reveal>
            <Reveal className="md:col-span-5 md:col-start-8" delay={0.1}><img src={about.portrait.src} alt={about.portrait.alt} width={965} height={1261} loading="lazy" className="w-full rounded-sm" /></Reveal>
          </div>
          <dl className="mt-16 grid border-t border-line md:mt-24 md:grid-cols-3">
            {about.stats.map((s, i) => (
              <Reveal key={s.value} delay={i * 0.08} className="flex flex-col-reverse justify-end border-b border-line py-7 md:border-b-0 md:border-l md:pl-6 md:first:border-l-0 md:first:pl-0">
                <dt className="mt-3 text-muted">{s.text}</dt><dd className="font-head text-[clamp(1.9rem,3.2vw,3.2rem)] leading-none font-semibold tracking-[-0.04em]">{s.value}</dd>
              </Reveal>
            ))}
          </dl>
        </Section>

        <Section id="services" n="02" title={services.title}>
          <div className="grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {services.items.map((s) => (
              <article key={s.name} className="group flex flex-col bg-paper py-8 transition-colors duration-300 hover:bg-surface sm:min-h-88 sm:px-6">
                <h3 className="text-[1.9rem] leading-[1.05]">{s.name}</h3>
                <p className="mt-5 text-muted">{s.text}</p>
                <p className="label mt-auto pt-8">{s.tools}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="work" n="03" title={work.title} aside={work.note}>
          {work.projects.map((p, i) => <ProjectRow key={p.name} project={p} index={i} />)}
        </Section>

        <Section id="experience" n="04" title={experience.title} aside={`${experience.company}, ${experience.place}`}>
          <ol>
            {experience.roles.map((r) => (
              <li key={r.title}><Reveal className="grid gap-x-6 gap-y-2 border-t border-line py-8 md:grid-cols-12 md:items-baseline">
                <p className="label text-muted md:col-span-2">{r.period}</p>
                <h3 className="text-[clamp(1.6rem,2.6vw,2.5rem)] md:col-span-5">{r.title}</h3>
                <p className="text-muted md:col-span-5">{r.text}</p>
              </Reveal></li>
            ))}
          </ol>
        </Section>

        <Section id="security" n="05" title={security.title} dark photo={security.photo} position="50% 45%">
          <div className="grid gap-x-6 gap-y-14 lg:grid-cols-12">
            <p className="max-w-[18ch] font-head text-[clamp(1.6rem,2.6vw,2.6rem)] leading-[1.12] font-medium tracking-[-0.03em] lg:col-span-4">{security.statement}</p>
            <div className="lg:col-span-7 lg:col-start-6">
              {security.items.map((s) => (
                <Reveal key={s.name}><article className="border-t border-white/20 py-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"><h3 className="text-[clamp(1.6rem,2.6vw,2.5rem)]">{s.name}</h3><p className="label text-accent-night">{s.when}</p></div>
                  <p className="mt-4 max-w-[52ch] text-paper/75">{s.text}</p>
                </article></Reveal>
              ))}
            </div>
          </div>
        </Section>

        <Section id="skills" n="06" title={skills.title}>
          <dl>
            {skills.groups.map((g) => (
              <div key={g.name} className="grid gap-x-6 gap-y-4 border-t border-line py-7 md:grid-cols-12">
                <dt className="font-head text-2xl font-semibold tracking-tight md:col-span-4">{g.name}</dt><dd className="md:col-span-8"><Tags list={g.tags} /></dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="awards" n="07" title={awards.title} dark>
          <PhotoBand src={awards.photo.src} alt={awards.photo.alt} />
          <ul className="mt-10">
            {awards.items.map((a) => (
              <li key={a.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 border-t border-white/25 py-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_4rem]">
                <h3 className="text-[clamp(1.5rem,2.6vw,2.4rem)] leading-tight">{a.name}</h3><p className="order-last text-paper/80 md:order-none">{a.by}</p><p className="label text-right">{a.when}</p>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer>
        <Section id="contact" n="08" title={contact.headline} dark photo={contact.photo} position="50% 60%">
          <div className="grid gap-x-6 md:grid-cols-12">
            <ul className="md:col-span-10 md:col-start-3">
              {[{ label: 'Email', text: person.email, href: `mailto:${person.email}` }, ...person.links].map((l) => (
                <li key={l.label}><a href={l.href} className="group grid min-h-20 items-center gap-x-6 border-t border-white/25 py-4 transition-colors hover:text-accent-night sm:grid-cols-[8rem_minmax(0,1fr)]">
                  <span className="label text-paper/75">{l.label}</span><span className="font-head text-[clamp(1.2rem,2.7vw,2.4rem)] leading-tight font-medium tracking-tight break-words">{l.text}</span>
                </a></li>
              ))}
            </ul>
          </div>
          <p className="mt-16 flex flex-wrap justify-between gap-4 text-[15px] text-paper/80"><span>{person.name}, {person.place}</span><a href="#top" className="inline-flex min-h-11 items-center underline underline-offset-4">Back to top</a></p>
        </Section>
      </footer>
    </MotionConfig>
  );
}
