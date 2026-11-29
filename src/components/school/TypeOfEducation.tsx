import { Brain, Shield, Heart, Palette, Shapes, Sparkles } from 'lucide-react';
import type { SchoolSiteData } from '../../data/schoolsData';
import { HUES, Reveal, SectionHead, Wave } from './ui';

const ICONS = { brain: Brain, shield: Shield, heart: Heart, palette: Palette, blocks: Shapes, sparkles: Sparkles } as const;

export function TypeOfEducation({ school }: { school: SchoolSiteData }) {
  const bg = school.theme.primaryColor;
  return (
    <section id="type-of-education" style={{ background: bg }}>
      <div className="rotate-180" aria-hidden>
        <Wave color="#ffffff" />
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 sm:pb-24">
        <SectionHead word="Learning" title="How we teach" light />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {school.educationPillars.map((p, i) => {
            const Icon = ICONS[p.icon] ?? Sparkles;
            const hue = HUES[(i + 1) % HUES.length];
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="group h-full rounded-[2rem] bg-white p-6 text-center shadow-lg transition hover:-translate-y-1.5">
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-full transition group-hover:scale-110" style={{ background: `${hue}22` }}>
                    <Icon className="h-9 w-9" style={{ color: hue }} />
                  </div>
                  <h3 className="mt-5 font-story text-xl font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-soft">{p.subtitle}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <Wave color="#ffffff" />
    </section>
  );
}
