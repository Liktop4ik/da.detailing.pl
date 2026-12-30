import { motion } from 'framer-motion';
import { useTranslation } from '@/i18n/TranslationContext';
import en from '@/i18n/locales/en.json';
import pl from '@/i18n/locales/pl.json';
import ua from '@/i18n/locales/ua.json';

const DICTS = { pl, en, ua };

export default function WhyUs() {
  const { t, locale } = useTranslation();
  const items = Object.values(DICTS[locale].why.items);

  return (
    <section className="relative border-t border-white/[0.06] bg-obsidian-950 py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <span className="section-eyebrow">{t('why.eyebrow')}</span>
            <h2 className="display-h2 mt-4">{t('why.title')}</h2>
          </div>

          {/* Right Numbered Editorial List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {items.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="group grid gap-4 py-9 sm:grid-cols-[88px_1fr] sm:items-start sm:gap-8 sm:py-11"
                >
                  <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-silver-600 transition-colors duration-500 group-hover:text-amberx-400 sm:text-4xl">
                    {item.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-ivory sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-silver-300 sm:text-base">
                      {item.body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
