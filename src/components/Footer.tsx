import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';
import { SITE } from '@/data/site';
import en from '@/i18n/locales/en.json';
import pl from '@/i18n/locales/pl.json';
import ua from '@/i18n/locales/ua.json';

const DICTS = { pl, en, ua };

export default function Footer() {
  const { t, locale } = useTranslation();
  const serviceDict = DICTS[locale].services.items;

  const navLinks = [
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.compare'), href: '#compare' },
    { label: t('nav.gallery'), href: '#gallery' },
    { label: t('nav.process'), href: '#process' },
    { label: t('nav.locations'), href: '#locations' },
    { label: t('nav.faq'), href: '#faq' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-obsidian-950 pt-16 sm:pt-20">
      <div className="container-x">
        <div className="grid gap-12 pb-14 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-[-0.04em] text-ivory"
            >
              <span className="h-2 w-2 rounded-full bg-amberx-500" />
              <span>
                da<span className="text-amberx-400">.</span>detailing
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-400">
              {t('brand.tagline')}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-silver-300 transition-colors hover:border-amberx-400 hover:text-amberx-400"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver-500">
              {t('footer.navHeading')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-silver-300 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver-500">
              {t('footer.servicesHeading')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#services"
                  className="text-sm text-silver-300 transition-colors hover:text-ivory"
                >
                  {serviceDict.deep.name}
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-sm text-silver-300 transition-colors hover:text-ivory"
                >
                  {serviceDict.dry.name}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-silver-500">
              {t('footer.contactHeading')}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-silver-300">
              <li>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-amberx-400"
                >
                  <Phone className="h-4 w-4 text-amberx-400" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE.emailHref}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-amberx-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-amberx-400" />
                  {SITE.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-silver-400">
                <MapPin className="h-4 w-4 text-amberx-400" />
                {t('footer.location')}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/[0.08] py-6 text-xs text-silver-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} da.detailing. {t('footer.rights')}
          </p>
          <span className="font-mono tracking-[0.16em]">{SITE.coordinates}</span>
        </div>
      </div>

      {/* Monumental Architectural Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4 pb-2 pt-4 text-center"
      >
        <p
          className="font-display font-bold uppercase tracking-[-0.06em] text-white/[0.035]"
          style={{
            fontSize: 'clamp(3.2rem, 12.8vw, 13rem)',
            lineHeight: 0.85,
          }}
        >
          DA<span className="text-amberx-500/20">.</span>DETAILING
        </p>
      </div>
    </footer>
  );
}
