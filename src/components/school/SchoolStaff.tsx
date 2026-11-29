import { ArrowRight } from 'lucide-react';
import type { SchoolSiteData } from '../../data/schoolsData';
import { HUES, Reveal, SectionHead } from './ui';

interface SchoolStaffProps {
  school: SchoolSiteData;
  onOpenEnquiry: () => void;
}

const initials = (n: string) => n.replace(/^(Mrs|Ms|Mr|Dr)\.?\s*/i, '').split(/[\s.]+/).filter(Boolean).slice(0, 2).map((s) => s[0]).join('');

export function SchoolStaff({ school, onOpenEnquiry }: SchoolStaffProps) {
  return (
    <section id="staff" className="bg-white px-5 pb-20 pt-4 sm:px-8 sm:pb-28">
      <div className="mx-auto max-w-7xl">
        <SectionHead word="Teachers" title="Meet our family" />

        <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {school.staff.map((s, i) => {
            const hue = HUES[i % HUES.length];
            return (
              <Reveal key={s.name} delay={i * 0.08}>
                <div className="group text-center">
                  <div className="relative mx-auto aspect-square w-full max-w-[220px]">
                    <div className="absolute inset-0 rounded-full border-2 border-dotted transition group-hover:rotate-12" style={{ borderColor: hue }} />
                    <div className="absolute inset-3 overflow-hidden rounded-full shadow-md" style={{ background: hue }}>
                      {s.image ? (
                        <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
                      ) : (
                        <span className="grid h-full w-full place-items-center font-story text-5xl font-semibold text-white">{initials(s.name)}</span>
                      )}
                    </div>
                  </div>
                  <h3 className="mt-4 font-story text-lg font-semibold text-ink sm:text-xl">{s.name}</h3>
                  <p className="mx-auto mt-1 max-w-[16rem] text-xs text-ink-soft sm:text-sm">{s.role.split('&')[0].trim()}</p>
                  <span className="mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold" style={{ background: `${hue}22`, color: hue }}>
                    {s.experience.match(/\d+\+?\s*Years?/i)?.[0] ?? s.experience}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={onOpenEnquiry}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
            style={{ background: school.theme.primaryColor }}
          >
            Meet them in person <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
