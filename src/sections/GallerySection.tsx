import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { Lightbox } from '../components/Lightbox';
import { QuatrefoilOrnament } from '../components/QuatrefoilOrnament';
import { GALLERY_PHOTOS } from '../data/restaurant';
import type { Translations } from '../i18n/translations';
import type { GalleryFilterId, Locale } from '../types/restaurant';

interface GallerySectionProps {
  locale: Locale;
  t: Translations;
}

const FILTER_IDS: readonly GalleryFilterId[] = [
  'all',
  'dining',
  'bar',
  'terrace-buffet',
];

export function GallerySection({ locale, t }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilterId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="galerie" className="bg-ivory py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-bronze">
            <QuatrefoilOrnament className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase">
              {t.gallery.eyebrow}
            </span>
          </div>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-ink sm:text-5xl">
            {t.gallery.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Filter pills */}
        <div className="mt-9 flex flex-wrap justify-center gap-2">
          {FILTER_IDS.map((filterId) => {
            const isSelected = activeFilter === filterId;
            return (
              <button
                key={filterId}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setActiveFilter(filterId);
                  setLightboxIndex(null);
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
                  isSelected
                    ? 'bg-obsidian text-gold'
                    : 'border border-sandstone-deep bg-white text-ink-muted hover:border-crimson/40 hover:text-ink'
                }`}
              >
                {t.gallery.filters[filterId]}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry Showcase */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {visiblePhotos.map((photo, index) => (
            <figure
              key={photo.id}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-sandstone-deep bg-espresso shadow-sm"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`${t.gallery.openPhoto} : ${photo.caption[locale]}`}
                className="relative block w-full cursor-pointer text-left focus-visible:outline-crimson"
              >
                <img
                  src={photo.src}
                  alt={photo.alt[locale]}
                  width={photo.aspect === 'portrait' ? 825 : 1100}
                  height={photo.aspect === 'portrait' ? 1100 : 825}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    photo.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-obsidian/70 text-ivory opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-ivory">
                  {photo.caption[locale]}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={visiblePhotos}
          currentIndex={lightboxIndex}
          locale={locale}
          t={t}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
