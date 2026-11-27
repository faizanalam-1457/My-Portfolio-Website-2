'use client';
import { useEffect, useRef, useState } from 'react';
import { profile, stats } from '../lib/content';

export function RoleCycle() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = window.setInterval(() => {
      if (
        !preference.matches &&
        !['off', 'minimal'].includes(document.documentElement.dataset.motion || '') &&
        !document.hidden
      )
        setIndex((i) => (i + 1) % profile.roles.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <span className="role-name" key={index}>
      {profile.roles[index]}
    </span>
  );
}

export function StatStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    if (
      !ref.current ||
      !window.IntersectionObserver ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        if (['off', 'minimal'].includes(document.documentElement.dataset.motion || '')) return;
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 850, 1);
          setProgress(1 - (1 - p) ** 3);
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="stat-band" ref={ref}>
      <dl className="wrap stat-grid">
        {stats.map(([n, suffix, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span aria-hidden>
                {Math.round(n * progress)}
                {suffix}
              </span>
              <span className="sr-only">
                {n}
                {suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
