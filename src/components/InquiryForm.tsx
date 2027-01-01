import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import type { Translations } from '../i18n/translations';
import type { InquiryFormData, InquiryType, Locale } from '../types/restaurant';
import {
  buildSafeMailtoUrl,
  validateInquiryForm,
  type ValidationErrors,
} from '../utils/sanitize';

interface InquiryFormProps {
  locale: Locale;
  t: Translations;
  selectedType: InquiryType;
  onTypeChange: (type: InquiryType) => void;
}

const INITIAL_DATA: Omit<InquiryFormData, 'type'> = {
  name: '',
  email: '',
  phone: '',
  date: '',
  guests: '',
  message: '',
  website: '',
};

export function InquiryForm({
  locale,
  t,
  selectedType,
  onTypeChange,
}: InquiryFormProps) {
  const [fields, setFields] = useState(INITIAL_DATA);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fullData: InquiryFormData = {
      ...fields,
      type: selectedType,
    };

    const result = validateInquiryForm(fullData, locale);

    if (result.isBot) {
      // Silently ignore automated bot submissions without revealing honeypot
      setPreparedMailto(null);
      return;
    }

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const typeLabel = t.contact.inquiryTypes[selectedType];
    const mailtoUrl = buildSafeMailtoUrl(
      RESTAURANT_INFO.email,
      fullData,
      typeLabel,
      locale,
    );
    setPreparedMailto(mailtoUrl);
  };

  if (preparedMailto) {
    return (
      <div className="rounded-2xl border border-gold/30 bg-espresso p-6 text-ivory shadow-xl sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-gold"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-editorial text-2xl font-semibold text-ivory">
              {t.contact.confirmationTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory/80">
              {t.contact.confirmationText}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={preparedMailto}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-crimson px-6 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-crimson-deep"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{t.contact.openEmailClient}</span>
          </a>
          <a
            href={RESTAURANT_INFO.phoneMain.href}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-gold uppercase transition-colors hover:bg-gold/10"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{RESTAURANT_INFO.phoneMain.display}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setPreparedMailto(null)}
          className="mt-4 cursor-pointer text-xs font-medium tracking-wider text-ivory/70 underline underline-offset-4 transition-colors hover:text-gold"
        >
          {t.contact.resetForm}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-sandstone-deep bg-white p-6 shadow-sm sm:p-8"
    >
      <h3 className="font-editorial text-2xl font-semibold text-ink sm:text-3xl">
        {t.contact.formTitle}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        {t.contact.formSubtitle}
      </p>

      {/* Anti-spam honeypot — invisible to humans */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={(e) => setFields((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            {t.contact.fields.name} *
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder={t.contact.fields.namePlaceholder}
            value={fields.name}
            onChange={(e) => setFields((prev) => ({ ...prev, name: e.target.value }))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
            className="mt-1.5 w-full rounded-xl border border-sandstone-deep bg-ivory/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:bg-white focus:outline-none"
          />
          {errors.name && (
            <p id="inquiry-name-error" className="mt-1 text-xs font-medium text-crimson-deep">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            {t.contact.fields.email} *
          </label>
          <input
            id="inquiry-email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            placeholder={t.contact.fields.emailPlaceholder}
            value={fields.email}
            onChange={(e) => setFields((prev) => ({ ...prev, email: e.target.value }))}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
            className="mt-1.5 w-full rounded-xl border border-sandstone-deep bg-ivory/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p id="inquiry-email-error" className="mt-1 text-xs font-medium text-crimson-deep">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-phone"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            {t.contact.fields.phone}
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            maxLength={30}
            autoComplete="tel"
            placeholder={t.contact.fields.phonePlaceholder}
            value={fields.phone}
            onChange={(e) => setFields((prev) => ({ ...prev, phone: e.target.value }))}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
            className="mt-1.5 w-full rounded-xl border border-sandstone-deep bg-ivory/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:bg-white focus:outline-none"
          />
          {errors.phone && (
            <p id="inquiry-phone-error" className="mt-1 text-xs font-medium text-crimson-deep">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-type"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            {t.contact.fields.type}
          </label>
          <select
            id="inquiry-type"
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value as InquiryType)}
            className="mt-1.5 w-full rounded-xl border border-sandstone-deep bg-ivory/60 px-4 py-2.5 text-sm text-ink focus:border-crimson focus:bg-white focus:outline-none"
          >
            {(Object.keys(t.contact.inquiryTypes) as InquiryType[]).map((key) => (
              <option key={key} value={key}>
                {t.contact.inquiryTypes[key]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="inquiry-date"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            {t.contact.fields.date}
          </label>
          <input
            id="inquiry-date"
            type="date"
            value={fields.date}
            onChange={(e) => setFields((prev) => ({ ...prev, date: e.target.value }))}
            className="mt-1.5 w-full rounded-xl border border-sandstone-deep bg-ivory/60 px-4 py-2.5 text-sm text-ink focus:border-crimson focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-guests"
            className="block text-xs font-semibold tracking-wider text-ink uppercase"
          >
            {t.contact.fields.guests}
          </label>
          <input
            id="inquiry-guests"
            type="number"
            min={1}
            max={300}
            placeholder={t.contact.fields.guestsPlaceholder}
            value={fields.guests}
            onChange={(e) => setFields((prev) => ({ ...prev, guests: e.target.value }))}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? 'inquiry-guests-error' : undefined}
            className="mt-1.5 w-full rounded-xl border border-sandstone-deep bg-ivory/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:bg-white focus:outline-none"
          />
          {errors.guests && (
            <p id="inquiry-guests-error" className="mt-1 text-xs font-medium text-crimson-deep">
              {errors.guests}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="inquiry-message"
          className="block text-xs font-semibold tracking-wider text-ink uppercase"
        >
          {t.contact.fields.message} *
        </label>
        <textarea
          id="inquiry-message"
          rows={4}
          required
          maxLength={1500}
          placeholder={t.contact.fields.messagePlaceholder}
          value={fields.message}
          onChange={(e) => setFields((prev) => ({ ...prev, message: e.target.value }))}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
          className="mt-1.5 w-full rounded-xl border border-sandstone-deep bg-ivory/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-crimson focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p id="inquiry-message-error" className="mt-1 text-xs font-medium text-crimson-deep">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-md shadow-crimson/20 transition-all hover:bg-crimson-deep sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{t.contact.submitCta}</span>
      </button>
    </form>
  );
}
