import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import type { SchoolSiteData } from '../../data/schoolsData';
import { Reveal, SectionHead, split } from './ui';

const TRUNK = '#7A5230';
const APPLE = '#E8383D';

/** Five growth stages drawn on a 100-wide canvas, anchored to the ground (bottom). */
function Plant({ stage, leaf }: { stage: 0 | 1 | 2 | 3 | 4; leaf: string }) {
  const H = [34, 84, 132, 176, 214][stage];
  const L = (x: number, y: number, r: number) => (
    <ellipse cx={x} cy={y} rx="13" ry="6.5" fill={leaf} transform={`rotate(${r} ${x} ${y})`} />
  );
  return (
    <motion.svg
      viewBox={`0 0 100 ${H}`}
      style={{ height: H, transformOrigin: '50% 100%' }}
      className="w-24 overflow-visible sm:w-28"
      initial={{ scaleY: 0, opacity: 0 }}
      whileInView={{ scaleY: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden
    >
      {stage === 0 && (
        <>
          <ellipse cx="50" cy={H - 10} rx="12" ry="8" fill={TRUNK} />
          <path d={`M50 ${H - 17} q-3 -6 0 -11`} stroke={leaf} strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      {stage === 1 && (
        <>
          <path d={`M50 ${H} C50 ${H - 30} 50 ${H - 50} 50 8`} stroke="#4C8F3F" strokeWidth="4" fill="none" strokeLinecap="round" />
          {L(36, 20, -28)}
          {L(64, 12, 28)}
        </>
      )}
      {stage === 2 && (
        <>
          <path d={`M50 ${H} C48 ${H - 40} 52 ${H - 80} 50 8`} stroke="#4C8F3F" strokeWidth="5" fill="none" strokeLinecap="round" />
          {L(34, 24, -30)}
          {L(66, 16, 30)}
          {L(32, 56, -20)}
          {L(68, 48, 20)}
          {L(34, 90, -14)}
          {L(66, 82, 14)}
        </>
      )}
      {stage >= 3 && (
        <>
          <path d={`M44 ${H} L47 ${H * 0.45} L53 ${H * 0.45} L56 ${H} Z`} fill={TRUNK} />
          {[
            [50, 52, 34],
            [30, 74, 26],
            [70, 74, 26],
            [50, 86, 24],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={stage === 3 ? y * 0.85 + 6 : y} r={stage === 3 ? r * 0.88 : r} fill={i % 2 ? '#3F8A3C' : leaf} />
          ))}
          {stage === 4 &&
            [
              [40, 50],
              [62, 62],
              [28, 78],
              [72, 84],
              [50, 90],
            ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.5" fill={APPLE} />)}
        </>
      )}
    </motion.svg>
  );
}

interface WhatClassesProps {
  school: SchoolSiteData;
  onSelectClass: (classId: string) => void;
}

export function WhatClasses({ school, onSelectClass }: WhatClassesProps) {
  const imgs = school.galleryImages;
  const growth = school.classes.filter((c) => !c.id.startsWith('daycare'));
  const extra = school.classes.find((c) => c.id.startsWith('daycare'));
  const stages = growth.length >= 4 ? ([0, 1, 3, 4] as const) : ([0, 1, 2, 3, 4] as const).slice(0, growth.length);
  const ground = '#6B4A2B';

  return (
    <section id="what-classes" className="bg-white px-5 pb-20 pt-6 sm:px-8 sm:pb-28">
      <div className="mx-auto max-w-7xl">
        <SectionHead word="Classes" title="Seed to apple tree" />

        {/* Staircase: every class grows taller on one shared ground line */}
        <div className="mt-14">
          <div className="relative">
            {/* dotted growth trail linking the classes */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" aria-hidden>
              <path d="M12.5 51 C 22 40, 28 38, 37.5 43 S 52 22, 62.5 28 S 80 12, 87.5 22" fill="none" stroke={school.theme.primaryColor} strokeOpacity=".55" strokeWidth="3" strokeDasharray="0.1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          <div className="relative grid grid-cols-2 items-end gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
            {growth.map((c, i) => {
              const { title, sub } = split(c.name);
              const age = c.ageGroup.replace(/\s*Years?/i, '').replace(/\s/g, '');
              return (
                <Reveal key={c.id} delay={i * 0.1} className="flex flex-col items-center">
                  <button onClick={() => onSelectClass(c.id)} className="group w-full max-w-[17rem] cursor-pointer text-center">
                    <div className="relative mx-auto aspect-square w-full overflow-hidden shadow-lg" style={{ borderRadius: i % 2 ? '58% 42% 55% 45% / 48% 55% 45% 52%' : '45% 55% 42% 58% / 55% 45% 55% 45%' }}>
                      <img src={imgs[i % imgs.length]?.url} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    </div>
                    <h3 className="mt-4 font-story text-2xl font-semibold leading-tight text-ink">{title}</h3>
                    <p className="mt-1 text-sm font-semibold" style={{ color: school.theme.primaryColor }}>
                      {age} yrs
                    </p>
                    {sub && <p className="text-xs text-ink-soft">{sub}</p>}
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-ink">
                      <Clock className="h-3 w-3" />
                      {c.timings.replace(/\s*(AM|PM)/gi, (m) => m.trim().toLowerCase()).replace(/\s+/g, '')}
                    </p>
                  </button>
                  <div className="mt-5">
                    <Plant stage={stages[i] ?? 4} leaf={school.theme.accentColor} />
                  </div>
                </Reveal>
              );
            })}
          </div>
          </div>
          {/* shared ground line */}
          <div className="-mt-1 h-3 rounded-full" style={{ background: ground }} />
          <div className="mx-auto h-2 w-[96%] rounded-b-full" style={{ background: `${ground}55` }} />
        </div>

        {extra && (
          <Reveal className="mt-10">
            <button
              onClick={() => onSelectClass(extra.id)}
              className="mx-auto flex cursor-pointer items-center gap-4 rounded-full border-2 border-dashed px-6 py-3 text-left transition hover:-translate-y-0.5"
              style={{ borderColor: school.theme.primaryColor }}
            >
              <span className="font-story text-lg font-semibold text-ink">After-school club</span>
              <span className="text-sm text-ink-soft">{extra.timings.replace(/\s*(AM|PM)/gi, (m) => m.trim().toLowerCase()).replace(/\s+/g, '')}</span>
              <ArrowRight className="h-4 w-4" style={{ color: school.theme.primaryColor }} />
            </button>
          </Reveal>
        )}
      </div>
    </section>
  );
}
