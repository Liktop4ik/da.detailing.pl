import { useTranslation } from '@/i18n/TranslationContext';
import en from '@/i18n/locales/en.json';
import pl from '@/i18n/locales/pl.json';
import ua from '@/i18n/locales/ua.json';

const DICTS = { pl, en, ua };

export default function StatementBand() {
  const { locale } = useTranslation();
  const items = DICTS[locale].marquee.items;
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/[0.07] bg-obsidian-900 py-5"
    >
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap will-change-transform">
        {repeated.map((text, idx) => (
          <div key={`${text}-${idx}`} className="flex items-center gap-10">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-silver-300">
              {text}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-amberx-500/80" />
          </div>
        ))}
      </div>
    </div>
  );
}
