import { useMemo, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Info,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { QuatrefoilOrnament } from '../components/QuatrefoilOrnament';
import {
  MENU_CATEGORIES,
  RESTAURANT_INFO,
  VERIFIED_ALLERGEN_CODES,
} from '../data/restaurant';
import type { Translations } from '../i18n/translations';
import type { Locale, MenuCategoryId, MenuItem } from '../types/restaurant';

interface MenuSectionProps {
  locale: Locale;
  t: Translations;
}

export function MenuSection({ locale, t }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('oriental');
  const [takeAwayOnly, setTakeAwayOnly] = useState(false);
  const [showAllergens, setShowAllergens] = useState(false);

  const currentCategory = useMemo(
    () =>
      MENU_CATEGORIES.find((category) => category.id === activeCategory) ??
      MENU_CATEGORIES[0],
    [activeCategory],
  );

  const filteredItems = useMemo(() => {
    if (!currentCategory) return [];
    if (!takeAwayOnly) return currentCategory.items;
    return currentCategory.items.filter(
      (item) => Boolean(item.takeAwayPrice) || item.takeAwayOnly,
    );
  }, [currentCategory, takeAwayOnly]);

  const groupedItems = useMemo(() => {
    const groups: Array<{ title: string | null; items: MenuItem[] }> = [];
    for (const item of filteredItems) {
      const groupTitle = item.subcategory ? item.subcategory[locale] : null;
      const existing = groups.find((g) => g.title === groupTitle);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.push({ title: groupTitle, items: [item] });
      }
    }
    return groups;
  }, [filteredItems, locale]);

  return (
    <section
      id="carte"
      className="border-y border-sandstone-deep bg-sandstone/45 py-20 text-ink sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-bronze">
            <QuatrefoilOrnament className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase">
              {t.menu.eyebrow}
            </span>
          </div>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-ink sm:text-5xl">
            {t.menu.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.menu.subtitle}
          </p>
        </div>

        {/* Verified Take-Away Order Callout */}
        <div className="mt-10 rounded-2xl border border-gold/30 bg-obsidian p-5 text-ivory shadow-lg sm:p-6">
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3.5">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-crimson/20 text-gold">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-editorial text-xl font-semibold text-ivory sm:text-2xl">
                  {t.menu.takeAwayBannerTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ivory/80 sm:text-sm">
                  {t.menu.takeAwayBannerText}
                </p>
              </div>
            </div>
            <a
              href={RESTAURANT_INFO.phoneMain.href}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-crimson px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-crimson-deep"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{t.menu.takeAwayBannerCta}</span>
            </a>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label={t.menu.eyebrow}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`menu-panel-${category.id}`}
                id={`menu-tab-${category.id}`}
                onClick={() => setActiveCategory(category.id)}
                className={`cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase transition-all ${
                  isSelected
                    ? 'bg-obsidian text-gold shadow-md'
                    : 'border border-sandstone-deep bg-white text-ink-muted hover:border-crimson/40 hover:text-ink'
                }`}
              >
                {category.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Controls Bar: Take-Away Filter & Allergen Guide */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-xl border border-sandstone-deep/80 bg-white/80 px-4 py-3 sm:flex-row">
          <div className="inline-flex items-center gap-1 rounded-full bg-sandstone p-1 text-xs font-medium">
            <button
              type="button"
              aria-pressed={!takeAwayOnly}
              onClick={() => setTakeAwayOnly(false)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-colors ${
                !takeAwayOnly
                  ? 'bg-obsidian text-ivory'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {t.menu.filterAll}
            </button>
            <button
              type="button"
              aria-pressed={takeAwayOnly}
              onClick={() => setTakeAwayOnly(true)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                takeAwayOnly
                  ? 'bg-crimson text-white'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.menu.filterTakeAwayOnly}</span>
            </button>
          </div>

          <button
            type="button"
            aria-expanded={showAllergens}
            onClick={() => setShowAllergens((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-bronze underline underline-offset-4 transition-colors hover:text-crimson-deep"
          >
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {showAllergens ? t.menu.allergenToggleHide : t.menu.allergenToggleShow}
            </span>
          </button>
        </div>

        {/* Collapsible EU Allergen Legend */}
        {showAllergens && (
          <div className="mt-4 rounded-xl border border-sandstone-deep bg-white p-5 text-xs text-ink-muted shadow-xs">
            <p className="font-semibold tracking-[0.14em] text-bronze uppercase">
              {t.menu.allergensTitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {VERIFIED_ALLERGEN_CODES.map((code) => (
                <span
                  key={code}
                  className="inline-flex items-center gap-1.5 rounded-full border border-sandstone-deep bg-ivory px-3 py-1 text-ink"
                >
                  <span className="font-bold text-crimson-deep">{code}</span>
                  <span>{t.menu.allergens[code]}</span>
                </span>
              ))}
            </div>
            <p className="mt-3 leading-relaxed">{t.menu.allergenDisclaimer}</p>
          </div>
        )}

        {/* Active Menu Category Panel */}
        {currentCategory && (
          <div
            role="tabpanel"
            id={`menu-panel-${currentCategory.id}`}
            aria-labelledby={`menu-tab-${currentCategory.id}`}
            className="mt-8 rounded-3xl border border-sandstone-deep bg-white p-6 shadow-sm sm:p-10"
          >
            <div className="border-b border-sandstone-deep pb-5">
              <h3 className="font-editorial text-3xl font-semibold text-ink sm:text-4xl">
                {currentCategory.label[locale]}
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                {currentCategory.subtitle[locale]}
              </p>
              {currentCategory.note && (
                <p className="mt-2 inline-block rounded-lg bg-crimson-soft px-3 py-1.5 text-xs font-medium text-crimson-deep">
                  {currentCategory.note[locale]}
                </p>
              )}
            </div>

            {groupedItems.length === 0 ? (
              <p className="py-10 text-center text-sm text-ink-muted">
                {t.menu.emptyTakeAway}
              </p>
            ) : (
              <div className="mt-8 space-y-10">
                {groupedItems.map((group) => (
                  <div key={group.title ?? 'default'}>
                    {group.title && (
                      <h4 className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-bronze uppercase">
                        <span>{group.title}</span>
                        <span className="h-px flex-1 bg-sandstone-deep" />
                      </h4>
                    )}

                    <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                      {group.items.map((item) => (
                        <article
                          key={item.id}
                          className="flex flex-col justify-between border-b border-sandstone/90 pb-5 last:border-b-0 md:last:border-b"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h5 className="font-editorial text-xl font-semibold text-ink sm:text-2xl">
                                  {item.name[locale]}
                                </h5>
                                {item.badge && (
                                  <span className="rounded-full bg-crimson-soft px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-crimson-deep uppercase">
                                    {item.badge[locale]}
                                  </span>
                                )}
                                {item.takeAwayOnly && (
                                  <span className="rounded-full border border-bronze/30 bg-ivory px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-bronze uppercase">
                                    {t.menu.takeAwayExclusive}
                                  </span>
                                )}
                              </div>

                              {item.description && (
                                <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                                  {item.description[locale]}
                                </p>
                              )}

                              {item.allergens && item.allergens.length > 0 && (
                                <div className="mt-2 flex flex-wrap items-center gap-1">
                                  {item.allergens.map((code) => (
                                    <span
                                      key={code}
                                      title={`${code}: ${t.menu.allergens[code]}`}
                                      className="inline-flex h-5 min-w-5 items-center justify-center rounded bg-sandstone px-1.5 text-[10px] font-semibold text-ink-muted"
                                    >
                                      {code}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Verified Prices */}
                            <div className="shrink-0 text-right">
                              {item.dineInPrice && (
                                <div>
                                  {item.takeAwayPrice && (
                                    <span className="block text-[10px] font-medium tracking-wider text-ink-muted uppercase">
                                      {t.menu.dineInLabel}
                                    </span>
                                  )}
                                  <span className="tabular-price text-base font-bold text-ink sm:text-lg">
                                    {item.dineInPrice}
                                  </span>
                                </div>
                              )}

                              {item.takeAwayPrice && (
                                <div className={item.dineInPrice ? 'mt-1.5' : ''}>
                                  <span className="block text-[10px] font-medium tracking-wider text-crimson-deep uppercase">
                                    {t.menu.takeAwayLabel}
                                  </span>
                                  <span className="tabular-price text-sm font-bold text-crimson-deep sm:text-base">
                                    {item.takeAwayPrice}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Footer note inside menu card */}
            <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-sandstone-deep pt-5 text-xs text-ink-muted sm:flex-row sm:items-center">
              <p>{t.menu.allergenDisclaimer}</p>
              <a
                href={RESTAURANT_INFO.social.gastronomieUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-crimson-deep underline underline-offset-4 transition-colors hover:text-crimson"
              >
                <span>
                  {t.menu.weeklyMenuNote} {t.menu.weeklyMenuLink}
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
