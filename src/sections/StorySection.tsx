import { Flame, Sparkles, Sun, Utensils } from 'lucide-react';
import { QuatrefoilOrnament } from '../components/QuatrefoilOrnament';
import { BRAND_ASSETS } from '../data/restaurant';
import type { Translations } from '../i18n/translations';
import type { Locale } from '../types/restaurant';

interface StorySectionProps {
  locale: Locale;
  t: Translations;
}

export function StorySection({ locale, t }: StorySectionProps) {
  const pillars = [
    {
      key: 'moroccan',
      icon: Sparkles,
      data: t.story.pillars.moroccan,
    },
    {
      key: 'thai',
      icon: Utensils,
      data: t.story.pillars.thai,
    },
    {
      key: 'european',
      icon: Flame,
      data: t.story.pillars.european,
    },
  ] as const;

  return (
    <section id="cuisine" className="overflow-x-clip bg-ivory py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial photographic composition */}
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-sandstone-deep bg-espresso shadow-xl">
              <img
                src={BRAND_ASSETS.storyPrimary}
                alt={
                  locale === 'fr'
                    ? 'Lanternes marocaines en verre coloré au bar de l’Éléphant Rouge'
                    : 'Moroccan stained-glass lanterns at the Éléphant Rouge bar'
                }
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            {/* Overlapping verified buffet preview inset */}
            <div className="mt-4 overflow-hidden rounded-2xl border-4 border-ivory bg-espresso shadow-2xl sm:absolute sm:-right-6 sm:-bottom-8 sm:mt-0 sm:w-56">
              <img
                src={BRAND_ASSETS.buffetPreview}
                alt={
                  locale === 'fr'
                    ? 'Espace buffet thaïlandais et européen à l’Éléphant Rouge'
                    : 'Thai and European lunch buffet station at Éléphant Rouge'
                }
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Narrative copy */}
          <div className="lg:col-span-7 lg:pl-4">
            <div className="inline-flex items-center gap-2 text-bronze">
              <QuatrefoilOrnament className="h-4 w-4" />
              <span className="text-xs font-semibold tracking-[0.22em] uppercase">
                {t.story.eyebrow}
              </span>
            </div>

            <h2 className="font-editorial mt-4 text-4xl leading-tight font-semibold text-ink sm:text-5xl">
              {t.story.title}
            </h2>

            <p className="font-editorial mt-5 text-xl leading-relaxed text-crimson-deep italic sm:text-2xl">
              {t.story.lead}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              <p>{t.story.paragraph1}</p>
              <p>{t.story.paragraph2}</p>
            </div>

            {/* Verified Lunch Buffet Callout */}
            <div className="mt-8 rounded-2xl border border-sandstone-deep bg-sandstone/75 p-5 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-ink">
                    {t.story.buffetHighlightTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {t.story.buffetHighlightText}
                  </p>
                </div>
                <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-obsidian p-2.5 shadow-md">
                  <img
                    src={BRAND_ASSETS.logoMark}
                    alt="Emblème Éléphant Rouge"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-bronze shadow-xs">
                <Sun className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                <span>{t.story.terraceBadge}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Three Culinary Worlds */}
        <div className="editorial-divider-light mt-20 mb-14" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map(({ key, icon: Icon, data }) => (
            <article
              key={key}
              className="group rounded-2xl border border-sandstone-deep bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-crimson/35 hover:shadow-md"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-crimson-soft text-crimson transition-colors group-hover:bg-crimson group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-5 text-[11px] font-semibold tracking-[0.18em] text-bronze uppercase">
                {data.subtitle}
              </p>
              <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-ink">
                {data.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {data.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
