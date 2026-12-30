import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Phone, X } from 'lucide-react';
import { useTranslation } from '@/i18n/TranslationContext';
import { SITE } from '@/data/site';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const links = [
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.compare'), href: '#compare' },
    { label: t('nav.gallery'), href: '#gallery' },
    { label: t('nav.process'), href: '#process' },
    { label: t('nav.locations'), href: '#locations' },
    { label: t('nav.faq'), href: '#faq' },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-[1440px] items-center justify-between rounded-full border px-4 transition-all duration-500 sm:px-6 ${
            scrolled
              ? 'h-14 border-white/12 bg-obsidian-950/88 shadow-studio backdrop-blur-md sm:h-16'
              : 'h-16 border-white/[0.06] bg-obsidian-950/35 backdrop-blur-sm sm:h-[72px]'
          }`}
        >
          {/* Wordmark */}
          <a
            href="#top"
            className="group flex items-center gap-2 font-display text-sm font-bold tracking-[-0.04em] text-ivory sm:text-[15px]"
          >
            <span className="h-2 w-2 rounded-full bg-amberx-500 transition-transform duration-300 group-hover:scale-125" />
            <span>
              da<span className="text-amberx-400">.</span>detailing
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-7 xl:flex">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[13px] font-medium text-silver-300 transition-colors hover:text-ivory"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Right */}
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher />
            <a
              href="#contact"
              data-cursor={t('cursor.call')}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-gradient px-5 py-2.5 text-xs font-bold tracking-tight text-obsidian-950 transition-shadow duration-300 hover:shadow-amber-sm"
            >
              {t('nav.bookNow')}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <LanguageSwitcher compact />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label={t('nav.menu')}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory"
            >
              <span>{t('nav.menu')}</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-obsidian-950 p-6 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
          >
            <div className="studio-grain pointer-events-none absolute inset-0 opacity-60" />

            <div className="relative flex items-center justify-between">
              <span className="font-display text-sm font-bold tracking-[-0.04em] text-ivory">
                da<span className="text-amberx-400">.</span>detailing
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t('nav.close')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="relative my-auto py-8">
              <ul className="space-y-2">
                {[...links, { label: t('nav.contact'), href: '#contact' }].map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline gap-4 border-b border-white/[0.07] py-3.5"
                    >
                      <span className="font-mono text-[11px] text-amberx-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-ivory transition-colors group-hover:text-amberx-400">
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="relative space-y-3 border-t border-white/10 pt-5">
              <a
                href={SITE.phoneHref}
                onClick={() => setMenuOpen(false)}
                className="btn-amber w-full"
              >
                <Phone className="h-4 w-4" />
                {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-outline w-full"
              >
                <Instagram className="h-4 w-4" />
                {SITE.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
