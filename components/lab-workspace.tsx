'use client';
import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowUpRight, FlaskConical, RotateCcw } from 'lucide-react';
import { experiments, type Experiment } from '../lib/experiments';
const LabExplorer = dynamic(() => import('./lab').then((module) => module.LabExplorer), {
  loading: () => <p>Loading experiment…</p>,
});
const ExtraExperiment = dynamic(
  () => import('./lab-experiments').then((module) => module.ExtraExperiment),
  { loading: () => <p>Loading experiment…</p> },
);
const original = {
  'hallucination-detection': 'Hallucination detection',
  'rag-pipeline': 'RAG pipeline',
  'neural-network': 'Neural network',
  'model-evaluation': 'Model evaluation',
  'confusion-matrix': 'Model evaluation',
  'computer-vision': 'Computer vision',
} as const;
type Original = keyof typeof original;
type Extra = Exclude<Experiment, Original>;
export function LabWorkspace({
  initial = 'hallucination-detection',
  standalone = false,
}: {
  initial?: Experiment;
  standalone?: boolean;
}) {
  const [active, setActive] = useState<Experiment>(initial);
  const [reset, setReset] = useState(0);
  const selected = experiments.find((experiment) => experiment[1] === active)!;
  return (
    <div className="lab-workspace">
      {!standalone && (
        <div className="experiment-grid" aria-label="Lab experiments">
          {experiments.map(([name, id, , copy]) => (
            <button
              key={id}
              className="panel experiment-card"
              aria-pressed={active === id}
              onClick={() => {
                setActive(id);
                setReset(0);
              }}
            >
              <FlaskConical size={17} />
              <strong>{name}</strong>
              <span>{copy}</span>
            </button>
          ))}
        </div>
      )}
      <div className="experiment-tools">
        <p className="eyebrow">{selected[0]}</p>
        <div className="actions">
          <button type="button" className="chip" onClick={() => setReset((value) => value + 1)}>
            <RotateCcw size={14} /> Reset experiment
          </button>
          <Link className="back-link" href={`/projects/${selected[2]}`}>
            Related project <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      {active === 'confusion-matrix' && (
        <p className="lab-note">
          Rows are actual classes and columns are predictions. Off-diagonal cells count false negatives
          and false positives.
        </p>
      )}
      {Object.hasOwn(original, active) ? (
        <LabExplorer key={`${active}-${reset}`} initial={original[active as Original]} standalone />
      ) : (
        <ExtraExperiment key={`${active}-${reset}`} id={active as Extra} />
      )}
    </div>
  );
}
