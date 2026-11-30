import { useTranslation } from '@/i18n/TranslationContext';

const MAP_SRC =
  'https://www.google.com/maps?q=Zielona+G%C3%B3ra,+Poland&z=12&output=embed';

export default function Locations() {
  const { t } = useTranslation();

  return (
    <section id="locations" className="relative py-20 md:py-28">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t('locations.eyebrow')}</p>
        </div>

        <div className="reveal mt-10 overflow-hidden rounded-3xl border border-white/10 shadow-card">
          <iframe
            src={MAP_SRC}
            title="Zielona Góra"
            className="h-[360px] w-full md:h-[480px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <p className="reveal mt-6 text-center text-sm text-slate-300">
          {t('locations.mapNote')}
        </p>
      </div>
    </section>
  );
}
