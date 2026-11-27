'use client';
import { useEffect, useMemo, useState } from 'react';
import { sortFrames } from '../lib/algorithm';
import type { Experiment } from '../lib/experiments';

function Similarity() {
  const [angle, setAngle] = useState(35);
  const [heading, setHeading] = useState(12);
  const rad = (value: number) => (value * Math.PI) / 180;
  const similarity = Math.cos(rad(angle - heading));
  const point = (value: number) => [110 + 73 * Math.cos(rad(value)), 105 - 73 * Math.sin(rad(value))];
  const first = point(heading);
  const second = point(angle);
  return (
    <>
      <h2>Embedding similarity explorer</h2>
      <p>
        Move two illustrative unit vectors. Cosine similarity is their dot product and measures how
        closely their directions align.
      </p>
      <div className="lab-split">
        <svg
          viewBox="0 0 220 210"
          className="vector-diagram"
          role="img"
          aria-label={`Two unit vectors at ${heading} and ${angle} degrees`}
        >
          <circle cx="110" cy="105" r="73" fill="none" stroke="var(--line)" />
          <path d="M18 105H202M110 14V196" fill="none" stroke="var(--line)" />
          <line x1="110" y1="105" x2={first[0]} y2={first[1]} stroke="var(--cyan)" strokeWidth="4" />
          <line x1="110" y1="105" x2={second[0]} y2={second[1]} stroke="var(--violet)" strokeWidth="4" />
          <circle cx={first[0]} cy={first[1]} r="5" fill="var(--cyan)" />
          <circle cx={second[0]} cy={second[1]} r="5" fill="var(--violet)" />
        </svg>
        <div>
          <label className="lab-label">
            Reference vector angle {heading}°
            <input
              type="range"
              min={0}
              max={360}
              value={heading}
              onChange={(e) => setHeading(Number(e.target.value))}
            />
          </label>
          <label className="lab-label">
            Candidate vector angle {angle}°
            <input
              type="range"
              min={0}
              max={360}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
            />
          </label>
          <p className="verdict" aria-live="polite">
            Cosine similarity {similarity.toFixed(3)}
          </p>
        </div>
      </div>
      <p>
        This toy projection uses two dimensions. Production embedding models typically return
        higher-dimensional vectors.
      </p>
    </>
  );
}
const gestureExamples = [
  { name: 'Open palm', action: 'Show navigation', fingers: [1, 1, 1, 1, 1] },
  { name: 'Point', action: 'Move selection', fingers: [0, 1, 0, 0, 0] },
  { name: 'Peace sign', action: 'Show next card', fingers: [0, 1, 1, 0, 0] },
  { name: 'Fist', action: 'Pause interaction', fingers: [0, 0, 0, 0, 0] },
  { name: 'Three fingers', action: 'Switch workspace', fingers: [0, 1, 1, 1, 0] },
];
function Gesture() {
  const [gesture, setGesture] = useState(0);
  const item = gestureExamples[gesture];
  const bases = [
    [78, 139],
    [93, 102],
    [116, 96],
    [139, 103],
    [158, 120],
  ];
  const ends = [
    [42, 103],
    [78, 35],
    [116, 19],
    [150, 33],
    [183, 65],
  ];
  const wrist = [110, 183];
  const fingers = bases.map(([x, y], index) => {
    const [a, b] = item.fingers[index] ? ends[index] : [x + 12, y + 19];
    return [
      [x, y],
      [x + (a - x) * 0.33, y + (b - y) * 0.33],
      [x + (a - x) * 0.68, y + (b - y) * 0.68],
      [a, b],
    ];
  });
  return (
    <>
      <h2>Gesture recognition demo</h2>
      <p>
        Choose a simulated pose and examine the landmarks feeding an illustrative interaction mapping.
        This experiment uses no camera.
      </p>
      <div className="filter-row">
        {gestureExamples.map(({ name }, index) => (
          <button
            className="chip"
            key={name}
            aria-pressed={gesture === index}
            onClick={() => setGesture(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="lab-split">
        <svg
          className="vector-diagram"
          role="img"
          aria-label={`Simulated landmarks for ${item.name}`}
          viewBox="0 0 225 220"
        >
          <path
            d={`M${wrist.join(' ')} ${bases.map((point) => `L${point.join(' ')}`).join(' ')} Z`}
            fill="none"
            stroke="var(--violet)"
            strokeWidth="2"
          />
          {fingers.map((finger, i) => (
            <g key={i}>
              <polyline
                points={finger.map((point) => point.join(',')).join(' ')}
                fill="none"
                stroke="var(--violet)"
                strokeWidth="2"
              />
              {finger.map(([x, y], index) => (
                <circle key={index} cx={x} cy={y} r="4" fill="var(--violet)" />
              ))}
            </g>
          ))}
          <circle cx={wrist[0]} cy={wrist[1]} r="5" fill="var(--cyan)" />
        </svg>
        <div className="evidence gesture-feedback" aria-live="polite">
          <h3>{item.name}</h3>
          <p>Example interface action</p>
          <strong>{item.action}</strong>
          <p>Mappings in the original project are pending verification.</p>
        </div>
      </div>
    </>
  );
}

const narration =
  'Good analytics starts with a question. A dashboard makes the answer easier to explore when its metrics are defined clearly, its filters are visible, and readers can trace a value back to the source.';
function Speech() {
  const [supported, setSupported] = useState(false);
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [problem, setProblem] = useState('');
  useEffect(() => {
    const frame = requestAnimationFrame(() => setSupported('speechSynthesis' in window));
    return () => {
      cancelAnimationFrame(frame);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);
  function play() {
    if (state === 'paused') {
      window.speechSynthesis.resume();
      setState('playing');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(narration);
    utterance.rate = speed;
    const localVoice = window.speechSynthesis
      .getVoices()
      .find((voice) => voice.localService && voice.lang.startsWith('en'));
    if (localVoice) utterance.voice = localVoice;
    utterance.onboundary = (event) => setProgress(event.charIndex / narration.length);
    utterance.onend = () => {
      setProgress(1);
      setState('idle');
    };
    utterance.onerror = (event) => {
      setState('idle');
      if (event.error !== 'canceled' && event.error !== 'interrupted')
        setProblem('Your browser could not play this sample.');
    };
    setProblem('');
    setProgress(0);
    setState('playing');
    window.speechSynthesis.speak(utterance);
  }
  return (
    <>
      <h2>Text-to-speech demo</h2>
      <p>
        Browser speech synthesis reads this fixed public sample. Device voices and playback progress vary
        by browser.
      </p>
      <blockquote>{narration}</blockquote>
      <label className="lab-label">
        Playback speed {speed.toFixed(1)}×
        <input
          type="range"
          min=".7"
          max="1.6"
          step=".1"
          value={speed}
          disabled={state !== 'idle'}
          onChange={(e) => setSpeed(Number(e.target.value))}
        />
      </label>
      <div className="actions">
        {state === 'playing' ? (
          <button
            className="button primary"
            onClick={() => {
              window.speechSynthesis.pause();
              setState('paused');
            }}
          >
            Pause narration
          </button>
        ) : (
          <button className="button primary" disabled={!supported} onClick={play}>
            {state === 'paused' ? 'Resume narration' : 'Play sample'}
          </button>
        )}
        <button
          className="button secondary"
          disabled={state === 'idle'}
          onClick={() => {
            window.speechSynthesis.cancel();
            setState('idle');
            setProgress(0);
          }}
        >
          Stop
        </button>
      </div>
      <div className="speech-progress">
        <progress aria-label="Narration progress" max={1} value={progress} />
        <span>{Math.round(progress * 100)}%</span>
      </div>
      {!supported && <p>Speech synthesis is unavailable in this browser.</p>}
      {problem && <p role="alert">{problem}</p>}
    </>
  );
}

const initialNumbers = [47, 18, 84, 33, 61, 23, 72, 12];
function Algorithms() {
  const [kind, setKind] = useState<'bubble' | 'insertion'>('insertion');
  const [numbers, setNumbers] = useState(initialNumbers);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(false);
  const frames = useMemo(() => sortFrames(numbers, kind), [numbers, kind]);
  const frame = frames[step];
  const end = frames.length - 1;
  useEffect(() => {
    if (!run || step >= end) return;
    const timer = setTimeout(() => {
      setStep((i) => i + 1);
      if (step + 1 >= end) setRun(false);
    }, 330);
    return () => clearTimeout(timer);
  }, [run, step, end]);
  return (
    <>
      <h2>Algorithm visualizer</h2>
      <p>
        Inspect each comparison and swap. Insertion sort grows a sorted prefix. Bubble sort moves the
        largest unsorted value into position after each pass.
      </p>
      <label className="lab-label">
        Sorting algorithm
        <select
          value={kind}
          onChange={(e) => {
            setKind(e.target.value as 'bubble' | 'insertion');
            setStep(0);
            setRun(false);
          }}
        >
          <option value="insertion">Insertion sort</option>
          <option value="bubble">Bubble sort</option>
        </select>
      </label>
      <ol className="sorting-bars" aria-label="Current array">
        {frame.values.map((value, index) => (
          <li key={index} data-active={frame.active.includes(index)}>
            <div style={{ height: `${value}%` }} />
            <span>{value}</span>
          </li>
        ))}
      </ol>
      <p className="verdict" aria-live="polite">
        Step {step} of {end} · {frame.description}
      </p>
      <div className="actions">
        <button
          className="chip"
          disabled={step === 0}
          onClick={() => {
            setRun(false);
            setStep(step - 1);
          }}
        >
          Previous step
        </button>
        <button
          className="chip"
          disabled={step >= end}
          onClick={() => {
            setRun(false);
            setStep(step + 1);
          }}
        >
          Next step
        </button>
        <button
          className="chip"
          onClick={() => {
            if (step >= end) setStep(0);
            setRun(!run);
          }}
        >
          {run ? 'Pause' : 'Play steps'}
        </button>
        <button
          className="chip"
          onClick={() => {
            setNumbers(Array.from({ length: 8 }, () => 12 + Math.floor(Math.random() * 78)));
            setStep(0);
            setRun(false);
          }}
        >
          New sample
        </button>
      </div>
    </>
  );
}

const protections = [
  [
    'Input validation',
    'Reject malformed records before processing and return a clear validation error.',
  ],
  [
    'Account scoping',
    'Resolve the authenticated account server-side and include its ID in every record query.',
  ],
  ['Secret storage', 'Read provider credentials only from server-side environment variables.'],
  [
    'Rate limiting',
    'Limit request bursts and apply a shared quota where multiple instances serve the same endpoint.',
  ],
] as const;
function ThreatModel() {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <h2>Defensive design explorer</h2>
      <p>
        Consider defensive controls for a sample expense application. This is an academic design
        exercise.
      </p>
      <div className="filter-row">
        {protections.map(([name], index) => (
          <button
            key={name}
            className="chip"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="evidence" aria-live="polite">
        <h3>{protections[selected][0]}</h3>
        <p>{protections[selected][1]}</p>
      </div>
    </>
  );
}
const tools = {
  'embedding-similarity': Similarity,
  'gesture-recognition': Gesture,
  'text-to-speech': Speech,
  algorithms: Algorithms,
  'threat-model': ThreatModel,
};
export function ExtraExperiment({ id }: { id: Extract<Experiment, keyof typeof tools> }) {
  const Demo = tools[id];
  return (
    <div className="panel lab-module">
      <p className="eyebrow">
        <span />
        {id === 'text-to-speech' ? 'Browser speech synthesis' : 'Educational simulation'}
      </p>
      <Demo />
    </div>
  );
}
