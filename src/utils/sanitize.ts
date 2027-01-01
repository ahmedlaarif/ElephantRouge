import type { InquiryFormData, Locale } from '../types/restaurant';

const CONTROL_CHARS_REGEX = /[\p{Cc}\p{Cf}]/gu;
const ANGLE_BRACKETS_REGEX = /[<>]/g;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{6,25}$/;

export function sanitizeText(value: string, maxLength = 500): string {
  return value
    .replace(CONTROL_CHARS_REGEX, ' ')
    .replace(ANGLE_BRACKETS_REGEX, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultilineText(value: string, maxLength = 1500): string {
  return value
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) =>
      line
        .replace(CONTROL_CHARS_REGEX, '')
        .replace(ANGLE_BRACKETS_REGEX, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .join('\n')
    .trim()
    .slice(0, maxLength);
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
  guests?: string;
  message?: string;
}

export function validateInquiryForm(
  data: InquiryFormData,
  locale: Locale,
): { valid: boolean; errors: ValidationErrors; isBot: boolean } {
  // Silent honeypot check for automated spam bots
  if (data.website.trim().length > 0) {
    return { valid: false, errors: {}, isBot: true };
  }

  const errors: ValidationErrors = {};
  const name = sanitizeText(data.name, 100);
  const email = sanitizeText(data.email, 160);
  const phone = sanitizeText(data.phone, 30);
  const message = sanitizeMultilineText(data.message, 1500);
  const guestsNum = data.guests ? Number.parseInt(data.guests, 10) : null;

  if (name.length < 2) {
    errors.name =
      locale === 'fr'
        ? 'Veuillez indiquer votre nom complet (minimum 2 caractères).'
        : 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email =
      locale === 'fr'
        ? 'Veuillez saisir une adresse e-mail valide.'
        : 'Please enter a valid email address.';
  }

  if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
    errors.phone =
      locale === 'fr'
        ? 'Veuillez saisir un numéro de téléphone valide.'
        : 'Please enter a valid phone number.';
  }

  if (
    guestsNum !== null &&
    (Number.isNaN(guestsNum) || guestsNum < 1 || guestsNum > 300)
  ) {
    errors.guests =
      locale === 'fr'
        ? 'Veuillez indiquer un nombre de convives entre 1 et 300.'
        : 'Please enter a guest count between 1 and 300.';
  }

  if (message.length < 10) {
    errors.message =
      locale === 'fr'
        ? 'Veuillez préciser votre demande (minimum 10 caractères).'
        : 'Please share a few details about your request (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    isBot: false,
  };
}

export function buildSafeMailtoUrl(
  recipient: string,
  data: InquiryFormData,
  typeLabel: string,
  locale: Locale,
): string {
  const name = sanitizeText(data.name, 100);
  const email = sanitizeText(data.email, 160);
  const phone = sanitizeText(data.phone, 30) || (locale === 'fr' ? 'Non précisé' : 'Not provided');
  const date = sanitizeText(data.date, 30) || (locale === 'fr' ? 'À convenir' : 'Flexible');
  const guests = sanitizeText(data.guests, 10) || (locale === 'fr' ? 'À préciser' : 'TBD');
  const message = sanitizeMultilineText(data.message, 1200);

  const subject =
    locale === 'fr'
      ? `[Éléphant Rouge] Demande : ${typeLabel} — ${name}`
      : `[Éléphant Rouge] Inquiry: ${typeLabel} — ${name}`;

  const bodyLines =
    locale === 'fr'
      ? [
          `Objet : ${typeLabel}`,
          `Nom : ${name}`,
          `E-mail : ${email}`,
          `Téléphone : ${phone}`,
          `Date souhaitée : ${date}`,
          `Nombre de convives : ${guests}`,
          '',
          'Message :',
          message,
        ]
      : [
          `Subject: ${typeLabel}`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Preferred date: ${date}`,
          `Number of guests: ${guests}`,
          '',
          'Message:',
          message,
        ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });

  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
}
