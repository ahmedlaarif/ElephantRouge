import { ArrowDown, Clock, MapPin, Phone, Sparkles, UtensilsCrossed } from 'lucide-react';
import { QuatrefoilOrnament } from '../components/QuatrefoilOrnament';
import { BRAND_ASSETS, RESTAURANT_INFO } from '../data/restaurant';
import type { Translations } from '../i18n/translations';

interface HeroSectionProps {
  t: Translations;
}

export function HeroSection({ t }: HeroSectionProps) {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-obsidian pt-16 text-ivory sm:pt-24"
    >
      {/* Full-bleed verified interior visual */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={BRAND_ASSETS.heroDining}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/75 to-obsidian/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/70" />
      </div>

      {/* Main editorial centerpiece */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-6 pb-8 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="w-full max-w-2xl">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-gold/35 bg-obsidian/70 px-3 py-1 backdrop-blur-sm sm:gap-2.5 sm:px-4 sm:py-1.5">
            <QuatrefoilOrnament className="h-3.5 w-3.5 shrink-0 text-gold sm:h-4 sm:w-4" />
            <span className="text-[10px] font-semibold tracking-[0.16em] text-gold uppercase sm:text-[11px] sm:tracking-[0.22em]">
              {t.hero.eyebrow}
            </span>
          </div>

          <h1 className="font-editorial mt-4 text-[2.25rem] leading-[1.06] font-semibold tracking-tight text-ivory sm:mt-6 sm:text-6xl lg:text-7xl">
            {t.hero.titleLine1}
            <span className="mt-1 block italic text-gold">
              {t.hero.titleLine2}
            </span>
          </h1>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-ivory/85 sm:mt-6 sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="mt-3.5 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-ivory/80 uppercase sm:mt-5 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>{t.hero.halalBadge}</span>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-3.5">
            <a
              href="#carte"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-crimson px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-xl shadow-crimson/30 transition-all hover:-translate-y-0.5 hover:bg-crimson-deep sm:px-7 sm:py-3.5 sm:tracking-[0.16em]"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.ctaMenu}</span>
            </a>

            <a
              href={RESTAURANT_INFO.phoneMain.href}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/45 bg-obsidian/65 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-ivory uppercase backdrop-blur-sm transition-all hover:border-gold hover:bg-gold/10 hover:text-gold sm:gap-2.5 sm:px-7 sm:py-3.5 sm:tracking-[0.16em]"
            >
              <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {t.hero.ctaReserve} · {RESTAURANT_INFO.phoneMain.display}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom verified quick-facts bar */}
      <div className="relative z-10 border-t border-gold/20 bg-obsidian/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-gold/15 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          <div className="flex items-start gap-3 py-4 md:pr-6">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-gold uppercase">
                {t.hero.quickHoursLabel}
              </p>
              <p className="mt-0.5 text-xs text-ivory/85 sm:text-sm">
                {t.hero.quickHoursValue}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 py-4 md:px-6">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-gold uppercase">
                {t.hero.quickParkingLabel}
              </p>
              <p className="mt-0.5 text-xs text-ivory/85 sm:text-sm">
                {t.hero.quickParkingValue}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 py-4 md:pl-6">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-gold uppercase">
                  {t.hero.quickTakeAwayLabel}
                </p>
                <p className="mt-0.5 text-xs text-ivory/85 sm:text-sm">
                  {t.hero.quickTakeAwayValue}
                </p>
              </div>
            </div>
            <a
              href="#cuisine"
              aria-label={t.nav.cuisine}
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold/10 lg:inline-flex"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
