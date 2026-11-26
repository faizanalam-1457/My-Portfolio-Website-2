'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { profile, stats } from '../lib/content';

export function RoleCycle() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = window.setInterval(() => {
      if (!preference.matches && document.documentElement.dataset.motion !== 'off' && !document.hidden)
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

export function HeroVisual() {
  return (
    <div
      className="hero-art"
      aria-hidden="true"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--dx', `${(e.clientX - r.left - r.width / 2) / 24}px`);
        e.currentTarget.style.setProperty('--dy', `${(e.clientY - r.top - r.height / 2) / 24}px`);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--dx');
        e.currentTarget.style.removeProperty('--dy');
      }}
    >
      <div className="hero-glow" />
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      <Image
        className="knot"
        src="/neural-knot.webp"
        alt=""
        width={1000}
        height={750}
        sizes="(max-width: 720px) 75vw, 600px"
        preload
      />
      <span className="art-cross cross-a">+</span>
      <span className="art-cross cross-b">+</span>
      <span className="art-cross cross-c">+</span>
    </div>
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
        if (document.documentElement.dataset.motion === 'off') return;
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
