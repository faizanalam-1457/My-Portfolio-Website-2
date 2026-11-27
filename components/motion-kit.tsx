'use client';
import { motion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { spring, reveal, preferredMotion, type MotionLevel } from '../lib/motion-config';

export function useMotionLevel() {
  const [level, setLevel] = useState<MotionLevel>('balanced');
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const refresh = () => setLevel(preferredMotion());
    const id = requestAnimationFrame(refresh);
    preference.addEventListener('change', refresh);
    window.addEventListener('portfolio-motion', refresh);
    return () => {
      cancelAnimationFrame(id);
      preference.removeEventListener('change', refresh);
      window.removeEventListener('portfolio-motion', refresh);
    };
  }, []);
  return level;
}

export function useVisibleMotion<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '30px',
    });
    if (ref.current) observer.observe(ref.current);
    const update = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  return { ref, active: visible && !hidden };
}
export function Reveal({
  children,
  variant = 'up',
  className,
  delay = 0,
}: {
  children: ReactNode;
  variant?: Exclude<keyof typeof reveal, 'restore'>;
  className?: string;
  delay?: number;
}) {
  const mode = useMotionLevel();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={
        mode === 'minimal'
          ? undefined
          : {
              ...reveal.restore,
              opacity: [0.78, 1],
              y: variant === 'up' ? [14, 0] : variant === 'down' ? [-14, 0] : 0,
              x: variant === 'left' ? [-14, 0] : variant === 'right' ? [14, 0] : 0,
              scale: variant === 'scale' ? [0.97, 1] : 1,
              filter: variant === 'blur' ? ['blur(4px)', 'blur(0px)'] : 'blur(0px)',
              clipPath:
                variant === 'mask'
                  ? ['inset(0% 0% 10% 0%)', 'inset(0% 0% 0% 0%)']
                  : 'inset(0% 0% 0% 0%)',
            }
      }
      transition={{ duration: 0.52, delay, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  );
}
export function MotionHeading({ lines }: { lines: readonly string[] }) {
  const mode = useMotionLevel();
  return (
    <h1 id="hero-title" className="career-title">
      {lines.map((line, index) => (
        <motion.span
          key={line}
          initial={false}
          animate={mode === 'minimal' ? undefined : { y: [10, 0], opacity: [0.6, 1] }}
          transition={{ ...spring, delay: index * 0.065 }}
        >
          {line}
        </motion.span>
      ))}
    </h1>
  );
}
