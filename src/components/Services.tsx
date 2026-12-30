import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Phone } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';
import { SERVICES, type ServiceId } from '@/data/services';
import { SITE } from '@/data/site';
import en from '@/i18n/locales/en.json';
import pl from '@/i18n/locales/pl.json';
import ua from '@/i18n/locales/ua.json';

const DICTS = { pl, en, ua };

type ServicesProps = {
  onSelectService: (id: ServiceId) => void;
};

export default function Services({ onSelectService }: ServicesProps) {
  const { t, locale } = useTranslation();
  const serviceDict = DICTS[locale].services.items;

  return (
    <section id="services" className="relative scroll-mt-20 bg-obsidian-950 py-24 md:py-32">
      <div className="container-x">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="section-eyebrow"
            >
              {t('services.eyebrow')}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="display-h2 mt-4"
            >
              {t('services.title')}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-md text-sm leading-relaxed text-silver-400 sm:text-base"
          >
            {t('services.subtitle')}
          </motion.p>
        </div>

        {/* Editorial Numbered Service Panels */}
        <div className="mt-16 space-y-20 md:space-y-28">
          {SERVICES.map((service, idx) => {
            const copy = serviceDict[service.i18nKey];
            const reverse = idx % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`group grid items-center gap-10 lg:grid-cols-12 lg:gap-14 ${
                  reverse ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Photographic Panel */}
                <div
                  className={`relative overflow-hidden rounded-3xl border border-white/[0.08] bg-obsidian-900 shadow-studio lg:col-span-7 ${
                    reverse ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <picture>
                      <source srcSet={service.image} type="image/webp" />
                      <img
                        src={service.imageFallback}
                        alt={copy.name}
                        width={1408}
                        height={768}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </picture>
                  </div>

                  {/* Subtle dark frame vignette */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-transparent to-obsidian-950/20" />

                  {/* Oversized Index Overlay */}
                  <span className="pointer-events-none absolute left-5 top-4 font-display text-5xl font-bold tracking-[-0.05em] text-white/15 sm:left-7 sm:top-5 sm:text-6xl">
                    {service.index}
                  </span>

                  {/* Price Badge pinned cleanly in corner */}
                  <div className="absolute bottom-5 right-5 flex items-baseline gap-1.5 rounded-2xl border border-white/12 bg-obsidian-950/85 px-4 py-2.5 backdrop-blur-md sm:bottom-6 sm:right-6">
                    {service.hasPrefix && (
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver-400">
                        {t('services.from')}
                      </span>
                    )}
                    <span className="font-display text-2xl font-bold text-ivory sm:text-3xl">
                      {service.price}
                    </span>
                    <span className="font-mono text-xs font-medium text-amberx-400">
                      {t('services.priceUnit')}
                    </span>
                  </div>
                </div>

                {/* Editorial Details Panel */}
                <div
                  className={`flex flex-col lg:col-span-5 ${
                    reverse ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-medium text-amberx-400">
                      {service.index}
                    </span>
                    <span className="h-px w-8 bg-amberx-500/40" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver-400">
                      {copy.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold leading-[1.14] tracking-[-0.03em] text-ivory sm:text-3xl">
                    {copy.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-silver-300 sm:text-base">
                    {copy.description}
                  </p>

                  {/* Scope List */}
                  <div className="mt-7 border-t border-white/[0.08] pt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver-500">
                      {t('services.includesLabel')}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {copy.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-silver-200">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-amberx-500/35 bg-amberx-500/10 text-amberx-400">
                            <Check className="h-3 w-3" strokeWidth={2.5} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & Note */}
                  <div className="mt-7 flex items-baseline gap-2 border-t border-white/[0.08] pt-5">
                    {service.hasPrefix && (
                      <span className="text-sm text-silver-400">{t('services.from')}</span>
                    )}
                    <span className="font-display text-3xl font-bold text-ivory">
                      {service.price} {t('services.priceUnit')}
                    </span>
                    <span className="ml-2 text-xs text-silver-400">{copy.priceNote}</span>
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectService(service.id);
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="btn-amber group/btn"
                    >
                      {t('services.ctaSelect')}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                    <a href={SITE.phoneHref} className="btn-outline">
                      <Phone className="h-4 w-4" />
                      {t('services.ctaCall')}
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
