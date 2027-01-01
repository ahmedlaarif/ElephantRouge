import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { translations } from './i18n/translations';
import { ContactSection } from './sections/ContactSection';
import { EventsSection } from './sections/EventsSection';
import { GallerySection } from './sections/GallerySection';
import { HeroSection } from './sections/HeroSection';
import { MenuSection } from './sections/MenuSection';
import { StorySection } from './sections/StorySection';
import type { InquiryType, Locale } from './types/restaurant';

export function App() {
  const [locale, setLocale] = useState<Locale>('fr');
  const [legalOpen, setLegalOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<InquiryType>('table');

  const t = translations[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleRequestPrivateEvent = () => {
    setInquiryType('privatisation');
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-crimson focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        {t.skipToContent}
      </a>

      <Navbar locale={locale} onLocaleChange={setLocale} t={t} />

      <main id="main-content">
        <HeroSection t={t} />
        <StorySection locale={locale} t={t} />
        <MenuSection locale={locale} t={t} />
        <EventsSection
          locale={locale}
          t={t}
          onRequestPrivateEvent={handleRequestPrivateEvent}
        />
        <GallerySection locale={locale} t={t} />
        <ContactSection
          locale={locale}
          t={t}
          selectedInquiryType={inquiryType}
          onInquiryTypeChange={setInquiryType}
        />
      </main>

      <Footer t={t} onOpenLegal={() => setLegalOpen(true)} />
      <LegalModal open={legalOpen} onClose={() => setLegalOpen(false)} t={t} />
    </div>
  );
}

export default App;
