import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_ASSETS, RESTAURANT_INFO } from '../data/restaurant';
import type { Translations } from '../i18n/translations';
import type { Locale } from '../types/restaurant';

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  t: Translations;
}

export function Navbar({ locale, onLocaleChange, t }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { href: '#accueil', label: t.nav.home },
    { href: '#cuisine', label: t.nav.cuisine },
    { href: '#carte', label: t.nav.menu },
    { href: '#evenements', label: t.nav.events },
    { href: '#galerie', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-obsidian/96 border-b border-gold/20 shadow-lg shadow-black/25 backdrop-blur-md'
          : 'bg-obsidian/90 border-b border-gold/10 backdrop-blur-md xl:border-transparent xl:bg-gradient-to-b xl:from-obsidian/90 xl:via-obsidian/60 xl:to-transparent xl:backdrop-blur-none'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8"
      >
        {/* Brand mark */}
        <a
          href="#accueil"
          className="group flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-gold sm:shrink-0 sm:gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src={BRAND_ASSETS.logoMark}
            alt="Logo Éléphant Rouge"
            width={44}
            height={39}
            className="h-7 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-10"
          />
          <div className="min-w-0 leading-none">
            <span className="font-editorial block truncate text-[15px] font-semibold tracking-[0.03em] text-ivory sm:text-xl sm:tracking-[0.06em]">
              ÉLÉPHANT ROUGE
            </span>
            <span className="mt-0.5 block truncate text-[9px] font-medium tracking-[0.2em] text-gold uppercase sm:text-[10px] sm:tracking-[0.26em]">
              Luxembourg
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {navItems.map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className="whitespace-nowrap text-[11px] font-medium tracking-[0.14em] text-ivory/85 uppercase transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* FR / EN Switcher (sm+ in top bar; inside drawer on narrow phones) */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="hidden shrink-0 items-center rounded-full border border-gold/30 bg-espresso/80 p-0.5 text-[11px] font-semibold tracking-wider sm:inline-flex"
          >
            <button
              type="button"
              aria-pressed={locale === 'fr'}
              onClick={() => onLocaleChange('fr')}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                locale === 'fr'
                  ? 'bg-crimson text-white'
                  : 'text-ivory/75 hover:text-ivory'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              aria-pressed={locale === 'en'}
              onClick={() => onLocaleChange('en')}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                locale === 'en'
                  ? 'bg-crimson text-white'
                  : 'text-ivory/75 hover:text-ivory'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-crimson px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-md shadow-crimson/25 transition-all hover:bg-crimson-deep sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.nav.cta}</span>
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gold/35 text-ivory transition-colors hover:border-gold hover:text-gold sm:h-10 sm:w-10 xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-gold/15 bg-obsidian/98 px-4 pt-4 pb-6 backdrop-blur-lg xl:hidden"
        >
          {/* Language Switcher inside drawer on narrow phones */}
          <div className="mb-4 flex items-center justify-between border-b border-gold/15 pb-3.5 sm:hidden">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
              {t.nav.languageLabel}
            </span>
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center rounded-full border border-gold/30 bg-espresso/90 p-0.5 text-xs font-semibold tracking-wider"
            >
              <button
                type="button"
                aria-pressed={locale === 'fr'}
                onClick={() => onLocaleChange('fr')}
                className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                  locale === 'fr'
                    ? 'bg-crimson text-white'
                    : 'text-ivory/75 hover:text-ivory'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                aria-pressed={locale === 'en'}
                onClick={() => onLocaleChange('en')}
                className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                  locale === 'en'
                    ? 'bg-crimson text-white'
                    : 'text-ivory/75 hover:text-ivory'
                }`}
              >
                EN
              </button>
            </div>
          </div>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium tracking-[0.12em] text-ivory/90 uppercase transition-colors hover:bg-espresso-light hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-2.5 border-t border-gold/15 pt-4 sm:flex-row">
            <a
              href={RESTAURANT_INFO.phoneMain.href}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-crimson px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-crimson-deep"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{RESTAURANT_INFO.phoneMain.display}</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex flex-1 items-center justify-center rounded-full border border-gold/40 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-gold uppercase transition-colors hover:bg-gold/10"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
