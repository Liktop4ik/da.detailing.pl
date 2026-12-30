import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';
import en from '@/i18n/locales/en.json';
import pl from '@/i18n/locales/pl.json';
import ua from '@/i18n/locales/ua.json';

const DICTS = { pl, en, ua };

export default function Faq() {
  const { t, locale } = useTranslation();
  const items = Object.entries(DICTS[locale].faq.items);
  const [openKey, setOpenKey] = useState<string | null>(items[0]?.[0] ?? null);

  return (
    <section id="faq" className="relative scroll-mt-20 border-t border-white/[0.06] bg-obsidian-950 py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="section-eyebrow">{t('faq.eyebrow')}</span>
            <h2 className="display-h2 mt-4">{t('faq.title')}</h2>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
            {items.map(([key, item]) => {
              const isOpen = openKey === key;
              return (
                <div key={key}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenKey(isOpen ? null : key)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-amberx-300"
                  >
                    <span className="font-display text-base font-medium leading-snug tracking-[-0.015em] text-ivory sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-amberx-400 bg-amberx-500 text-obsidian-950'
                          : 'border-white/15 text-silver-300'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 text-sm leading-7 text-silver-300 sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
