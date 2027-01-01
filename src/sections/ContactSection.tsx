import { useState } from 'react';
import {
  Car,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  Map,
  MapPin,
  Phone,
} from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';
import { QuatrefoilOrnament } from '../components/QuatrefoilOrnament';
import { OPENING_HOURS, RESTAURANT_INFO } from '../data/restaurant';
import type { Translations } from '../i18n/translations';
import type { InquiryType, Locale } from '../types/restaurant';

interface ContactSectionProps {
  locale: Locale;
  t: Translations;
  selectedInquiryType: InquiryType;
  onInquiryTypeChange: (type: InquiryType) => void;
}

export function ContactSection({
  locale,
  t,
  selectedInquiryType,
  onInquiryTypeChange,
}: ContactSectionProps) {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section
      id="contact"
      className="border-t border-sandstone-deep bg-sandstone/50 py-20 text-ink sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-bronze">
            <QuatrefoilOrnament className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase">
              {t.contact.eyebrow}
            </span>
          </div>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-ink sm:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Opening Hours + Contacts + Map */}
          <div className="space-y-6 lg:col-span-5">
            {/* Opening Hours Card */}
            <div className="rounded-2xl border border-gold/25 bg-obsidian p-6 text-ivory shadow-xl sm:p-7">
              <div className="flex items-center gap-2.5 text-gold">
                <Clock className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-editorial text-2xl font-semibold text-ivory">
                  {t.contact.hoursTitle}
                </h3>
              </div>

              <dl className="mt-5 divide-y divide-gold/15">
                {OPENING_HOURS.map((row) => (
                  <div key={row.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-sm font-semibold text-ivory">
                        {row.days[locale]}
                      </dt>
                      <dd className="text-right text-sm">
                        {row.closed ? (
                          <span className="font-medium text-ivory/60">
                            {t.contact.closedLabel}
                          </span>
                        ) : (
                          <div className="space-y-0.5 tabular-price">
                            {row.lunch && (
                              <span className="block text-ivory/90">
                                {row.lunch}
                              </span>
                            )}
                            {row.evening && (
                              <span className="block font-semibold text-gold">
                                {row.evening}
                              </span>
                            )}
                          </div>
                        )}
                      </dd>
                    </div>
                    {row.note && (
                      <p className="mt-1 text-xs text-ivory/65">
                        {row.note[locale]}
                      </p>
                    )}
                  </div>
                ))}
              </dl>

              <p className="mt-5 border-t border-gold/15 pt-4 text-xs leading-relaxed text-ivory/70">
                {t.contact.holidaysNote}
              </p>
            </div>

            {/* Direct Contacts Card */}
            <div className="rounded-2xl border border-sandstone-deep bg-white p-6 shadow-xs sm:p-7">
              <h3 className="font-editorial text-2xl font-semibold text-ink">
                {t.contact.directTitle}
              </h3>

              <div className="mt-5 space-y-4">
                <a
                  href={RESTAURANT_INFO.phoneMain.href}
                  className="flex items-start gap-3.5 rounded-xl border border-sandstone-deep bg-ivory/70 p-4 transition-colors hover:border-crimson"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-crimson" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-bronze uppercase">
                      {t.contact.mainPhoneTitle}
                    </p>
                    <p className="mt-0.5 text-base font-bold text-ink">
                      {RESTAURANT_INFO.phoneMain.display}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {t.contact.mainPhoneSub}
                    </p>
                  </div>
                </a>

                <a
                  href={RESTAURANT_INFO.phoneEvents.href}
                  className="flex items-start gap-3.5 rounded-xl border border-sandstone-deep bg-ivory/70 p-4 transition-colors hover:border-crimson"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-bronze" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-bronze uppercase">
                      {t.contact.eventsPhoneTitle}
                    </p>
                    <p className="mt-0.5 text-base font-bold text-ink">
                      {RESTAURANT_INFO.phoneEvents.display}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {t.contact.eventsPhoneSub}
                    </p>
                  </div>
                </a>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="flex items-center gap-2.5 rounded-xl border border-sandstone-deep bg-ivory/70 px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-crimson"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                    <span className="truncate">{RESTAURANT_INFO.email}</span>
                  </a>

                  <a
                    href={RESTAURANT_INFO.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border border-sandstone-deep bg-ivory/70 px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-crimson"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
                    <span className="truncate">
                      {RESTAURANT_INFO.social.instagramHandle}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form + Location / Privacy-first Map */}
          <div className="space-y-6 lg:col-span-7">
            <InquiryForm
              locale={locale}
              t={t}
              selectedType={selectedInquiryType}
              onTypeChange={onInquiryTypeChange}
            />

            {/* Location & Parking + Opt-in Map Embed */}
            <div className="overflow-hidden rounded-2xl border border-sandstone-deep bg-white shadow-xs">
              <div className="p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex items-center gap-2 text-crimson">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                      <h3 className="font-editorial text-2xl font-semibold text-ink">
                        {t.contact.addressTitle}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm font-medium text-ink">
                      {RESTAURANT_INFO.address.full}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-sandstone px-3.5 py-1 text-xs font-semibold text-bronze">
                      <Car className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                      <span>{t.contact.parkingBadge}</span>
                    </p>
                  </div>

                  <a
                    href={RESTAURANT_INFO.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-ivory uppercase transition-colors hover:bg-crimson"
                  >
                    <span>{t.contact.openMapsCta}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {mapLoaded ? (
                <div className="h-64 w-full border-t border-sandstone-deep">
                  <iframe
                    title="Éléphant Rouge Luxembourg — Google Maps"
                    src={RESTAURANT_INFO.address.googleMapsEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 border-t border-sandstone-deep bg-ivory/80 px-6 py-8 text-center">
                  <Map className="h-7 w-7 text-bronze" aria-hidden="true" />
                  <p className="max-w-md text-xs leading-relaxed text-ink-muted">
                    {t.contact.mapPrivacyNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-bronze/40 bg-white px-5 py-2 text-xs font-semibold tracking-[0.12em] text-ink uppercase transition-colors hover:border-crimson hover:text-crimson"
                  >
                    <span>{t.contact.loadMapCta}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
