import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';
import { SITE } from '@/data/site';

export default function Locations() {
  const { t } = useTranslation();

  return (
    <section
      id="locations"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-obsidian-900 py-24 md:py-32"
    >
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <span className="section-eyebrow">{t('locations.eyebrow')}</span>
            <h2 className="display-h2 mt-4">{t('locations.title')}</h2>
            <p className="mt-5 text-sm leading-7 text-silver-300 sm:text-base">
              {t('locations.subtitle')}
            </p>

            <ul className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {SITE.areas.map((city, idx) => (
                <li
                  key={city}
                  className="flex items-center justify-between py-4 text-sm text-ivory sm:text-base"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <MapPin className="h-4 w-4 text-amberx-400" />
                    {city}
                  </span>
                  <span className="font-mono text-xs text-silver-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-silver-400">
              {SITE.coordinates}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-obsidian-950 shadow-studio">
              <iframe
                src={SITE.mapEmbedUrl}
                title={t('locations.mapTitle')}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="map-dark-filter h-[360px] w-full sm:h-[440px] lg:h-[500px]"
              />
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
            </div>
            <p className="mt-4 text-xs text-silver-400">{t('locations.note')}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
