import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from '@/i18n/TranslationContext';
import en from '@/i18n/locales/en.json';
import pl from '@/i18n/locales/pl.json';
import ua from '@/i18n/locales/ua.json';

const DICTS = { pl, en, ua };

export default function HowItWorks() {
  const { t, locale } = useTranslation();
  const steps = Object.values(DICTS[locale].process.steps);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 60%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-obsidian-950 py-24 md:py-32"
    >
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="section-eyebrow">{t('process.eyebrow')}</span>
          <h2 className="display-h2 mt-4">{t('process.title')}</h2>
        </div>

        <div ref={trackRef} className="relative mt-16 pl-10 sm:pl-14 md:pl-0">
          {/* Progressive vertical rail on mobile, horizontal/vertical timeline on desktop */}
          <div className="absolute bottom-2 left-3 top-2 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute bottom-2 left-3 top-2 w-px bg-amber-gradient md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-20">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid md:grid-cols-2 md:gap-16"
                >
                  {/* Node indicator */}
                  <span
                    className="absolute -left-[34px] top-2 grid h-5 w-5 place-items-center rounded-full border border-amberx-400 bg-obsidian-950 sm:-left-[50px] md:left-1/2 md:-translate-x-1/2"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-amberx-400" />
                  </span>

                  <div
                    className={
                      isEven
                        ? 'md:col-start-1 md:pr-10 md:text-right'
                        : 'md:col-start-2 md:pl-10 md:text-left'
                    }
                  >
                    <span className="font-mono text-xs font-medium tracking-[0.22em] text-amberx-400">
                      {step.index}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-ivory sm:text-2xl">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-7 text-silver-300 sm:text-base ${
                        isEven ? 'md:ml-auto md:max-w-md' : 'md:max-w-md'
                      }`}
                    >
                      {step.body}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
