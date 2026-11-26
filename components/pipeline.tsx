'use client';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
export function Pipeline({ steps }: { steps: readonly (readonly [string, string])[] }) {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  return (
    <div className="pipeline panel">
      <ol aria-label="Architecture steps">
        {steps.map(([name], i) => (
          <li key={name}>
            <button className="chip" aria-pressed={step === i} onClick={() => setStep(i)}>
              <span>{String(i + 1).padStart(2, '0')}</span> {name}
            </button>
          </li>
        ))}
      </ol>
      <motion.div
        className="pipeline-description"
        key={step}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        aria-live="polite"
      >
        <h3>{steps[step][0]}</h3>
        <p>{steps[step][1]}</p>
      </motion.div>
    </div>
  );
}
