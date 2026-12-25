import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { demos, type Project } from '../content';
import { ease } from './ui';

// Each demo shares one number with its 3D scene: which answer is picked, the rep count or the step.
type P = { value: number; set: (n: number) => void };

const chip = (on: boolean) => `min-h-11 rounded-full border px-4 text-left text-[15px] transition-colors ${on ? 'border-ink bg-ink text-paper' : 'border-line bg-surface hover:border-ink'}`;

const Asks = ({ list, value, set }: P & { list: { ask: string }[] }) => (
  <div className="flex flex-wrap gap-2">{list.map((d, i) => <button key={d.ask} type="button" aria-pressed={i === value} className={chip(i === value)} onClick={() => set(i)}>{d.ask}</button>)}</div>
);
const Swap = ({ id, children }: { id: number | string; children: React.ReactNode }) => (
  <AnimatePresence mode="wait" initial={false}>
    <motion.div key={id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25, ease }}>{children}</motion.div>
  </AnimatePresence>
);
const Answer = ({ children }: { children: React.ReactNode }) => <p className="font-head text-2xl leading-tight font-semibold tracking-tight">{children}</p>;

const GuardDemo = ({ value, set }: P) => (
  <><Asks list={demos.guard} value={value} set={set} /><div className="min-h-15" aria-live="polite"><Swap id={value}><Answer>{demos.guard[value].result}</Answer></Swap></div></>
);

const SqlDemo = ({ value, set }: P) => (
  <>
    <Asks list={demos.sql} value={value} set={set} />
    <div aria-live="polite"><Swap id={value}>
      <pre className="mb-4 min-h-28 overflow-x-auto rounded-lg bg-night p-4 font-mono text-[13px] leading-6 text-paper">{demos.sql[value].sql}</pre>
      <Answer>{demos.sql[value].result}</Answer>
    </Swap></div>
  </>
);

const DocsDemo = ({ value, set }: P) => (
  <><Asks list={demos.docs} value={value} set={set} /><div className="min-h-15" aria-live="polite"><Swap id={value}><Answer>{demos.docs[value].line}</Answer></Swap></div></>
);

const RepsDemo = ({ value, set }: P) => (
  <div className="flex flex-wrap items-center justify-between gap-4">
    <button type="button" className={`${chip(true)} px-6`} onClick={() => set(value + 1)}>Lift the weight</button>
    <p aria-live="polite"><span className="mr-2 font-head text-5xl leading-none font-semibold tracking-tighter tabular-nums">{value}</span>{value === 1 ? 'repetition' : 'repetitions'}</p>
  </div>
);

function PipelineDemo({ value, set }: P) {
  const still = useReducedMotion(), end = demos.pipeline.length, busy = value > 0 && value <= end;
  useEffect(() => { if (!busy) return; const t = setTimeout(() => set(value + 1), still ? 400 : 1300); return () => clearTimeout(t); }, [value, busy, still, set]);
  return (
    <>
      <ol className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {demos.pipeline.map((name, i) => <li key={name} aria-current={value === i + 1 ? 'step' : undefined} className={`border-t-2 pt-2 transition-colors duration-300 ${value === i + 1 ? 'border-accent font-medium' : value > i ? 'border-ink' : 'border-line text-muted'}`}>{name}</li>)}
      </ol>
      <div className="flex flex-wrap items-center gap-5">
        <button type="button" className={`${chip(true)} px-6`} disabled={busy} onClick={() => set(1)}>{busy ? 'Running' : value ? 'Run again' : 'Start a run'}</button>
        <p aria-live="polite" className="font-medium">{value > end && 'Run complete.'}</p>
      </div>
    </>
  );
}

const ReportDemo = ({ value, set }: P) => (
  <>
    <Asks list={demos.report} value={value} set={set} />
    <div aria-live="polite"><Swap id={value}><p className="font-head text-5xl font-semibold tracking-tighter sm:text-6xl">{demos.report[value].result}</p></Swap><p className="mt-2 text-[15px] text-muted">to produce the auditors’ report</p></div>
  </>
);

const all = { guard: GuardDemo, sql: SqlDemo, docs: DocsDemo, reps: RepsDemo, pipeline: PipelineDemo, report: ReportDemo };
export default function Demo({ kind, ...p }: P & { kind: Project['demo'] }) { const D = all[kind]; return <D {...p} />; }
