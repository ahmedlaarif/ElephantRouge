import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_ASSETS, RESTAURANT_INFO } from '../data/restaurant';
import type { Translations } from '../i18n/translations';

interface FooterProps {
  t: Translations;
  onOpenLegal: () => void;
}

export function Footer({ t, onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/20 bg-obsidian text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#accueil" className="inline-flex items-center gap-3">
              <img
                src={BRAND_ASSETS.logoMark}
                alt="Logo Éléphant Rouge"
                width={48}
                height={42}
                loading="lazy"
                className="h-11 w-auto object-contain"
              />
              <div>
                <span className="font-editorial block text-2xl font-semibold tracking-[0.06em] text-ivory">
                  ÉLÉPHANT ROUGE
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.26em] text-gold uppercase">
                  Café Restaurant · Luxembourg
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <a href="#accueil" className="transition-colors hover:text-gold">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#cuisine" className="transition-colors hover:text-gold">
                  {t.nav.cuisine}
                </a>
              </li>
              <li>
                <a href="#carte" className="transition-colors hover:text-gold">
                  {t.nav.menu}
                </a>
              </li>
              <li>
                <a href="#evenements" className="transition-colors hover:text-gold">
                  {t.nav.events}
                </a>
              </li>
              <li>
                <a href="#galerie" className="transition-colors hover:text-gold">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-gold">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{RESTAURANT_INFO.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={RESTAURANT_INFO.phoneMain.href}
                  className="transition-colors hover:text-gold"
                >
                  {RESTAURANT_INFO.phoneMain.display}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              {t.footer.followTitle}
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={RESTAURANT_INFO.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-ivory/85 transition-colors hover:text-gold"
              >
                <Instagram className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{RESTAURANT_INFO.social.instagramHandle}</span>
              </a>
              <a
                href={RESTAURANT_INFO.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ivory/75 transition-colors hover:text-gold"
              >
                Facebook · /elephantrouge
              </a>
            </div>
          </div>
        </div>

        <div className="editorial-divider mt-12" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-ivory/65 sm:flex-row">
          <p>
            © {currentYear} {RESTAURANT_INFO.fullName}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenLegal}
              className="cursor-pointer transition-colors hover:text-gold"
            >
              {t.footer.legalLink}
            </button>
            <button
              type="button"
              onClick={onOpenLegal}
              className="cursor-pointer transition-colors hover:text-gold"
            >
              {t.footer.privacyLink}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
