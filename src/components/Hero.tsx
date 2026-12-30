import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Phone } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';
import { SITE } from '@/data/site';
import AmbientStudioCanvas from '@/components/AmbientStudioCanvas';
import MagneticButton from '@/components/MagneticButton';

export default function Hero() {
  const { t } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian-950 pt-24"
    >
      {/* Background Automotive Centerpiece */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 origin-center will-change-transform"
      >
        <picture>
          <source srcSet="/media/hero-studio.webp" type="image/webp" />
          <img
            src="/media/hero-studio.jpg"
            alt="Dark metallic luxury vehicle under studio lighting"
            width={1408}
            height={768}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-[72%_center] sm:object-[66%_center] lg:object-right"
          />
        </picture>

        {/* Precision editorial vignettes for seamless text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950 via-obsidian-950/75 to-obsidian-950/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-obsidian-950/60" />
        {/* Warm studio rim ambient glow */}
        <div className="pointer-events-none absolute -right-24 top-1/3 h-[420px] w-[420px] rounded-full bg-amberx-500/[0.11] blur-[120px]" />
      </motion.div>

      {/* Lightweight Interactive Atmosphere Canvas */}
      <AmbientStudioCanvas />

      {/* Subtle film grain */}
      <div className="studio-grain absolute inset-0 z-[1] opacity-70" />

      {/* Top micro-telemetry line */}
      <div className="container-x relative z-10 hidden items-center justify-between pt-4 sm:flex">
        <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-silver-400">
          {SITE.coordinates}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-silver-400">
          {t('hero.metaRight')}
        </span>
      </div>

      {/* Main Monumental Headline */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="container-x relative z-10 my-auto py-14 sm:py-16 lg:py-20"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="section-eyebrow"
          >
            {t('hero.eyebrow')}
          </motion.div>

          <h1
            className="mt-6 font-display font-semibold uppercase tracking-[-0.04em] text-ivory"
            style={{
              fontSize: 'clamp(2.45rem, 6.8vw, 5.85rem)',
              lineHeight: 0.96,
            }}
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {t('hero.titleLine1')}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {t('hero.titleLine2')}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="block bg-amber-gradient bg-clip-text text-transparent"
              >
                {t('hero.titleAccent')}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-silver-300 sm:text-lg"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a href="#contact" className="btn-amber">
                <Phone className="h-4 w-4" strokeWidth={2.2} />
                {t('hero.ctaPrimary')}
              </a>
            </MagneticButton>
            <MagneticButton strength={0.18}>
              <a href="#services" className="btn-outline group">
                {t('hero.ctaSecondary')}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom editorial bar + scroll indicator */}
      <div className="container-x relative z-10 flex items-end justify-between border-t border-white/[0.08] py-5 sm:py-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="font-mono text-xs text-silver-300">{t('hero.metaLeft')}</span>
          <a
            href={SITE.phoneHref}
            className="hidden items-center gap-1.5 font-mono text-xs text-amberx-400 transition-colors hover:text-amberx-300 sm:inline-flex"
          >
            {SITE.phoneDisplay}
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <a
          href="#services"
          className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-silver-400 transition-colors hover:text-ivory"
        >
          <span>{t('hero.scroll')}</span>
          <span className="relative h-8 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-0 bg-amberx-400 animate-scroll-line" />
          </span>
        </a>
      </div>
    </section>
  );
}
