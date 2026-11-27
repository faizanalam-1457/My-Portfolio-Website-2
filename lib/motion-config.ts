export type MotionLevel = 'full' | 'balanced' | 'minimal';
export const spring = { type: 'spring' as const, stiffness: 145, damping: 27, mass: 0.75 };
export const reveal = {
  restore: { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)', clipPath: 'inset(0% 0% 0% 0%)' },
  fade: { opacity: 0 },
  up: { opacity: 0, y: 20 },
  down: { opacity: 0, y: -16 },
  left: { opacity: 0, x: -22 },
  right: { opacity: 0, x: 22 },
  scale: { opacity: 0, scale: 0.96 },
  blur: { opacity: 0, filter: 'blur(5px)' },
  mask: { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' },
};
export function preferredMotion(): MotionLevel {
  if (typeof window === 'undefined') return 'balanced';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'minimal';
  const value = document.documentElement.dataset.motion;
  if (value === 'full' || value === 'balanced' || value === 'minimal') return value;
  return value === 'off' ? 'minimal' : 'balanced';
}
