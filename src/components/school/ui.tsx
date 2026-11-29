import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

/** Playful accent hues shared by all school sections (kept consistent across both active sites). */
export const HUES = ['#F45B65', '#F4B740', '#3FB0A5', '#5B8DEF', '#A66CE0'];

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Wavy section divider: `color` is the colour of the section BELOW the wave. */
export function Wave({ color, flip = false }: { color: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`block h-8 w-full sm:h-14 ${flip ? 'rotate-180' : ''}`}
      aria-hidden
    >
      <path d="M0 40 C 180 80 360 0 560 30 S 960 80 1180 30 S 1380 10 1440 40 V80 H0 Z" fill={color} />
    </svg>
  );
}

export function SectionHead({ word, title, light = false, center = true }: { word: string; title: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={center ? 'text-center' : ''}>
      <span
        className="inline-block rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase"
        style={{ letterSpacing: '0.2em', background: light ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.05)', color: light ? '#fff' : undefined }}
      >
        {word}
      </span>
      <h2 className={`mt-3 font-story text-4xl font-semibold tracking-tight sm:text-5xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      <div className={`mt-4 h-0 w-28 border-t-[3px] border-dotted ${center ? 'mx-auto' : ''} ${light ? 'border-white/60' : 'border-ink/30'}`} />
    </Reveal>
  );
}

export const split = (name: string) => {
  const m = name.match(/^(.*?)\s*\((.*)\)$/);
  return m ? { title: m[1], sub: m[2] } : { title: name, sub: '' };
};

/** Two layered paper-cut hills; `front` is the colour of the next section. */
export function Hills({ back, front }: { back: string; front: string }) {
  return (
    <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="block h-16 w-full sm:h-28" aria-hidden>
      <path d="M0 70 C 240 10 420 20 640 62 S 1080 120 1440 40 V140 H0Z" fill={back} opacity=".45" />
      <path d="M0 105 C 300 60 520 70 760 100 S 1200 130 1440 85 V140 H0Z" fill={front} />
    </svg>
  );
}
