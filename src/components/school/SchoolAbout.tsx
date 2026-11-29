import { Trees, Shapes, Tv, Coffee, Shield, Smile, Sun, Waves, Sparkles, ArrowRight, type LucideIcon } from 'lucide-react';
import type { SchoolSiteData } from '../../data/schoolsData';
import { HUES, Reveal, SectionHead } from './ui';

const ICONS: Record<string, LucideIcon> = { Trees, Shapes, Tv, Coffee, Shield, Smile, Sun, Waves };

interface SchoolAboutProps {
  school: SchoolSiteData;
  onOpenEnquiry: () => void;
}

export function SchoolAbout({ school, onOpenEnquiry }: SchoolAboutProps) {
  const imgs = school.galleryImages;
  const stats = [
    ...(school.visual?.years ? [{ n: school.visual.years.value, l: school.visual.years.label }] : []),
    ...(school.visual?.alumni ? [{ n: school.visual.alumni, l: 'Alumni' }] : []),
    ...(school.rating ? [{ n: `${school.rating.score}★`, l: 'Google' }] : []),
  ];

  return (
    <section id="about" className="bg-white px-5 pb-20 pt-4 sm:px-8 sm:pb-28">
      <div className="mx-auto max-w-7xl">
        <SectionHead word="Our story" title="Rooted in trust" />

        {/* Story: photo strip + numbers */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <img src={imgs[3]?.url} alt="" loading="lazy" className="col-span-2 row-span-2 h-full w-full rounded-[2rem] object-cover shadow-lg" />
              <img src={imgs[4]?.url} alt="" loading="lazy" className="aspect-square w-full rounded-[2rem] object-cover shadow-md" />
              <img src={imgs[5]?.url} alt="" loading="lazy" className="aspect-square w-full rounded-full object-cover shadow-md" />
            </div>
          </Reveal>

          <div className="space-y-4 lg:col-span-5">
            <div className="flex gap-3">
              {stats.map((s, i) => (
                <Reveal key={s.l} delay={i * 0.08}>
                  <div className="flex-1 rounded-3xl p-4 text-center" style={{ background: `${HUES[i]}1f` }}>
                    <div className="font-story text-3xl font-semibold sm:text-4xl" style={{ color: HUES[i] }}>{s.n}</div>
                    <div className="mt-0.5 text-xs font-medium text-ink-soft">{s.l}</div>
                  </div>
                </Reveal>
              ))}
            </div>
            <ul className="space-y-2.5">
              {(school.visual?.highlights ?? []).map((k, i) => (
                <li key={k} className="flex items-center gap-3 rounded-2xl bg-[#FAF6EE] px-4 py-3 text-sm font-medium text-ink">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: HUES[i] }} />
                  {k}
                </li>
              ))}
            </ul>
            <button
              onClick={onOpenEnquiry}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
              style={{ background: school.theme.primaryColor }}
            >
              Visit us <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Facilities */}
        <div id="facilities" className="mt-20">
          <SectionHead word="Campus" title="A place to play" />
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {school.facilities.map((f, i) => {
              const Icon = ICONS[f.icon] ?? Sparkles;
              const hue = HUES[(i + 2) % HUES.length];
              return (
                <Reveal key={f.name} delay={i * 0.07}>
                  <div className="group flex h-full flex-col items-center rounded-[2rem] p-6 text-center transition hover:-translate-y-1.5" style={{ background: `${hue}1a`, border: `2px dotted ${hue}` }}>
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white shadow-sm transition group-hover:rotate-6">
                      <Icon className="h-8 w-8" style={{ color: hue }} />
                    </span>
                    <h3 className="mt-4 font-story text-base font-semibold leading-snug text-ink sm:text-lg">{f.name}</h3>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
