import {
  CalendarHeart,
  Check,
  Instagram,
  Music,
  Phone,
  Sparkles,
} from 'lucide-react';
import { QuatrefoilOrnament } from '../components/QuatrefoilOrnament';
import { BRAND_ASSETS, RESTAURANT_INFO } from '../data/restaurant';
import type { Translations } from '../i18n/translations';
import type { Locale } from '../types/restaurant';

interface EventsSectionProps {
  locale: Locale;
  t: Translations;
  onRequestPrivateEvent: () => void;
}

export function EventsSection({
  locale,
  t,
  onRequestPrivateEvent,
}: EventsSectionProps) {
  return (
    <section
      id="evenements"
      className="relative overflow-hidden bg-obsidian py-20 text-ivory sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-gold">
            <QuatrefoilOrnament className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase">
              {t.events.eyebrow}
            </span>
          </div>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-ivory sm:text-5xl">
            {t.events.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ivory/75 sm:text-base">
            {t.events.subtitle}
          </p>
        </div>

        {/* Two Editorial Showcase Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Card 1: Weekend Oriental Nights */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-gold/25 bg-espresso shadow-2xl">
            <div className="relative h-64 overflow-hidden">
              <img
                src={BRAND_ASSETS.eventsFeature}
                alt={
                  locale === 'fr'
                    ? 'Bar aux lanternes marocaines pour les soirées orientales de l’Éléphant Rouge'
                    : 'Moroccan lantern bar for weekend oriental nights at Éléphant Rouge'
                }
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
              <div className="absolute bottom-4 left-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-obsidian/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-gold uppercase backdrop-blur-sm">
                <Music className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.events.weekendSchedule}</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-editorial text-3xl font-semibold text-ivory">
                  {t.events.weekendTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                  {t.events.weekendDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {t.events.weekendTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-gold/25 bg-obsidian/70 px-3 py-1 text-xs font-medium text-gold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t border-gold/15 pt-6">
                <a
                  href={RESTAURANT_INFO.phoneEvents.href}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-crimson-deep"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {t.events.weekendPhoneLabel} : {RESTAURANT_INFO.phoneEvents.display}
                  </span>
                </a>
                <a
                  href={RESTAURANT_INFO.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/35 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-gold uppercase transition-colors hover:bg-gold/10"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>{t.events.weekendInstagramCta}</span>
                </a>
              </div>
            </div>
          </article>

          {/* Card 2: Private Events, Banquets & Business */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-gold/25 bg-espresso shadow-2xl">
            <div className="relative h-64 overflow-hidden">
              <img
                src={BRAND_ASSETS.terracePreview}
                alt={
                  locale === 'fr'
                    ? 'Terrasse et espace privatisable de l’Éléphant Rouge à Luxembourg'
                    : 'Outdoor terrace and private event venue at Éléphant Rouge Luxembourg'
                }
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
              <div className="absolute bottom-4 left-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-obsidian/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-gold uppercase backdrop-blur-sm">
                <CalendarHeart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.events.privateSubtitle}</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-editorial text-3xl font-semibold text-ivory">
                  {t.events.privateTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                  {t.events.privateDescription}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {t.events.privateOccasions.map((occasion) => (
                    <li
                      key={occasion}
                      className="flex items-center gap-2 text-sm text-ivory/90"
                    >
                      <Check className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                      <span>{occasion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-gold/15 pt-6">
                <button
                  type="button"
                  onClick={onRequestPrivateEvent}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-obsidian uppercase transition-colors hover:bg-ivory"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{t.events.privateCta}</span>
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* Seasonal Open-Air BBQ Note */}
        <p className="mt-10 text-center text-xs tracking-wide text-ivory/70 sm:text-sm">
          {t.events.bbqNote}
        </p>
      </div>
    </section>
  );
}
