import { useTranslation, type Locale } from '@/i18n/TranslationContext';

const LOCALES: Locale[] = ['pl', 'en', 'ua'];

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className={`inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5 ${
        compact ? 'text-[11px]' : 'text-[11px]'
      }`}
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 font-mono uppercase tracking-[0.12em] transition-colors ${
              active
                ? 'bg-ivory text-obsidian-950 font-semibold'
                : 'text-silver-400 hover:text-ivory'
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
