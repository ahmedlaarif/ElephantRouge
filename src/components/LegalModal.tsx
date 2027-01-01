import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface LegalModalProps {
  open: boolean;
  onClose: () => void;
  t: Translations;
}

export function LegalModal({ open, onClose, t }: LegalModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gold/25 bg-ivory p-6 text-ink shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-sandstone-deep pb-4">
          <h2
            id="legal-modal-title"
            className="font-editorial text-2xl font-semibold text-ink sm:text-3xl"
          >
            {t.legalModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.legalModal.close}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-sandstone-deep text-ink-muted transition-colors hover:border-crimson hover:text-crimson"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-ink-muted">
          <section>
            <h3 className="font-sans text-xs font-bold tracking-[0.16em] text-bronze uppercase">
              {t.legalModal.publisherTitle}
            </h3>
            <p className="mt-1.5">{t.legalModal.publisherBody}</p>
          </section>

          <section>
            <h3 className="font-sans text-xs font-bold tracking-[0.16em] text-bronze uppercase">
              {t.legalModal.privacyTitle}
            </h3>
            <p className="mt-1.5">{t.legalModal.privacyBody}</p>
          </section>

          <section>
            <h3 className="font-sans text-xs font-bold tracking-[0.16em] text-bronze uppercase">
              {t.legalModal.allergensTitle}
            </h3>
            <p className="mt-1.5">{t.legalModal.allergensBody}</p>
          </section>
        </div>

        <div className="mt-7 flex justify-end border-t border-sandstone-deep pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full bg-obsidian px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-crimson"
          >
            {t.legalModal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
