export type Locale = 'fr' | 'en';

export interface LocalizedText {
  fr: string;
  en: string;
}

export type AllergenCode = 1 | 2 | 3 | 4 | 5 | 7 | 8 | 11;

export type MenuCategoryId =
  | 'oriental'
  | 'thai-buffet'
  | 'starters-tapas'
  | 'mains'
  | 'burgers-wraps-tacos'
  | 'pasta'
  | 'sandwichs-takeaway'
  | 'desserts-drinks';

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  subcategory?: LocalizedText;
  dineInPrice?: string;
  takeAwayPrice?: string;
  takeAwayOnly?: boolean;
  allergens?: readonly AllergenCode[];
  note?: LocalizedText;
  badge?: LocalizedText;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: LocalizedText;
  subtitle: LocalizedText;
  note?: LocalizedText;
  items: readonly MenuItem[];
}

export interface OpeningHourRow {
  id: string;
  days: LocalizedText;
  lunch?: string;
  evening?: string;
  closed?: boolean;
  note?: LocalizedText;
  isWeekendEvent?: boolean;
}

export type GalleryFilterId = 'all' | 'dining' | 'bar' | 'terrace-buffet';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  category: Exclude<GalleryFilterId, 'all'>;
  aspect: 'landscape' | 'portrait';
}

export interface EventHighlight {
  id: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  tags: readonly LocalizedText[];
}

export type InquiryType =
  | 'table'
  | 'privatisation'
  | 'banquet'
  | 'business';

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  type: InquiryType;
  date: string;
  guests: string;
  message: string;
  website: string; // Honeypot field — must stay empty
}
