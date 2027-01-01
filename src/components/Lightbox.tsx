import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { GalleryPhoto, Locale } from '../types/restaurant';

interface LightboxProps {
  photos: readonly GalleryPhoto[];
  currentIndex: number;
  locale: Locale;
  t: Translations;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  locale,
  t,
  onClose,
  onNavigate,
}: LightboxProps) {
  const activePhoto = photos[currentIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [currentIndex, onClose, onNavigate, photos.length]);

  if (!activePhoto) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.caption[locale]}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="mb-3 flex w-full items-center justify-between text-ivory">
          <span className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
            {currentIndex + 1} / {photos.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.gallery.closeLightbox}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/30 bg-espresso text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Image frame */}
        <div className="relative flex w-full items-center justify-center">
          <button
            type="button"
            onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
            aria-label={t.gallery.prevPhoto}
            className="absolute left-2 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/35 bg-obsidian/80 text-ivory transition-colors hover:border-gold hover:text-gold sm:left-4"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <img
            src={activePhoto.src}
            alt={activePhoto.alt[locale]}
            className="max-h-[76vh] w-auto max-w-full rounded-xl border border-gold/20 object-contain shadow-2xl"
          />

          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % photos.length)}
            aria-label={t.gallery.nextPhoto}
            className="absolute right-2 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/35 bg-obsidian/80 text-ivory transition-colors hover:border-gold hover:text-gold sm:right-4"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Caption */}
        <p className="font-editorial mt-4 text-center text-lg text-ivory/95 sm:text-xl">
          {activePhoto.caption[locale]}
        </p>
      </div>
    </div>
  );
}
