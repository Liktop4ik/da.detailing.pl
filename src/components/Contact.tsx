import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';
import { type ServiceId } from '@/data/services';
import { SITE } from '@/data/site';

type OptionValue = ServiceId | 'unsure';

type ContactProps = {
  selectedService: OptionValue;
  onChangeService: (val: OptionValue) => void;
};

export default function Contact({ selectedService, onChangeService }: ContactProps) {
  const { t } = useTranslation();
  const [car, setCar] = useState('');
  const [city, setCity] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const serviceLabel = useMemo(() => {
    if (selectedService === 'kompleksowy-detailing-wnetrza') {
      return t('contact.serviceOptions.deep');
    }
    if (selectedService === 'odswiezenie-wnetrza-na-sucho') {
      return t('contact.serviceOptions.dry');
    }
    return t('contact.serviceOptions.unsure');
  }, [selectedService, t]);

  const composedMessage = useMemo(() => {
    const lines = [
      t('contact.messageTemplate.greeting'),
      '',
      `${t('contact.messageTemplate.service')}: ${serviceLabel}`,
    ];
    if (car.trim()) lines.push(`${t('contact.messageTemplate.car')}: ${car.trim()}`);
    if (city.trim()) lines.push(`${t('contact.messageTemplate.city')}: ${city.trim()}`);
    if (date.trim()) lines.push(`${t('contact.messageTemplate.date')}: ${date.trim()}`);
    if (notes.trim()) lines.push(`${t('contact.messageTemplate.notes')}: ${notes.trim()}`);
    return lines.join('\n');
  }, [car, city, date, notes, serviceLabel, t]);

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
    t('contact.emailSubject')
  )}&body=${encodeURIComponent(composedMessage)}`;

  const handleCopyInstagram = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
    } catch {
      // Fallback copy
      const ta = document.createElement('textarea');
      ta.value = composedMessage;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
    }
    window.open(SITE.instagramUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-obsidian-900 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[440px] w-[440px] rounded-full bg-amberx-500/[0.08] blur-[150px]" />

      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5">
            <span className="section-eyebrow">{t('contact.eyebrow')}</span>
            <h2 className="display-h2 mt-4">{t('contact.title')}</h2>
            <p className="mt-5 text-sm leading-7 text-silver-300 sm:text-base">
              {t('contact.subtitle')}
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={SITE.phoneHref}
                data-cursor={t('cursor.call')}
                className="group flex items-center justify-between rounded-2xl border border-amberx-500/35 bg-amberx-500/[0.08] p-5 transition-colors hover:border-amberx-400 hover:bg-amberx-500/[0.14]"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-amber-gradient text-obsidian-950">
                    <Phone className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amberx-300">
                      {t('contact.phoneLabel')}
                    </p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-ivory">
                      {SITE.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-amberx-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-obsidian-950/70 p-5 transition-colors hover:border-white/25"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-ivory">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver-500">
                      {t('contact.instagramLabel')}
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-ivory">
                      {SITE.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-silver-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ivory" />
              </a>

              <a
                href={SITE.emailHref}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-obsidian-950/70 p-5 transition-colors hover:border-white/25"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-ivory">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver-500">
                      {t('contact.emailLabel')}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-ivory sm:text-base">
                      {SITE.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-silver-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ivory" />
              </a>

              <div className="flex items-center gap-4 px-2 pt-2 text-sm text-silver-400">
                <MapPin className="h-4 w-4 text-amberx-400" />
                <span>
                  {t('contact.locationLabel')}: <strong className="text-ivory">{t('contact.locationValue')}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Honest Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-white/10 bg-obsidian-950/90 p-6 shadow-studio sm:p-8 lg:col-span-7 lg:p-10"
          >
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ivory sm:text-2xl">
              {t('contact.composerTitle')}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-silver-400 sm:text-sm">
              {t('contact.composerNote')}
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="service-select"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-silver-400"
                >
                  {t('contact.serviceLabel')}
                </label>
                <select
                  id="service-select"
                  value={selectedService}
                  onChange={(e) => onChangeService(e.target.value as OptionValue)}
                  className="w-full rounded-xl border border-white/12 bg-obsidian-900 px-4 py-3.5 text-sm text-ivory transition-colors focus:border-amberx-400 focus:outline-none"
                >
                  <option value="kompleksowy-detailing-wnetrza">
                    {t('contact.serviceOptions.deep')}
                  </option>
                  <option value="odswiezenie-wnetrza-na-sucho">
                    {t('contact.serviceOptions.dry')}
                  </option>
                  <option value="unsure">{t('contact.serviceOptions.unsure')}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="car-input"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-silver-400"
                >
                  {t('contact.carLabel')}
                </label>
                <input
                  id="car-input"
                  type="text"
                  value={car}
                  onChange={(e) => setCar(e.target.value)}
                  placeholder={t('contact.carPlaceholder')}
                  className="w-full rounded-xl border border-white/12 bg-obsidian-900 px-4 py-3 text-sm text-ivory placeholder:text-silver-600 transition-colors focus:border-amberx-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="city-input"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-silver-400"
                >
                  {t('contact.cityLabel')}
                </label>
                <input
                  id="city-input"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t('contact.cityPlaceholder')}
                  className="w-full rounded-xl border border-white/12 bg-obsidian-900 px-4 py-3 text-sm text-ivory placeholder:text-silver-600 transition-colors focus:border-amberx-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="date-input"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-silver-400"
                >
                  {t('contact.dateLabel')}
                </label>
                <input
                  id="date-input"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-obsidian-900 px-4 py-3 text-sm text-ivory transition-colors focus:border-amberx-400 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="notes-input"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-silver-400"
                >
                  {t('contact.notesLabel')}
                </label>
                <textarea
                  id="notes-input"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t('contact.notesPlaceholder')}
                  className="w-full resize-none rounded-xl border border-white/12 bg-obsidian-900 px-4 py-3 text-sm text-ivory placeholder:text-silver-600 transition-colors focus:border-amberx-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={handleCopyInstagram}
                className="btn-amber w-full sm:w-auto"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {t('contact.copyInstagram')}
              </button>
              <a href={mailtoHref} className="btn-outline w-full sm:w-auto">
                <Mail className="h-4 w-4" />
                {t('contact.sendEmail')}
              </a>
            </div>

            {copied && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 flex items-center gap-2 text-xs font-medium text-amberx-300"
              >
                <Check className="h-4 w-4 shrink-0" />
                {t('contact.copiedConfirm')}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
