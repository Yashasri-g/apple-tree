import { motion } from 'framer-motion';
import { ArrowRight, Phone, Star, ShieldCheck } from 'lucide-react';
import type { SchoolSiteData } from '../../data/schoolsData';
import { Hills } from './ui';

interface SchoolHeroProps {
  school: SchoolSiteData;
  onOpenEnquiry: () => void;
  onExploreClasses: () => void;
}

export function SchoolHero({ school, onOpenEnquiry, onExploreClasses }: SchoolHeroProps) {
  const p = school.theme.primaryColor;
  const v = school.visual;
  const imgs = school.galleryImages;
  const big = imgs[0]?.url;
  const a = imgs[1]?.url;
  const b = imgs[2]?.url;

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-36" style={{ background: school.theme.softBg }}>
      {/* soft floating blobs */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-[#F8C24A] sm:right-10 sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold shadow-sm"
            style={{ color: p }}
          >
            <span className="h-2 w-2 rounded-full bg-[#F45B65]" /> {v?.admissions ?? 'Admissions open'}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 font-story text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            {v?.headline ?? school.shortName} <br />
            <em className="font-medium italic" style={{ color: '#E8383D', fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>{v?.accent ?? ''}</em>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={onOpenEnquiry}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-4 text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              style={{ background: p }}
            >
              Book a visit <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onExploreClasses}
              className="cursor-pointer rounded-full bg-white px-6 py-4 text-base font-semibold text-ink shadow-sm transition hover:-translate-y-0.5"
            >
              Our classes
            </button>
            <a href={`tel:${school.contact.phone}`} aria-label="Call us" className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-sm transition hover:-translate-y-0.5">
              <Phone className="h-5 w-5" style={{ color: p }} />
            </a>
          </motion.div>

          <div className="mt-10 flex flex-wrap gap-3">
            {[
              ...(v?.years ? [{ icon: <span className="font-story text-lg font-semibold">{v.years.value}</span>, label: v.years.label }] : []),
              { icon: <Star className="h-4 w-4 fill-[#F4B740] text-[#F4B740]" />, label: `${school.rating?.score ?? 4.6} Google` },
              { icon: <ShieldCheck className="h-4 w-4 text-[#3FB0A5]" />, label: 'CCTV safe' },
            ].map((c) => (
              <span key={c.label} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm">
                {c.icon}
                {c.label}
              </span>
            ))}
          </div>
        </div>

        {/* Photo collage */}
        <div className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative mx-auto grid max-w-xl grid-cols-5 grid-rows-5 gap-3 sm:gap-4"
            style={{ aspectRatio: '1 / 1' }}
          >
            <img src={big} alt="" className="col-span-3 row-span-5 h-full w-full rounded-[2rem] object-cover shadow-xl" style={{ borderTopLeftRadius: '40% 18%' }} />
            <img src={a} alt="" className="col-span-2 row-span-3 h-full w-full rounded-[2rem] object-cover shadow-lg" />
            <img src={b} alt="" className="col-span-2 row-span-2 h-full w-full rounded-full object-cover shadow-lg" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
            className="absolute -left-2 bottom-8 grid h-20 w-20 place-items-center rounded-full bg-[#F45B65] text-center font-story text-xs font-semibold leading-tight text-white shadow-xl sm:-left-6 sm:h-24 sm:w-24 sm:text-sm"
          >
            {v?.stamp[0]}
            <br />
            {v?.stamp[1]}
          </motion.div>
        </div>
      </div>
      <Hills back={school.theme.accentColor} front="#ffffff" />
    </section>
  );
}
