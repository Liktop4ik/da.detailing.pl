import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Info, MoveHorizontal } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';

export default function BeforeAfter() {
  const { t } = useTranslation();
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <section
      id="compare"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-obsidian-900 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-amberx-500/[0.06] blur-[140px]" />

      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">{t('beforeAfter.eyebrow')}</span>
            <h2 className="display-h2 mt-4">{t('beforeAfter.title')}</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-silver-400 sm:text-base">
            {t('beforeAfter.subtitle')}
          </p>
        </div>

        {/* Transparent illustrative placeholder notice */}
        <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-amberx-500/30 bg-amberx-500/[0.08] px-4 py-2 text-xs font-medium text-amberx-300">
          <Info className="h-3.5 w-3.5 shrink-0" />
          <span>{t('beforeAfter.disclaimer')}</span>
        </div>

        {/* Draggable Comparison Frame */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6"
        >
          <div
            ref={frameRef}
            role="slider"
            tabIndex={0}
            aria-label={t('beforeAfter.dragHint')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            data-cursor={t('cursor.drag')}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[16/9] w-full select-none overflow-hidden rounded-3xl border border-white/10 bg-obsidian-950 shadow-studio touch-none"
          >
            {/* Base AFTER layer (right side) */}
            <picture className="pointer-events-none absolute inset-0 h-full w-full">
              <source srcSet="/media/demo-after.webp" type="image/webp" />
              <img
                src="/media/demo-after.jpg"
                alt={t('beforeAfter.captionRight')}
                width={1408}
                height={768}
                draggable={false}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </picture>

            {/* Clipped BEFORE layer (left side) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden will-change-[clip-path]"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <picture className="absolute inset-0 h-full w-full">
                <source srcSet="/media/demo-before.webp" type="image/webp" />
                <img
                  src="/media/demo-before.jpg"
                  alt={t('beforeAfter.captionLeft')}
                  width={1408}
                  height={768}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>

            {/* Subtle top/bottom vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/60 via-transparent to-obsidian-950/25" />

            {/* Labels */}
            <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/15 bg-obsidian-950/80 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-silver-200 backdrop-blur-sm sm:left-6 sm:top-6">
              {t('beforeAfter.beforeLabel')}
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-amberx-500/40 bg-obsidian-950/80 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-amberx-300 backdrop-blur-sm sm:right-6 sm:top-6">
              {t('beforeAfter.afterLabel')}
            </span>

            {/* Vertical Divider Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-px bg-amberx-400 shadow-[0_0_16px_rgba(245,158,11,0.85)]"
              style={{ left: `${position}%` }}
            >
              <div
                className={`absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-amberx-300 bg-obsidian-950/90 text-amberx-400 shadow-amber transition-transform duration-150 ${
                  dragging ? 'scale-110' : ''
                }`}
              >
                <MoveHorizontal className="h-5 w-5" strokeWidth={2.2} />
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-2 text-xs text-silver-400 sm:flex-row sm:items-center">
            <span className="font-mono uppercase tracking-[0.16em] text-silver-500">
              {t('beforeAfter.dragHint')}
            </span>
            <span className="font-mono text-amberx-400/90">
              {Math.round(position)}% / {100 - Math.round(position)}%
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
