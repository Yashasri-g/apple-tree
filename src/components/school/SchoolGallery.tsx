import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { SchoolSiteData } from '../../data/schoolsData';
import { Reveal, SectionHead, Wave } from './ui';

// Spans fill whole rows of the 4-column grid for exactly six photos; other counts fall back to uniform tiles.
const SPANS6 = ['sm:col-span-2 sm:row-span-2', '', '', '', '', 'sm:col-span-4'];

export function SchoolGallery({ school }: { school: SchoolSiteData }) {
  const imgs = school.galleryImages;
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + imgs.length) % imgs.length)), [imgs.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, step]);

  return (
    <section id="gallery" style={{ background: school.theme.softBg }}>
      <div className="rotate-180" aria-hidden>
        <Wave color="#ffffff" />
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-4 sm:px-8 sm:pb-24">
        <SectionHead word="Gallery" title="Happy moments" />
        <div className="mt-12 grid auto-rows-[160px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[180px] sm:grid-cols-4 sm:gap-4">
          {imgs.map((g, i) => (
            <Reveal key={g.url} delay={i * 0.06} className={`${imgs.length === 6 ? SPANS6[i] : ''} h-full`}>
              <button onClick={() => setOpen(i)} className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-[1.75rem] shadow-md" aria-label={`Enlarge: ${g.title}`}>
                <img src={g.url} alt={g.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-3 text-left text-sm font-semibold text-white">
                  {g.category}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Wave color="#ffffff" />

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-black/80 p-4"
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={imgs[open].title}
          >
            <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <img src={imgs[open].url.replace('w=800', 'w=1600')} alt={imgs[open].title} className="max-h-[80vh] w-full rounded-3xl object-contain" />
              <figcaption className="mt-3 text-center font-story text-lg text-white">{imgs[open].title}</figcaption>
            </figure>
            <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/90 text-ink">
              <X className="h-5 w-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-3 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/90 text-ink">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-3 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/90 text-ink">
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
