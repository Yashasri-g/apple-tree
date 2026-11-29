import type { SchoolSiteData } from '../../data/schoolsData';
import { Reveal, SectionHead, Wave } from './ui';

const SPANS = ['sm:col-span-2 sm:row-span-2', '', '', 'sm:row-span-2', '', 'sm:col-span-2'];

export function SchoolGallery({ school }: { school: SchoolSiteData }) {
  return (
    <section id="gallery" style={{ background: school.theme.softBg }}>
      <div className="rotate-180" aria-hidden>
        <Wave color="#ffffff" />
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-4 sm:px-8 sm:pb-24">
        <SectionHead word="Gallery" title="Happy moments" />
        <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[180px] sm:grid-cols-4 sm:gap-4">
          {school.galleryImages.map((g, i) => (
            <Reveal key={g.url} delay={i * 0.06} className={`${SPANS[i % SPANS.length]} h-full`}>
              <figure className="group relative h-full overflow-hidden rounded-[1.75rem] shadow-md">
                <img src={g.url} alt={g.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
                  {g.category}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
      <Wave color="#ffffff" />
    </section>
  );
}
