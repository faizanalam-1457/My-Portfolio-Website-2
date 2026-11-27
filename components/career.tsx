'use client';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { Component, useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Code2,
  Layers,
  MapPin,
  ScanEye,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { profile } from '../lib/content';
import { domains, type Domain } from '../lib/domains';
import { projectsFor } from '../lib/projects';
import { getResume } from '../lib/resumes';
import { spring } from '../lib/motion-config';
import { AskButton } from './site-controls';
import { RoleCycle, StatStrip } from './hero';
import { MotionHeading, Reveal, useMotionLevel, useVisibleMotion } from './motion-kit';
const Scene = dynamic(() => import('./intelligence-scene'), { ssr: false });
const icons = {
  brain: BrainCircuit,
  chart: BarChart3,
  code: Code2,
  scan: ScanEye,
  shield: ShieldCheck,
  boxes: Layers,
};
export function DomainIcon({ domain, size = 24 }: { domain: Domain; size?: number }) {
  const Icon = icons[domain.icon];
  return <Icon size={size} strokeWidth={1.6} />;
}

class SceneFallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function IntelligenceCore({ domain }: { domain: number }) {
  const { ref, active } = useVisibleMotion<HTMLDivElement>();
  const mode = useMotionLevel();
  const [enabled, setEnabled] = useState(false);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (!active || mode === 'minimal' || !matchMedia('(min-width: 850px) and (pointer: fine)').matches)
      return;
    const gpu = document
      .createElement('canvas')
      .getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!gpu) return;
    gpu.getExtension('WEBGL_lose_context')?.loseContext();
    const id = requestAnimationFrame(() => setEnabled(true));
    return () => cancelAnimationFrame(id);
  }, [active, mode]);
  return (
    <div
      className="intelligence-core"
      style={{ '--core-hue': `${[0, 266, 329, 76, 150, 343][domain]}deg` } as CSSProperties}
      ref={ref}
      data-playing={active && mode !== 'minimal'}
      aria-hidden="true"
      onPointerMove={(e) => {
        if (mode === 'minimal' || e.pointerType !== 'mouse') return;
        const area = e.currentTarget.getBoundingClientRect();
        pointer.current.x = ((e.clientX - area.left) / area.width) * 2 - 1;
        pointer.current.y = ((e.clientY - area.top) / area.height) * 2 - 1;
        e.currentTarget.style.setProperty('--point-x', `${(pointer.current.x + 1) * 50}%`);
        e.currentTarget.style.setProperty('--point-y', `${(pointer.current.y + 1) * 50}%`);
      }}
      onPointerLeave={() => {
        pointer.current.x = 0;
        pointer.current.y = 0;
      }}
    >
      <div className="core-glow" />
      <div className="core-lines" />
      <div className="core-orbit core-orbit-one" />
      <div className="core-orbit core-orbit-two" />
      <div className="core-orbit core-orbit-three" />
      <Image
        src="/neural-knot.webp"
        alt=""
        className="core-knot"
        width={1000}
        height={750}
        sizes="(max-width: 720px) 85vw, 58vw"
        preload
      />
      <div className="core-mark core-mark-a">
        <DomainIcon domain={domains[domain]} size={17} />
      </div>
      <div className="core-mark core-mark-b">
        <BarChart3 size={17} />
      </div>
      <div className="core-mark core-mark-c">
        <Code2 size={17} />
      </div>
      <div className="core-ticks">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      {enabled && mode !== 'minimal' && (
        <div className="core-canvas">
          <SceneFallback>
            <Scene
              domain={domain}
              active={active}
              pointer={pointer}
              pixelRatio={mode === 'full' ? 1.5 : 1}
            />
          </SceneFallback>
        </div>
      )}
    </div>
  );
}

export function CareerPicker({
  selected,
  onSelect,
}: {
  selected?: number;
  onSelect?: (index: number) => void;
}) {
  const [local, setLocal] = useState(-1);
  const current = selected ?? local;
  const level = useMotionLevel();
  const [preview, setPreview] = useState<number | null>(null);
  return (
    <div className="career-picker">
      <div className="career-grid">
        {domains.map((domain, index) => (
          <article
            key={domain.id}
            className="career-card"
            data-selected={current === index}
            style={{ '--domain-dark': domain.color, '--domain-light': domain.light } as CSSProperties}
          >
            <div className="career-card-top">
              <div className="career-icon">
                <DomainIcon domain={domain} />
              </div>
              <button
                className="icon-button career-select"
                aria-label={`Preview ${domain.name}`}
                aria-expanded={preview === index}
                onClick={() => {
                  setLocal(index);
                  onSelect?.(index);
                  setPreview(preview === index ? null : index);
                }}
              >
                <ArrowDown size={17} />
              </button>
            </div>
            <h3>{domain.name}</h3>
            <p>{domain.summary}</p>
            <div className="tags">
              {domain.skills.slice(0, 3).map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <AnimatePresence initial={false}>
              {preview === index && (
                <motion.div
                  className="career-preview"
                  initial={level === 'minimal' ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={level === 'minimal' ? { duration: 0 } : spring}
                >
                  <p>{domain.focus}</p>
                  {projectsFor(domain.id)
                    .slice(0, 2)
                    .map((project) => (
                      <Link key={project.slug} href={`/projects/${project.slug}`}>
                        {project.name} <ArrowUpRight size={13} />
                      </Link>
                    ))}
                </motion.div>
              )}
            </AnimatePresence>
            <div className="career-links">
              <Link href={`/domains/${domain.id}`}>
                Explore domain <ArrowUpRight size={15} />
              </Link>
              <Link href={`/resume?role=${domain.resume}#resume-preview`}>
                {getResume(domain.resume).title} PDF
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function CareerHero() {
  const [active, setActive] = useState(0);
  const domain = domains[active];
  return (
    <>
      <section
        className="v2-hero"
        id="home"
        aria-labelledby="hero-title"
        style={{ '--domain-dark': domain.color, '--domain-light': domain.light } as CSSProperties}
      >
        <div className="v2-hero-grid wrap">
          <div className="v2-hero-copy">
            <p className="hero-introduction">
              Hello, World. I’m <strong>Faizan Alam.</strong>
            </p>
            <MotionHeading
              lines={['Engineering Intelligence.', 'Transforming Data.', 'Building Experiences.']}
            />
            <p className="v2-roles">
              <span aria-hidden />
              <RoleCycle />
            </p>
            <p className="v2-hero-description">{profile.hero}</p>
            <div className="actions v2-hero-actions">
              <Link href="#projects" className="button primary">
                Explore my work <ArrowRight size={17} />
              </Link>
              <Link href="#domains" className="button secondary">
                Choose career domain
              </Link>
              <a className="button secondary" href={getResume(domain.resume).file} download>
                Download résumé <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-links">
              <a href={profile.github}>
                GitHub <ArrowUpRight size={13} />
              </a>
              <a href={profile.linkedin}>
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href={profile.leetcode}>
                LeetCode <ArrowUpRight size={13} />
              </a>
              <AskButton className="text-button" />
            </div>
            {profile.availability && <p className="eyebrow">{profile.availability}</p>}
          </div>
          <div className="v2-visual">
            <IntelligenceCore domain={active} />
            <div className="core-selector" aria-label="Illustration domain">
              {domains.map((item, i) => (
                <button
                  key={item.id}
                  title={item.name}
                  type="button"
                  aria-label={`Show ${item.name} visualization`}
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                >
                  <DomainIcon domain={item} size={17} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-foot wrap">
          <a href="#domains">
            <ArrowDown size={14} /> Scroll to explore
          </a>
          <p>
            <MapPin size={13} /> Kanpur, India
          </p>
        </div>
      </section>
      <StatStrip />
      <section id="domains" className="section wrap">
        <Reveal>
          <div className="section-heading">
            <p className="eyebrow">
              <span />
              Career domains
            </p>
            <h2>One engineer. Multiple dimensions.</h2>
            <p>Explore my work through the professional domain most relevant to you.</p>
          </div>
        </Reveal>
        <CareerPicker selected={active} onSelect={setActive} />
      </section>
    </>
  );
}
