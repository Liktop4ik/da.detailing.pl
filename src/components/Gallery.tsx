import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram, X } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';
import { GALLERY_PHOTOS } from '@/data/services';
import { SITE } from '@/data/site';

export default function Gallery() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_PHOTOS.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="gallery" className="relative scroll-mt-20 border-t border-white/[0.06] bg-obsidian-900 py-24 md:py-32">
      <div className="container-x">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">{t('gallery.eyebrow')}</span>
            <h2 className="display-h2 mt-4">{t('gallery.title')}</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-silver-400 sm:text-base">
            {t('gallery.subtitle')}
          </p>
        </div>

        {/* Asymmetric Editorial Magazine Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {/* Photo 01 — Featured hero portrait */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveIndex(0)}
            data-cursor={t('cursor.view')}
            aria-label={`${t('gallery.openPhoto')}: ${t(GALLERY_PHOTOS[0].altKey)}`}
            className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-obsidian-950 text-left sm:col-span-2 lg:col-span-7"
          >
            <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[16/11] lg:h-[580px] lg:aspect-auto">
              <img
                src={GALLERY_PHOTOS[0].src}
                srcSet={GALLERY_PHOTOS[0].srcSet}
                sizes="(max-width: 1024px) 100vw, 58vw"
                alt={t(GALLERY_PHOTOS[0].altKey)}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-amberx-400">
                  01 / 05
                </span>
                <p className="mt-1 font-display text-base font-medium text-ivory sm:text-lg">
                  {t(GALLERY_PHOTOS[0].captionKey)}
                </p>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-obsidian-950/60 text-ivory backdrop-blur-sm transition-colors group-hover:border-amberx-400 group-hover:text-amberx-400">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </motion.button>

          {/* Photo 02 — Tall portrait */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveIndex(1)}
            data-cursor={t('cursor.view')}
            aria-label={`${t('gallery.openPhoto')}: ${t(GALLERY_PHOTOS[1].altKey)}`}
            className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-obsidian-950 text-left lg:col-span-5"
          >
            <div className="aspect-[3/4] w-full overflow-hidden lg:h-[580px] lg:aspect-auto">
              <img
                src={GALLERY_PHOTOS[1].src}
                srcSet={GALLERY_PHOTOS[1].srcSet}
                sizes="(max-width: 1024px) 50vw, 42vw"
                alt={t(GALLERY_PHOTOS[1].altKey)}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-amberx-400">
                  02 / 05
                </span>
                <p className="mt-1 font-display text-base font-medium text-ivory">
                  {t(GALLERY_PHOTOS[1].captionKey)}
                </p>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-obsidian-950/60 text-ivory backdrop-blur-sm transition-colors group-hover:border-amberx-400 group-hover:text-amberx-400">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </motion.button>

          {/* Bottom Row: Photos 03, 04, 05 + Instagram Slot */}
          {GALLERY_PHOTOS.slice(2).map((photo, localIdx) => {
            const globalIdx = localIdx + 2;
            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: localIdx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveIndex(globalIdx)}
                data-cursor={t('cursor.view')}
                aria-label={`${t('gallery.openPhoto')}: ${t(photo.altKey)}`}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-obsidian-950 text-left lg:col-span-3"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    alt={t(photo.altKey)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/85 via-obsidian-950/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-amberx-400">
                    {String(globalIdx + 1).padStart(2, '0')} / 05
                  </span>
                  <p className="mt-1 text-sm font-medium leading-snug text-ivory">
                    {t(photo.captionKey)}
                  </p>
                </div>
              </motion.button>
            );
          })}

          {/* Editorial Slot 06 — Real Instagram Link */}
          <motion.a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-3xl border border-dashed border-white/15 bg-obsidian-950/60 p-6 transition-colors duration-300 hover:border-amberx-500/50 hover:bg-obsidian-950 sm:aspect-auto lg:col-span-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver-500">
                06 / IG
              </span>
              <Instagram className="h-5 w-5 text-amberx-400" />
            </div>

            <div className="my-auto py-8">
              <p className="font-display text-lg font-semibold leading-snug text-ivory">
                {t('gallery.slotLabel')}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-silver-400">
                {t('gallery.slotHint')}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-amberx-400 transition-transform duration-300 group-hover:translate-x-1">
              {t('gallery.slotCta')}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </motion.a>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label={t(activePhoto.altKey)}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-obsidian-950/96 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-5 sm:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-silver-300">
                {String(activeIndex + 1).padStart(2, '0')} / {String(GALLERY_PHOTOS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={t('gallery.closeLightbox')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-ivory transition-colors hover:border-amberx-400 hover:text-amberx-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[80vh] max-w-[90vw] flex-col items-center"
            >
              <img
                src={activePhoto.src}
                srcSet={activePhoto.srcSet}
                sizes="90vw"
                alt={t(activePhoto.altKey)}
                className="max-h-[75vh] w-auto rounded-2xl border border-white/10 object-contain shadow-studio"
              />
              <p className="mt-4 text-center text-sm text-silver-300">
                {t(activePhoto.captionKey)}
              </p>
            </motion.div>

            {/* Prev / Next Controls */}
            <button
              type="button"
              aria-label={t('gallery.prevPhoto')}
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
              }}
              className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-obsidian-950/75 text-ivory transition-colors hover:border-amberx-400 hover:text-amberx-400 sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label={t('gallery.nextPhoto')}
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % GALLERY_PHOTOS.length);
              }}
              className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-obsidian-950/75 text-ivory transition-colors hover:border-amberx-400 hover:text-amberx-400 sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
