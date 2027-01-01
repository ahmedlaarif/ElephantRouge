import type { AllergenCode, GalleryFilterId, InquiryType, Locale } from '../types/restaurant';

export interface Translations {
  skipToContent: string;
  nav: {
    home: string;
    cuisine: string;
    menu: string;
    events: string;
    gallery: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaMenu: string;
    ctaReserve: string;
    halalBadge: string;
    quickHoursLabel: string;
    quickHoursValue: string;
    quickParkingLabel: string;
    quickParkingValue: string;
    quickTakeAwayLabel: string;
    quickTakeAwayValue: string;
  };
  story: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraph1: string;
    paragraph2: string;
    buffetHighlightTitle: string;
    buffetHighlightText: string;
    terraceBadge: string;
    pillars: {
      moroccan: { title: string; subtitle: string; description: string };
      thai: { title: string; subtitle: string; description: string };
      european: { title: string; subtitle: string; description: string };
    };
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    takeAwayBannerTitle: string;
    takeAwayBannerText: string;
    takeAwayBannerCta: string;
    filterAll: string;
    filterTakeAwayOnly: string;
    dineInLabel: string;
    takeAwayLabel: string;
    takeAwayExclusive: string;
    allergenToggleShow: string;
    allergenToggleHide: string;
    allergenDisclaimer: string;
    allergensTitle: string;
    weeklyMenuNote: string;
    weeklyMenuLink: string;
    emptyTakeAway: string;
    allergens: Record<AllergenCode, string>;
  };
  events: {
    eyebrow: string;
    title: string;
    subtitle: string;
    weekendTitle: string;
    weekendSchedule: string;
    weekendDescription: string;
    weekendTags: readonly string[];
    weekendPhoneLabel: string;
    weekendInstagramCta: string;
    privateTitle: string;
    privateSubtitle: string;
    privateDescription: string;
    privateOccasions: readonly string[];
    privateCta: string;
    bbqNote: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<GalleryFilterId, string>;
    openPhoto: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hoursTitle: string;
    lunchLabel: string;
    eveningLabel: string;
    closedLabel: string;
    holidaysNote: string;
    directTitle: string;
    mainPhoneTitle: string;
    mainPhoneSub: string;
    eventsPhoneTitle: string;
    eventsPhoneSub: string;
    emailTitle: string;
    addressTitle: string;
    parkingBadge: string;
    openMapsCta: string;
    loadMapCta: string;
    mapPrivacyNote: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      type: string;
      date: string;
      guests: string;
      guestsPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    inquiryTypes: Record<InquiryType, string>;
    submitCta: string;
    confirmationTitle: string;
    confirmationText: string;
    openEmailClient: string;
    resetForm: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    followTitle: string;
    legalLink: string;
    privacyLink: string;
    rights: string;
  };
  legalModal: {
    title: string;
    close: string;
    publisherTitle: string;
    publisherBody: string;
    privacyTitle: string;
    privacyBody: string;
    allergensTitle: string;
    allergensBody: string;
  };
}

export const translations: Record<Locale, Translations> = {
  fr: {
    skipToContent: 'Aller au contenu principal',
    nav: {
      home: 'Accueil',
      cuisine: 'Notre Cuisine',
      menu: 'La Carte',
      events: 'Événements & Privatisation',
      gallery: 'Galerie',
      contact: 'Contact',
      cta: 'Réserver / Commander',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      languageLabel: 'Changer de langue',
    },
    hero: {
      eyebrow: 'Luxembourg · Kalchesbruck · Cuisine Halal',
      titleLine1: 'L’Élégance Orientale,',
      titleLine2: 'au Cœur du Luxembourg',
      subtitle:
        'Une table chaleureuse mêlant cuisine marocaine, européenne et thaïlandaise : buffet à volonté le midi, spécialités orientales, cocktails et soirées festives du week-end.',
      ctaMenu: 'Découvrir la Carte',
      ctaReserve: 'Réserver / Appeler',
      halalBadge: 'Cuisine Halal & Cocktails',
      quickHoursLabel: 'Horaires',
      quickHoursValue: 'Lun–Ven 11h30–14h00 · Ven & Sam 18h30–01h00',
      quickParkingLabel: 'Accès & Confort',
      quickParkingValue: 'Parking gratuit (Entreprise Maroldt) & Terrasse',
      quickTakeAwayLabel: 'Take-Away Midi',
      quickTakeAwayValue: 'Commande par téléphone avant 11h00',
    },
    story: {
      eyebrow: 'Notre Maison',
      title: 'Trois Horizons Culinaires, Une Hospitalité Sincère',
      lead:
        'À l’Éléphant Rouge, la générosité des grandes tables marocaines rencontre le raffinement européen et la fraîcheur parfumée de la cuisine thaïlandaise.',
      paragraph1:
        'Situé au 2a Rue Kalchesbruck à Luxembourg, notre café-restaurant vous accueille dès midi dans une atmosphère lumineuse ponctuée de lanternes marocaines en laiton, de végétation suspendue et d’une agréable terrasse extérieure aux beaux jours.',
      paragraph2:
        'Du lundi au vendredi midi, savourez nos plats du jour, notre buffet complet thaïlandais et européen composé de produits frais, ou emportez votre déjeuner. Les vendredis et samedis soir, la salle s’anime autour de nos tajines, couscous, cocktails et soirées orientales.',
      buffetHighlightTitle: 'Buffet à Volonté du Midi',
      buffetHighlightText:
        'Buffet complet Thaïlandais, Européen & Salades (19,50 €) ou Buffet de Salades (12,80 €), préparés chaque jour avec des produits frais.',
      terraceBadge: 'Terrasse & Open-Air BBQ le vendredi en saison',
      pillars: {
        moroccan: {
          title: 'Marocaine & Orientale',
          subtitle: 'Tajines, Couscous & Pastilla',
          description:
            'Harira maison, pastilla au poulet aux amandes et cannelle, couscous royal et tajine de souris d’agneau aux pruneaux, servis dans les règles de l’art.',
        },
        thai: {
          title: 'Thaïlandaise & Buffet',
          subtitle: 'Fraîcheur & Épices Douces',
          description:
            'Buffet thaïlandais et européen à volonté le midi, nems croustillants, brochettes satay et bamis sautés disponibles à emporter.',
        },
        european: {
          title: 'Européenne & Grillades',
          subtitle: 'Convivialité & Classiques',
          description:
            'Tagliata de bœuf, mixte de grillades, saumon au miel et sésame, pâtes fraîches, burgers généreux et tapas à partager.',
        },
      },
    },
    menu: {
      eyebrow: 'La Carte & Take-Away',
      title: 'Saveurs Vérifiées, Sur Place ou à Emporter',
      subtitle:
        'Tous nos plats existent à emporter avec des tarifs dédiés le midi. Les spécialités orientales à emporter sont disponibles vendredi midi et soir ainsi que samedi soir.',
      takeAwayBannerTitle: 'Commandes Take-Away par téléphone avant 11h00',
      takeAwayBannerText:
        'Retrait dès 11h30 au 2a Rue Kalchesbruck — Plats du jour (12,00 €), plats thaï, sandwichs, wraps, tacos, burgers et pâtes.',
      takeAwayBannerCta: 'Commander : +352 24 52 77 12',
      filterAll: 'Toute la carte',
      filterTakeAwayOnly: 'À emporter uniquement',
      dineInLabel: 'Sur place',
      takeAwayLabel: 'À emporter',
      takeAwayExclusive: 'Take-Away',
      allergenToggleShow: 'Afficher le guide des allergènes',
      allergenToggleHide: 'Masquer le guide des allergènes',
      allergenDisclaimer:
        'Les numéros entre parenthèses indiquent les allergènes signalés sur notre carte officielle. La liste complète des allergènes est disponible auprès de notre personnel.',
      allergensTitle: 'Guide des allergènes (UE)',
      weeklyMenuNote: 'Retrouvez également nos suggestions de la semaine sur',
      weeklyMenuLink: 'Gastronomie.lu',
      emptyTakeAway: 'Aucun plat exclusivement à emporter dans cette catégorie.',
      allergens: {
        1: 'Gluten',
        2: 'Crustacés',
        3: 'Œufs',
        4: 'Poissons',
        5: 'Arachides',
        7: 'Lait',
        8: 'Fruits à coque',
        11: 'Graines de sésame',
      },
    },
    events: {
      eyebrow: 'Soirées & Privatisation',
      title: 'Les Nuits de l’Éléphant Rouge & Vos Événements Privés',
      subtitle:
        'Chaque week-end, notre salle se transforme pour célébrer la musique et la gastronomie orientale. En semaine comme le week-end, nous privatisons également notre espace sur mesure.',
      weekendTitle: 'Soirées Orientales & Live Music',
      weekendSchedule: 'Vendredi & Samedi · 18h30 – 01h00',
      weekendDescription:
        'Buffets orientaux festifs, soirées tagine, DJ sets, musique live chaâbi, danse orientale, défilés caftan et soirées à thème (Iftar Ramadan, galas et soirées entre amis).',
      weekendTags: [
        'DJ & Live Music',
        'Buffet Oriental',
        'Danse Orientale',
        'Cocktails & Mocktails',
        'Iftar Ramadan',
      ],
      weekendPhoneLabel: 'Réservations soirées',
      weekendInstagramCta: 'Voir les prochaines dates sur @elephant_rouge.lu',
      privateTitle: 'Privatisation, Banquets & Repas d’Affaires',
      privateSubtitle: 'Sur demande — y compris en soirée du lundi au jeudi',
      privateDescription:
        'Notre équipe conçoit avec vous un menu personnalisé (oriental, européen ou buffet) pour accueillir vos convives dans un cadre chaleureux avec parking gratuit.',
      privateOccasions: [
        'Mariages & Fiançailles',
        'Baptêmes & Communions',
        'Banquets & Anniversaires',
        'Déjeuners & Menus d’Affaires',
        'Soirées Privées sur Mesure',
      ],
      privateCta: 'Demander un devis de privatisation',
      bbqNote: 'Aux beaux jours : profitez de notre terrasse extérieure et de l’Open-Air BBQ chaque vendredi (selon météo).',
    },
    gallery: {
      eyebrow: 'L’Atmosphère',
      title: 'Un Écrin Chaleureux entre Laiton, Velours et Terrasse',
      subtitle:
        'Découvrez la salle principale, notre bar aux lanternes marocaines, l’espace buffet et notre terrasse arborée à Luxembourg.',
      filters: {
        all: 'Toutes les photos',
        dining: 'Salle & Ambiance',
        bar: 'Bar & Lanternes',
        'terrace-buffet': 'Buffet & Terrasse',
      },
      openPhoto: 'Agrandir la photo',
      closeLightbox: 'Fermer la galerie',
      prevPhoto: 'Photo précédente',
      nextPhoto: 'Photo suivante',
    },
    contact: {
      eyebrow: 'Accès, Horaires & Réservations',
      title: 'Nous Trouver & Réserver Votre Table',
      subtitle:
        'Pour un déjeuner rapide, une commande à emporter avant 11h00, une soirée du week-end ou un événement privé, contactez directement notre équipe.',
      hoursTitle: 'Horaires d’Ouverture',
      lunchLabel: 'Midi',
      eveningLabel: 'Soir',
      closedLabel: 'Fermé',
      holidaysNote: 'Fermé les dimanches et jours fériés. Ouverture en soirée du lundi au jeudi possible sur réservation pour groupes et événements privés.',
      directTitle: 'Contacts Directs',
      mainPhoneTitle: 'Restaurant & Take-Away',
      mainPhoneSub: 'Commandes à emporter avant 11h00 (retrait dès 11h30)',
      eventsPhoneTitle: 'Soirées & Événements Week-End',
      eventsPhoneSub: 'Réservations soirées orientales (Vendredi & Samedi)',
      emailTitle: 'E-mail & Privatisation',
      addressTitle: 'Adresse & Parking',
      parkingBadge: 'Parking gratuit — Entreprise Maroldt',
      openMapsCta: 'Ouvrir dans Google Maps',
      loadMapCta: 'Afficher la carte interactive',
      mapPrivacyNote: 'Par respect de votre vie privée, la carte Google Maps ne se charge qu’à votre demande.',
      formTitle: 'Demande de Réservation ou Privatisation',
      formSubtitle:
        'Remplissez ce formulaire sécurisé pour préparer votre demande vers info@elephantrouge.lu, ou appelez-nous directement pour une confirmation immédiate.',
      fields: {
        name: 'Nom complet',
        namePlaceholder: 'Votre nom et prénom',
        email: 'Adresse e-mail',
        emailPlaceholder: 'vous@exemple.lu',
        phone: 'Téléphone (optionnel)',
        phonePlaceholder: '+352 ...',
        type: 'Type de demande',
        date: 'Date souhaitée (optionnel)',
        guests: 'Nombre de convives',
        guestsPlaceholder: 'Ex. 6 ou 40',
        message: 'Votre message',
        messagePlaceholder: 'Précisez l’horaire souhaité, vos préférences culinaires ou le type d’événement...',
      },
      inquiryTypes: {
        table: 'Réservation de table',
        privatisation: 'Privatisation / Soirée privée',
        banquet: 'Mariage, Baptême ou Banquet',
        business: 'Menu d’affaires / Groupe midi',
      },
      submitCta: 'Préparer ma demande',
      confirmationTitle: 'Votre demande est prête',
      confirmationText:
        'Vos informations ont été vérifiées. Cliquez ci-dessous pour ouvrir votre messagerie vers info@elephantrouge.lu ou appelez directement le restaurant.',
      openEmailClient: 'Envoyer via ma messagerie',
      resetForm: 'Modifier la demande',
    },
    footer: {
      tagline:
        'Café-Restaurant à Luxembourg — Cuisine marocaine, européenne et thaïlandaise, buffet à volonté, cocktails et soirées orientales.',
      navTitle: 'Navigation',
      contactTitle: 'Informations',
      followTitle: 'Suivez-Nous',
      legalLink: 'Mentions légales',
      privacyLink: 'Confidentialité',
      rights: 'Tous droits réservés.',
    },
    legalModal: {
      title: 'Mentions Légales & Confidentialité',
      close: 'Fermer',
      publisherTitle: 'Éditeur du site',
      publisherBody:
        'Éléphant Rouge — Café Restaurant · 2a, Rue Kalchesbruck, L-1852 Luxembourg · Téléphone : +352 24 52 77 12 · E-mail : info@elephantrouge.lu.',
      privacyTitle: 'Protection des données (RGPD)',
      privacyBody:
        'Ce site ne dépose aucun cookie publicitaire ni traceur tiers par défaut. Le formulaire de demande valide vos données localement dans votre navigateur afin de préparer votre message e-mail sans stockage sur un serveur externe. La carte Google Maps n’est chargée qu’après votre action explicite.',
      allergensTitle: 'Tarifs & Allergènes',
      allergensBody:
        'Les tarifs affichés sont indicatifs et issus de la carte officielle du restaurant (TTC en euros). Les plats du jour et soirées spéciales peuvent varier selon la saison et les disponibilités. Pour toute allergie sévère, merci de consulter notre personnel avant de commander.',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      cuisine: 'Our Cuisine',
      menu: 'Menu',
      events: 'Events & Private Dining',
      gallery: 'Gallery',
      contact: 'Contact',
      cta: 'Book / Order',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Switch language',
    },
    hero: {
      eyebrow: 'Luxembourg · Kalchesbruck · Halal Kitchen',
      titleLine1: 'Moroccan Warmth,',
      titleLine2: 'Modern Luxembourg Dining',
      subtitle:
        'A vibrant culinary destination blending Moroccan, European & Thai flavors: fresh lunch buffets, signature tagines & couscous, handcrafted cocktails, and lively weekend oriental nights.',
      ctaMenu: 'Explore the Menu',
      ctaReserve: 'Book / Call Now',
      halalBadge: 'Halal Food & Cocktails',
      quickHoursLabel: 'Opening Hours',
      quickHoursValue: 'Mon–Fri 11:30–14:00 · Fri & Sat 18:30–01:00',
      quickParkingLabel: 'Parking & Terrace',
      quickParkingValue: 'Free parking (Entreprise Maroldt) & Outdoor Terrace',
      quickTakeAwayLabel: 'Lunch Take-Away',
      quickTakeAwayValue: 'Phone orders before 11:00 AM',
    },
    story: {
      eyebrow: 'Our Story',
      title: 'Three Culinary Worlds, One Welcoming Table',
      lead:
        'At Éléphant Rouge, the generosity of authentic Moroccan hospitality meets European comfort classics and aromatic Thai cuisine.',
      paragraph1:
        'Located at 2a Rue Kalchesbruck in Luxembourg, our café-restaurant welcomes you into a glowing interior adorned with brass Moroccan lanterns, hanging greenery, and an inviting outdoor terrace during warmer months.',
      paragraph2:
        'From Monday to Friday lunchtime, enjoy our daily specials, our all-you-can-eat Thai & European buffet prepared with fresh ingredients, or convenient take-away. On Friday and Saturday evenings, the dining room comes alive with tagines, couscous, cocktails, and oriental nights.',
      buffetHighlightTitle: 'Lunch All-You-Can-Eat Buffet',
      buffetHighlightText:
        'Full Thai, European & Salad Buffet (€19.50) or Salad Buffet (€12.80), freshly prepared every weekday for lunch.',
      terraceBadge: 'Sunny Terrace & Friday Open-Air BBQ in season',
      pillars: {
        moroccan: {
          title: 'Moroccan & Oriental',
          subtitle: 'Tagines, Couscous & Pastilla',
          description:
            'Traditional harira soup, chicken pastilla with almonds and cinnamon, royal couscous, and slow-braised lamb shank tagine with prunes.',
        },
        thai: {
          title: 'Thai & Lunch Buffet',
          subtitle: 'Fresh & Aromatic',
          description:
            'All-you-can-eat Thai & European lunch buffet, crispy vegetable spring rolls, chicken satay skewers, and stir-fried bami available for take-away.',
        },
        european: {
          title: 'European & Grill',
          subtitle: 'Timeless Favorites',
          description:
            'Beef tagliata, mixed grill platters, honey-sesame salmon, fresh pasta, hearty burgers, and sharing tapas.',
        },
      },
    },
    menu: {
      eyebrow: 'Menu & Take-Away',
      title: 'Verified Dishes, Dine-In or Take-Away',
      subtitle:
        'Every dish is available for take-away with dedicated lunchtime pricing. Oriental take-away specialties are available Friday lunch & evening and Saturday evening.',
      takeAwayBannerTitle: 'Take-Away phone orders before 11:00 AM',
      takeAwayBannerText:
        'Pickup starting at 11:30 AM at 2a Rue Kalchesbruck — Daily dish (€12.00), Thai dishes, sandwiches, wraps, tacos, burgers & pasta.',
      takeAwayBannerCta: 'Order: +352 24 52 77 12',
      filterAll: 'Full Menu',
      filterTakeAwayOnly: 'Take-Away Only',
      dineInLabel: 'Dine-in',
      takeAwayLabel: 'Take-away',
      takeAwayExclusive: 'Take-Away',
      allergenToggleShow: 'Show allergen guide',
      allergenToggleHide: 'Hide allergen guide',
      allergenDisclaimer:
        'Numbers in parentheses reflect the verified allergen codes from our official menu. Full allergen information is available upon request from our staff.',
      allergensTitle: 'EU Allergen Reference',
      weeklyMenuNote: 'View our weekly lunch specials on',
      weeklyMenuLink: 'Gastronomie.lu',
      emptyTakeAway: 'No take-away-exclusive items in this category.',
      allergens: {
        1: 'Gluten',
        2: 'Crustaceans',
        3: 'Eggs',
        4: 'Fish',
        5: 'Peanuts',
        7: 'Dairy / Milk',
        8: 'Tree Nuts',
        11: 'Sesame Seeds',
      },
    },
    events: {
      eyebrow: 'Events & Private Dining',
      title: 'Weekend Oriental Nights & Bespoke Private Gatherings',
      subtitle:
        'Every weekend, our dining room celebrates oriental music, dance, and festive dining. Throughout the week, we also host tailor-made private events and corporate lunches.',
      weekendTitle: 'Weekend Oriental Nights & DJ',
      weekendSchedule: 'Friday & Saturday · 18:30 – 01:00',
      weekendDescription:
        'Festive oriental buffets, tagine nights, live DJ sets, chaâbi music, belly dance performances, caftan shows, and special evenings (Ramadan Iftar, galas & friends’ nights).',
      weekendTags: [
        'DJ & Live Music',
        'Oriental Buffet',
        'Belly Dance',
        'Cocktails & Mocktails',
        'Ramadan Iftar',
      ],
      weekendPhoneLabel: 'Weekend event bookings',
      weekendInstagramCta: 'See upcoming dates on @elephant_rouge.lu',
      privateTitle: 'Private Events, Banquets & Business Dining',
      privateSubtitle: 'On request — including Mon–Thu evenings for private groups',
      privateDescription:
        'Our team crafts custom Moroccan, European, or buffet menus tailored to your celebration or business gathering, complete with free on-site parking.',
      privateOccasions: [
        'Weddings & Engagements',
        'Baptisms & Communions',
        'Banquets & Birthdays',
        'Business Lunches & Corporate Menus',
        'Bespoke Private Evenings',
      ],
      privateCta: 'Request a Private Event Quote',
      bbqNote: 'In warm weather: enjoy our outdoor terrace and Friday Open-Air BBQ (weather permitting).',
    },
    gallery: {
      eyebrow: 'The Atmosphere',
      title: 'Brass Lanterns, Warm Wood & Garden Terrace',
      subtitle:
        'Step inside our Luxembourg dining room, Moroccan-lantern cocktail bar, lunch buffet station, and leafy outdoor terrace.',
      filters: {
        all: 'All Photos',
        dining: 'Dining Room',
        bar: 'Bar & Lanterns',
        'terrace-buffet': 'Buffet & Terrace',
      },
      openPhoto: 'Enlarge photo',
      closeLightbox: 'Close gallery',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    contact: {
      eyebrow: 'Location, Hours & Reservations',
      title: 'Visit Us & Reserve Your Table',
      subtitle:
        'For weekday lunches, take-away orders before 11:00 AM, weekend oriental nights, or private events, reach out directly to our team.',
      hoursTitle: 'Opening Hours',
      lunchLabel: 'Lunch',
      eveningLabel: 'Evening',
      closedLabel: 'Closed',
      holidaysNote: 'Closed on Sundays and public holidays. Monday–Thursday evenings available upon private group or event reservation.',
      directTitle: 'Direct Contacts',
      mainPhoneTitle: 'Restaurant & Take-Away',
      mainPhoneSub: 'Take-away phone orders before 11:00 AM (pickup from 11:30)',
      eventsPhoneTitle: 'Weekend Events & Nights',
      eventsPhoneSub: 'Oriental evening reservations (Friday & Saturday)',
      emailTitle: 'Email & Private Events',
      addressTitle: 'Address & Parking',
      parkingBadge: 'Free parking — Entreprise Maroldt',
      openMapsCta: 'Open in Google Maps',
      loadMapCta: 'Load interactive map',
      mapPrivacyNote: 'To protect your privacy, Google Maps only loads when you click to view it.',
      formTitle: 'Table or Private Event Inquiry',
      formSubtitle:
        'Complete this form to compose a structured inquiry to info@elephantrouge.lu, or call us directly for immediate confirmation.',
      fields: {
        name: 'Full name',
        namePlaceholder: 'Your full name',
        email: 'Email address',
        emailPlaceholder: 'you@example.lu',
        phone: 'Phone (optional)',
        phonePlaceholder: '+352 ...',
        type: 'Inquiry type',
        date: 'Preferred date (optional)',
        guests: 'Number of guests',
        guestsPlaceholder: 'e.g. 6 or 40',
        message: 'Message',
        messagePlaceholder: 'Share your preferred time, dietary notes, or event details...',
      },
      inquiryTypes: {
        table: 'Table reservation',
        privatisation: 'Private dining / Full venue buyout',
        banquet: 'Wedding, Baptism or Banquet',
        business: 'Business lunch / Corporate group',
      },
      submitCta: 'Prepare Inquiry',
      confirmationTitle: 'Your inquiry is ready',
      confirmationText:
        'Your details have been validated. Click below to open your email client addressed to info@elephantrouge.lu, or call the restaurant directly.',
      openEmailClient: 'Send via Email Client',
      resetForm: 'Edit inquiry',
    },
    footer: {
      tagline:
        'Café-Restaurant in Luxembourg — Moroccan, European & Thai cuisine, lunch buffet, cocktails, and festive weekend oriental nights.',
      navTitle: 'Navigation',
      contactTitle: 'Details',
      followTitle: 'Follow Us',
      legalLink: 'Legal Notice',
      privacyLink: 'Privacy Policy',
      rights: 'All rights reserved.',
    },
    legalModal: {
      title: 'Legal Notice & Privacy',
      close: 'Close',
      publisherTitle: 'Publisher',
      publisherBody:
        'Éléphant Rouge — Café Restaurant · 2a, Rue Kalchesbruck, L-1852 Luxembourg · Phone: +352 24 52 77 12 · Email: info@elephantrouge.lu.',
      privacyTitle: 'Privacy & GDPR',
      privacyBody:
        'This website sets no advertising cookies or third-party trackers by default. Form inputs are validated locally in your browser to compose an email draft without storing data on an external server. Google Maps only loads upon explicit user interaction.',
      allergensTitle: 'Pricing & Allergens',
      allergensBody:
        'Displayed prices reflect the restaurant’s official menu (EUR, taxes included). Weekly specials and weekend events may vary by season and availability. Please inform our staff of any severe food allergies before ordering.',
    },
  },
};
