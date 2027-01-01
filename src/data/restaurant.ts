import logoMark from '../assets/logo-mark.webp';
import heroDining from '../assets/hero-dining.webp';
import diningRoomWide from '../assets/gallery/dining-room-wide.webp';
import moroccanLanternsBar from '../assets/gallery/moroccan-lanterns-bar.webp';
import terracePatio from '../assets/gallery/terrace-patio.webp';
import barStoolsLanterns from '../assets/gallery/bar-stools-lanterns.webp';
import diningVinesWindows from '../assets/gallery/dining-vines-windows.webp';
import diningWindowPerspective from '../assets/gallery/dining-window-perspective.webp';
import buffetStation from '../assets/gallery/buffet-station.webp';
import barCounterFull from '../assets/gallery/bar-counter-full.webp';
import banquetteElephantArt from '../assets/gallery/banquette-elephant-art.webp';
import goldElephantLanterns from '../assets/gallery/gold-elephant-lanterns.webp';
import terraceGardenElephant from '../assets/gallery/terrace-garden-elephant.webp';
import terraceTableSetting from '../assets/gallery/terrace-table-setting.webp';

import type {
  AllergenCode,
  GalleryPhoto,
  MenuCategory,
  OpeningHourRow,
} from '../types/restaurant';

export const BRAND_ASSETS = {
  logoMark,
  heroDining,
  storyPrimary: moroccanLanternsBar,
  storySecondary: goldElephantLanterns,
  buffetPreview: buffetStation,
  eventsFeature: barStoolsLanterns,
  terracePreview: terraceGardenElephant,
} as const;

export const RESTAURANT_INFO = {
  name: 'Éléphant Rouge',
  fullName: 'Éléphant Rouge — Café Restaurant',
  address: {
    street: '2a, Rue Kalchesbruck',
    postalCode: 'L-1852',
    city: 'Luxembourg',
    country: 'Luxembourg',
    full: '2a, Rue Kalchesbruck, L-1852 Luxembourg',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=2a+Rue+Kalchesbruck+L-1852+Luxembourg',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=2a+Rue+Kalchesbruck,+L-1852+Luxembourg&output=embed',
  },
  phoneMain: {
    display: '+352 24 52 77 12',
    href: 'tel:+35224527712',
  },
  phoneEvents: {
    display: '+352 661 53 76 52',
    href: 'tel:+352661537652',
  },
  email: 'info@elephantrouge.lu',
  parking: {
    fr: 'Parking gratuit (Entreprise Maroldt)',
    en: 'Free parking (Entreprise Maroldt)',
  },
  social: {
    instagramHandle: '@elephant_rouge.lu',
    instagramUrl: 'https://www.instagram.com/elephant_rouge.lu',
    facebookUrl: 'https://www.facebook.com/elephantrouge',
    gastronomieUrl:
      'https://www.gastronomie.lu/lelephant-rouge-luxembourg#menu_du_jour',
  },
  takeAwayCutoff: '11:00',
  takeAwayPickup: '11:30',
} as const;

export const OPENING_HOURS: readonly OpeningHourRow[] = [
  {
    id: 'mon-thu',
    days: { fr: 'Lundi – Jeudi', en: 'Monday – Thursday' },
    lunch: '11:30 – 14:00',
    note: {
      fr: 'Soir : sur réservation groupes & événements privés',
      en: 'Evening: open on request for private groups & events',
    },
  },
  {
    id: 'friday',
    days: { fr: 'Vendredi', en: 'Friday' },
    lunch: '11:30 – 14:00',
    evening: '18:30 – 01:00',
    note: {
      fr: 'Soirées spéciales · Open-Air BBQ en saison',
      en: 'Special evenings · Seasonal Open-Air BBQ',
    },
    isWeekendEvent: true,
  },
  {
    id: 'saturday',
    days: { fr: 'Samedi', en: 'Saturday' },
    evening: '18:30 – 01:00',
    note: {
      fr: 'Soirées orientales, DJ & musique live',
      en: 'Oriental nights, DJ & live music',
    },
    isWeekendEvent: true,
  },
  {
    id: 'sunday',
    days: { fr: 'Dimanche & Jours fériés', en: 'Sunday & Public Holidays' },
    closed: true,
  },
];

export const VERIFIED_ALLERGEN_CODES: readonly AllergenCode[] = [
  1, 2, 3, 4, 5, 7, 8, 11,
];

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  {
    id: 'oriental',
    label: { fr: 'Oriental & Marocain', en: 'Oriental & Moroccan' },
    subtitle: {
      fr: 'Spécialités marocaines traditionnelles, tajines mijotés, couscous et entrées orientales.',
      en: 'Traditional Moroccan specialties, slow-cooked tagines, couscous, and oriental starters.',
    },
    note: {
      fr: 'À emporter : spécialités orientales disponibles vendredi midi & soir et samedi soir.',
      en: 'Take-away: oriental specialties are available Friday lunch & evening and Saturday evening.',
    },
    items: [
      {
        id: 'harira',
        subcategory: { fr: 'Soupes & Entrées Marocaines', en: 'Moroccan Soups & Starters' },
        name: { fr: 'Harira (Soupe marocaine)', en: 'Harira (Moroccan Soup)' },
        description: {
          fr: 'Soupe traditionnelle marocaine parfumée aux épices douces et herbes fraîches.',
          en: 'Traditional Moroccan soup delicately spiced with fresh herbs.',
        },
        dineInPrice: '10,00 €',
        takeAwayPrice: '10,00 €',
        allergens: [1, 3],
      },
      {
        id: 'soupe-lentilles',
        subcategory: { fr: 'Soupes & Entrées Marocaines', en: 'Moroccan Soups & Starters' },
        name: { fr: 'Soupe aux lentilles', en: 'Lentil Soup' },
        dineInPrice: '10,00 €',
        takeAwayPrice: '10,00 €',
      },
      {
        id: 'salade-marocaine',
        subcategory: { fr: 'Soupes & Entrées Marocaines', en: 'Moroccan Soups & Starters' },
        name: { fr: 'Salade marocaine', en: 'Moroccan Salad' },
        description: {
          fr: 'Tomate, oignon, concombre, coriandre, citron.',
          en: 'Tomato, onion, cucumber, coriander, lemon.',
        },
        dineInPrice: '10,00 €',
      },
      {
        id: 'briouates',
        subcategory: { fr: 'Soupes & Entrées Marocaines', en: 'Moroccan Soups & Starters' },
        name: { fr: 'Briouates (Bricks) — 3 pièces', en: 'Briouates (Crispy Bricks) — 3 pcs' },
        description: {
          fr: 'Assortiment crevettes, végétarienne et fromage.',
          en: 'Shrimp, vegetarian, and cheese selection.',
        },
        dineInPrice: '16,00 €',
        allergens: [2, 7],
      },
      {
        id: 'pastilla-poulet',
        subcategory: { fr: 'Soupes & Entrées Marocaines', en: 'Moroccan Soups & Starters' },
        name: { fr: 'Pastilla au poulet', en: 'Chicken Pastilla' },
        description: {
          fr: 'Poulet, œuf, oignon, amande, cannelle, miel.',
          en: 'Chicken, egg, onion, almond, cinnamon, honey.',
        },
        dineInPrice: '16,00 €',
        allergens: [1, 3, 8],
        badge: { fr: 'Signature', en: 'Signature' },
      },
      {
        id: 'couscous-beldi',
        subcategory: { fr: 'Couscous & Tajines', en: 'Couscous & Tagines' },
        name: { fr: 'Couscous Beldi', en: 'Couscous Beldi' },
        description: {
          fr: '2 viandes au choix (poulet, agneau ou merguez), semoule, bouillon, légumes, harissa.',
          en: 'Choice of 2 meats (chicken, lamb, or merguez), semolina, broth, vegetables, harissa.',
        },
        dineInPrice: '30,00 €',
        takeAwayPrice: '30,00 €',
        allergens: [1],
      },
      {
        id: 'couscous-royal',
        subcategory: { fr: 'Couscous & Tajines', en: 'Couscous & Tagines' },
        name: { fr: 'Couscous Royal', en: 'Royal Couscous' },
        description: {
          fr: '3 viandes, semoule, bouillon, oignon confit, amande, harissa.',
          en: '3 meats, semolina, broth, caramelized onion, almond, harissa.',
        },
        dineInPrice: '35,00 €',
        takeAwayPrice: '35,00 €',
        allergens: [1, 8],
        badge: { fr: 'Incontournable', en: 'House Favorite' },
      },
      {
        id: 'couscous-vegetarien',
        subcategory: { fr: 'Couscous & Tajines', en: 'Couscous & Tagines' },
        name: { fr: 'Couscous Végétarien', en: 'Vegetarian Couscous' },
        description: {
          fr: 'Semoule fine, bouillon parfumé et légumes de saison.',
          en: 'Fine semolina, aromatic broth, and seasonal vegetables.',
        },
        dineInPrice: '22,00 €',
        takeAwayPrice: '22,00 €',
        allergens: [1],
      },
      {
        id: 'tajine-poulet',
        subcategory: { fr: 'Couscous & Tajines', en: 'Couscous & Tagines' },
        name: { fr: 'Tajine Poulet', en: 'Chicken Tagine' },
        description: {
          fr: 'Poulet mijoté, olives, oignon, citron confit.',
          en: 'Slow-cooked chicken, olives, onion, preserved lemon.',
        },
        dineInPrice: '25,00 €',
      },
      {
        id: 'tajine-kefta',
        subcategory: { fr: 'Couscous & Tajines', en: 'Couscous & Tagines' },
        name: { fr: 'Tajine Kefta', en: 'Kefta Tagine' },
        description: {
          fr: 'Boulettes de viande hachée épicées, sauce tomate et œuf.',
          en: 'Spiced minced meat balls, rich tomato sauce, and baked egg.',
        },
        dineInPrice: '25,00 €',
        takeAwayPrice: '25,00 €',
        allergens: [3],
      },
      {
        id: 'tajine-souris-agneau',
        subcategory: { fr: 'Couscous & Tajines', en: 'Couscous & Tagines' },
        name: { fr: 'Tajine Souris d’Agneau', en: 'Lamb Shank Tagine' },
        description: {
          fr: 'Souris d’agneau confite, oignon, pruneau, amande, abricot.',
          en: 'Tender lamb shank, onion, prunes, roasted almonds, apricot.',
        },
        dineInPrice: '34,00 €',
        takeAwayPrice: '34,00 €',
        allergens: [8],
        badge: { fr: 'Signature', en: 'Signature' },
      },
    ],
  },
  {
    id: 'thai-buffet',
    label: { fr: 'Buffet & Thaï', en: 'Buffet & Thai' },
    subtitle: {
      fr: 'Buffet à volonté thaïlandais et européen servi le midi, plats du jour et spécialités thaï à emporter.',
      en: 'All-you-can-eat Thai & European lunch buffet, daily specials, and Thai take-away dishes.',
    },
    items: [
      {
        id: 'buffet-complet',
        subcategory: { fr: 'Buffet à Volonté (Midi)', en: 'All-You-Can-Eat Lunch Buffet' },
        name: {
          fr: 'Buffet Complet — Thaïlandais, Européen & Salades',
          en: 'Full Buffet — Thai, European & Salads',
        },
        description: {
          fr: 'Buffet frais préparé chaque jour pour le service du midi (lundi au vendredi).',
          en: 'Freshly prepared weekday lunch buffet (Monday to Friday).',
        },
        dineInPrice: '19,50 €',
        badge: { fr: 'Midi', en: 'Lunch' },
      },
      {
        id: 'buffet-salades',
        subcategory: { fr: 'Buffet à Volonté (Midi)', en: 'All-You-Can-Eat Lunch Buffet' },
        name: { fr: 'Buffet de Salades', en: 'Salad Buffet' },
        description: {
          fr: 'Assortiment de salades fraîches et crudités du jour.',
          en: 'Selection of crisp daily salads and fresh sides.',
        },
        dineInPrice: '12,80 €',
      },
      {
        id: 'plat-du-jour',
        subcategory: { fr: 'Midi à Emporter', en: 'Weekday Take-Away' },
        name: { fr: 'Plat du Jour', en: 'Dish of the Day' },
        description: {
          fr: 'Selon disponibilité — commandez par téléphone avant 11h00.',
          en: 'Subject to daily availability — order by phone before 11:00 AM.',
        },
        takeAwayPrice: '12,00 €',
        takeAwayOnly: true,
      },
      {
        id: 'soupe-du-jour',
        subcategory: { fr: 'Midi à Emporter', en: 'Weekday Take-Away' },
        name: { fr: 'Soupe du Jour', en: 'Soup of the Day' },
        takeAwayPrice: '2,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'nems-legumes',
        subcategory: { fr: 'Spécialités Thaï (À Emporter)', en: 'Thai Specialties (Take-Away)' },
        name: { fr: 'Nems aux légumes (4 pièces)', en: 'Vegetable Spring Rolls (4 pcs)' },
        takeAwayPrice: '5,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'brochettes-satay',
        subcategory: { fr: 'Spécialités Thaï (À Emporter)', en: 'Thai Specialties (Take-Away)' },
        name: { fr: 'Brochettes de poulet Satay (3 pièces)', en: 'Chicken Satay Skewers (3 pcs)' },
        takeAwayPrice: '7,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'bamis-legumes',
        subcategory: { fr: 'Spécialités Thaï (À Emporter)', en: 'Thai Specialties (Take-Away)' },
        name: { fr: 'Bamis légumes', en: 'Vegetable Bami Noodles' },
        takeAwayPrice: '11,00 €',
        takeAwayOnly: true,
      },
      {
        id: 'bamis-poulet',
        subcategory: { fr: 'Spécialités Thaï (À Emporter)', en: 'Thai Specialties (Take-Away)' },
        name: { fr: 'Bamis poulet', en: 'Chicken Bami Noodles' },
        takeAwayPrice: '11,00 €',
        takeAwayOnly: true,
      },
    ],
  },
  {
    id: 'starters-tapas',
    label: { fr: 'Entrées & Tapas', en: 'Starters & Tapas' },
    subtitle: {
      fr: 'Entrées fraîches et assiettes de tapas orientales, méditerranéennes et espagnoles à partager.',
      en: 'Fresh starters and Oriental, Mediterranean & Spanish tapas platters made for sharing.',
    },
    items: [
      {
        id: 'tartare-saumon',
        subcategory: { fr: 'Entrées', en: 'Starters' },
        name: { fr: 'Tartare de saumon', en: 'Salmon Tartare' },
        description: { fr: 'Saumon, avocat, citron.', en: 'Salmon, avocado, lemon.' },
        dineInPrice: '16,00 €',
        allergens: [4],
      },
      {
        id: 'pesto-mozza',
        subcategory: { fr: 'Entrées', en: 'Starters' },
        name: { fr: 'Pesto Mozza', en: 'Pesto Mozza' },
        description: { fr: 'Tomate, mozzarella, pesto.', en: 'Tomato, mozzarella, pesto.' },
        dineInPrice: '14,00 €',
        allergens: [7, 8],
      },
      {
        id: 'chevre-miel',
        subcategory: { fr: 'Entrées', en: 'Starters' },
        name: { fr: 'Chèvre Miel', en: 'Warm Goat Cheese & Honey' },
        description: {
          fr: 'Salade verte, tomate, fromage de chèvre, toast, miel, avocat.',
          en: 'Green salad, tomato, goat cheese, toast, honey, avocado.',
        },
        dineInPrice: '14,00 €',
        allergens: [1, 7],
      },
      {
        id: 'pil-pil',
        subcategory: { fr: 'Entrées', en: 'Starters' },
        name: { fr: 'Pil-Pil', en: 'Garlic Shrimp Pil-Pil' },
        description: {
          fr: 'Scampis, tomate, oignon, ail.',
          en: 'King prawns, tomato, onion, garlic.',
        },
        dineInPrice: '16,00 €',
        allergens: [2],
      },
      {
        id: 'cocktail-crevettes',
        subcategory: { fr: 'Entrées', en: 'Starters' },
        name: { fr: 'Cocktail Crevettes', en: 'Shrimp Cocktail' },
        description: {
          fr: 'Salade roquette, crevettes, tomate, avocat.',
          en: 'Arugula salad, shrimp, tomato, avocado.',
        },
        dineInPrice: '16,00 €',
        allergens: [2],
      },
      {
        id: 'tapas-espagnol',
        subcategory: { fr: 'Tapas à Partager', en: 'Sharing Tapas' },
        name: { fr: 'Tapas Espagnol', en: 'Spanish Tapas' },
        description: {
          fr: 'Tortilla, toasts tomate, olive, piment, fromage.',
          en: 'Tortilla, toasts with tomato, olives, chili, and cheese.',
        },
        dineInPrice: '19,00 €',
        allergens: [1, 3, 7],
      },
      {
        id: 'tapas-oriental',
        subcategory: { fr: 'Tapas à Partager', en: 'Sharing Tapas' },
        name: { fr: 'Tapas Oriental', en: 'Oriental Tapas' },
        description: {
          fr: 'Zaalouk, betterave, carotte, courgette, salade marocaine.',
          en: 'Zaalouk eggplant dip, beetroot, spiced carrot, courgette, Moroccan salad.',
        },
        dineInPrice: '19,00 €',
      },
      {
        id: 'tapas-arabia',
        subcategory: { fr: 'Tapas à Partager', en: 'Sharing Tapas' },
        name: { fr: 'Tapas Arabia', en: 'Arabia Mezze Platter' },
        description: {
          fr: 'Houmous, labneh, fattouche, taboulé, falafel.',
          en: 'Hummus, labneh, fattoush, tabbouleh, falafel.',
        },
        dineInPrice: '22,00 €',
        allergens: [7],
      },
    ],
  },
  {
    id: 'mains',
    label: { fr: 'Plats & Grillades', en: 'Mains & Grill' },
    subtitle: {
      fr: 'Grillades généreuses, pièces de bœuf et poissons accompagnés de frites ou riz, légumes et salade verte.',
      en: 'Hearty grills, beef cuts, and fish served with fries or rice, vegetables, and green salad.',
    },
    items: [
      {
        id: 'escalope',
        name: { fr: 'Escalope panée ou nature', en: 'Breaded or Plain Chicken Escalope' },
        description: {
          fr: 'Escalope de poulet, crème, champignons · Frites ou riz, légumes, salade verte.',
          en: 'Chicken escalope, cream mushroom sauce · Fries or rice, vegetables, green salad.',
        },
        dineInPrice: '22,00 €',
        allergens: [1, 3, 5, 7],
      },
      {
        id: 'mixte-grillades',
        name: { fr: 'Mixte de Grillades', en: 'Mixed Grill Platter' },
        description: {
          fr: 'Brochette de poulet, brochette d’agneau, merguez · Frites ou riz, légumes, salade verte.',
          en: 'Chicken skewer, lamb skewer, merguez · Fries or rice, vegetables, green salad.',
        },
        dineInPrice: '35,00 €',
        allergens: [3, 5, 7],
        badge: { fr: 'Grill', en: 'Grill' },
      },
      {
        id: 'steak-cheval',
        name: { fr: 'Steak haché de bœuf « à cheval »', en: 'Beef Steak “À Cheval”' },
        description: {
          fr: 'Haché pur bœuf, œuf sur le plat · Sauce au choix (poivre, herbes ou champignons) · Frites ou riz, légumes et salade verte.',
          en: 'Pure beef patty topped with a fried egg · Choice of pepper, herb, or mushroom sauce · Fries or rice, vegetables, green salad.',
        },
        dineInPrice: '23,00 €',
        allergens: [3, 5, 7],
      },
      {
        id: 'tagliata-boeuf',
        name: { fr: 'Tagliata de Bœuf', en: 'Beef Tagliata' },
        description: {
          fr: 'Copeaux de parmesan, roquette · Frites ou riz, légumes, salade verte.',
          en: 'Parmesan shavings, arugula · Fries or rice, vegetables, green salad.',
        },
        dineInPrice: '22,00 €',
        allergens: [3, 5, 7],
      },
      {
        id: 'saumon-miel-sesame',
        name: { fr: 'Saumon au Miel et Sésame', en: 'Honey & Sesame Salmon' },
        description: {
          fr: 'Saumon, citron, miel, graines de sésame · Riz, légumes, salade verte.',
          en: 'Salmon glazed with lemon, honey & sesame seeds · Rice, vegetables, green salad.',
        },
        dineInPrice: '24,00 €',
        allergens: [4, 5, 7, 11],
      },
    ],
  },
  {
    id: 'burgers-wraps-tacos',
    label: { fr: 'Burgers, Wraps & Tacos', en: 'Burgers, Wraps & Tacos' },
    subtitle: {
      fr: 'Sur place, nos burgers et wraps sont servis avec frites et salade. Tarifs avantageux disponibles à emporter.',
      en: 'Dine-in burgers and wraps are served with fries and salad. Dedicated pricing available for take-away.',
    },
    items: [
      {
        id: 'burger-cheese',
        subcategory: { fr: 'Burgers', en: 'Burgers' },
        name: { fr: 'Cheese Classique', en: 'Classic Cheeseburger' },
        description: {
          fr: 'Bœuf haché, salade, tomate, oignon, cheddar, cornichon, ketchup.',
          en: 'Ground beef, lettuce, tomato, onion, cheddar, pickles, ketchup.',
        },
        dineInPrice: '21,00 €',
        takeAwayPrice: '11,00 €',
        allergens: [1, 3, 5, 7, 11],
      },
      {
        id: 'burger-berbere',
        subcategory: { fr: 'Burgers', en: 'Burgers' },
        name: { fr: 'Burger Berbère', en: 'Berber Burger' },
        description: {
          fr: 'Bœuf haché, œuf, sauce barbecue, cheddar, oignon confit, bacon.',
          en: 'Ground beef, egg, BBQ sauce, cheddar, caramelized onion, bacon.',
        },
        dineInPrice: '23,00 €',
        takeAwayPrice: '12,50 €',
        allergens: [1, 3, 5, 7, 11],
      },
      {
        id: 'burger-elephant-rouge',
        subcategory: { fr: 'Burgers', en: 'Burgers' },
        name: { fr: 'Burger Éléphant Rouge', en: 'Éléphant Rouge Burger' },
        description: {
          fr: 'Poulet, bœuf, bacon, salade, cheddar, oignon, mayonnaise.',
          en: 'Chicken, beef, bacon, lettuce, cheddar, onion, mayonnaise.',
        },
        dineInPrice: '25,00 €',
        takeAwayPrice: '13,50 €',
        allergens: [1, 3, 5, 7, 11],
        badge: { fr: 'Maison', en: 'House Special' },
      },
      {
        id: 'burger-vegan',
        subcategory: { fr: 'Burgers', en: 'Burgers' },
        name: { fr: 'Burger Végan', en: 'Vegan Burger' },
        description: {
          fr: 'Galette végan, salade, cheddar végan, tomate, oignon, ketchup (vinaigrette à l’huile d’olive sur place).',
          en: 'Plant-based patty, lettuce, vegan cheddar, tomato, onion, ketchup.',
        },
        dineInPrice: '22,00 €',
        takeAwayPrice: '11,50 €',
        allergens: [5, 7],
      },
      {
        id: 'wrap-california',
        subcategory: { fr: 'Wraps', en: 'Wraps' },
        name: { fr: 'Wrap California', en: 'California Wrap' },
        description: {
          fr: 'Bœuf, salade, œuf, mozzarella, sauce blanche.',
          en: 'Beef, lettuce, egg, mozzarella, white sauce.',
        },
        dineInPrice: '17,00 €',
        takeAwayPrice: '9,00 €',
        allergens: [1, 3, 5, 7],
      },
      {
        id: 'wrap-miami',
        subcategory: { fr: 'Wraps', en: 'Wraps' },
        name: { fr: 'Wrap Miami', en: 'Miami Wrap' },
        description: {
          fr: 'Poulet mariné, salade, tomate, oignon, olive, mozzarella, mayonnaise.',
          en: 'Marinated chicken, lettuce, tomato, onion, olive, mozzarella, mayonnaise.',
        },
        dineInPrice: '17,00 €',
        takeAwayPrice: '9,00 €',
        allergens: [1, 3, 5, 7],
      },
      {
        id: 'wrap-chicago',
        subcategory: { fr: 'Wraps', en: 'Wraps' },
        name: { fr: 'Wrap Chicago', en: 'Chicago Wrap' },
        description: {
          fr: 'Tenders, bacon, salade, oignon, cornichon, mozzarella, sauce blanche.',
          en: 'Chicken tenders, bacon, lettuce, onion, pickles, mozzarella, white sauce.',
        },
        dineInPrice: '17,00 €',
        takeAwayPrice: '9,00 €',
        allergens: [1, 5, 7],
      },
      {
        id: 'wrap-veggie',
        subcategory: { fr: 'Wraps', en: 'Wraps' },
        name: { fr: 'Wrap Veggie', en: 'Veggie Wrap' },
        description: {
          fr: 'Galettes de pommes de terre, tomate, maïs, olive, oignon, fromage végan.',
          en: 'Potato patties, tomato, sweetcorn, olives, onion, vegan cheese.',
        },
        dineInPrice: '17,00 €',
        takeAwayPrice: '9,00 €',
        allergens: [1, 5, 7],
      },
      {
        id: 'wrap-norvegien',
        subcategory: { fr: 'Wraps', en: 'Wraps' },
        name: { fr: 'Wrap Norvégien', en: 'Norwegian Wrap' },
        description: {
          fr: 'Saumon fumé, salade, sauce blanche.',
          en: 'Smoked salmon, lettuce, white sauce.',
        },
        dineInPrice: '17,00 €',
        takeAwayPrice: '9,00 €',
        allergens: [1, 4, 5, 7],
      },
      {
        id: 'tacos-elephant-rouge',
        subcategory: { fr: 'Tacos (À Emporter)', en: 'French Tacos (Take-Away)' },
        name: { fr: 'Tacos Éléphant Rouge', en: 'Éléphant Rouge Tacos' },
        description: { fr: '2 viandes au choix.', en: 'Choice of 2 meats.' },
        takeAwayPrice: '11,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'tacos-cordon-bleu',
        subcategory: { fr: 'Tacos (À Emporter)', en: 'French Tacos (Take-Away)' },
        name: { fr: 'Tacos Cordon Bleu / Tenders', en: 'Cordon Bleu / Tenders Tacos' },
        takeAwayPrice: '11,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'tacos-mexicain',
        subcategory: { fr: 'Tacos (À Emporter)', en: 'French Tacos (Take-Away)' },
        name: { fr: 'Tacos Mexicain', en: 'Mexican Tacos' },
        takeAwayPrice: '11,50 €',
        takeAwayOnly: true,
      },
    ],
  },
  {
    id: 'pasta',
    label: { fr: 'Pâtes', en: 'Pasta' },
    subtitle: {
      fr: 'Pâtes et raviolis frais préparés minute, disponibles sur place ou à emporter.',
      en: 'Freshly cooked pasta and ravioli, available dine-in or for take-away.',
    },
    items: [
      {
        id: 'penne-poulet',
        name: { fr: 'Penne au poulet', en: 'Chicken Penne' },
        description: {
          fr: 'Poulet, crème, champignons, fromage.',
          en: 'Chicken, cream, mushrooms, cheese.',
        },
        dineInPrice: '17,00 €',
        takeAwayPrice: '13,00 €',
        allergens: [1, 7],
      },
      {
        id: 'tagliatelles-scampis',
        name: { fr: 'Tagliatelles fraîches Scampis', en: 'Fresh Scampi Tagliatelle' },
        description: {
          fr: 'Scampis, tomates cerises, crème, ail, persil.',
          en: 'King prawns, cherry tomatoes, cream, garlic, parsley.',
        },
        dineInPrice: '20,00 €',
        takeAwayPrice: '15,00 €',
        allergens: [1, 2, 3, 7],
      },
      {
        id: 'tagliatelles-veggie',
        name: { fr: 'Tagliatelles Veggie', en: 'Veggie Tagliatelle' },
        description: {
          fr: 'Courgette, tomate, brocolis, persil, huile d’olive.',
          en: 'Courgette, tomato, broccoli, parsley, olive oil.',
        },
        dineInPrice: '15,00 €',
        takeAwayPrice: '11,00 €',
        allergens: [1],
      },
      {
        id: 'raviolis-epinards',
        name: { fr: 'Raviolis fraîches Épinards', en: 'Fresh Spinach Ravioli' },
        description: {
          fr: 'Raviolis, sauce crème, épinards, ail, oignon, persil.',
          en: 'Ravioli, cream sauce, spinach, garlic, onion, parsley.',
        },
        dineInPrice: '20,00 €',
        takeAwayPrice: '13,00 €',
        allergens: [1, 3, 7],
      },
    ],
  },
  {
    id: 'sandwichs-takeaway',
    label: { fr: 'Sandwichs & Take-Away', en: 'Sandwiches & Take-Away' },
    subtitle: {
      fr: 'Sandwichs frais du midi, Buckets Chicken et Tex-Mex à commander avant 11h00.',
      en: 'Fresh lunch sandwiches, Chicken Buckets, and Tex-Mex sides — order before 11:00 AM.',
    },
    items: [
      {
        id: 'sand-fromage-beurre',
        subcategory: { fr: 'Sandwichs', en: 'Sandwiches' },
        name: { fr: 'Fromage beurre', en: 'Cheese & Butter' },
        takeAwayPrice: '4,80 €',
        takeAwayOnly: true,
      },
      {
        id: 'sand-dinde',
        subcategory: { fr: 'Sandwichs', en: 'Sandwiches' },
        name: {
          fr: 'Jambon de dinde fumé (beurre ou crudités)',
          en: 'Smoked Turkey Ham (butter or salad)',
        },
        takeAwayPrice: '5,00 €',
        takeAwayOnly: true,
      },
      {
        id: 'sand-fromage-crudites',
        subcategory: { fr: 'Sandwichs', en: 'Sandwiches' },
        name: {
          fr: 'Fromage crudités · Fromage végan crudités · Tomates mozzarella pesto salade',
          en: 'Cheese & Salad · Vegan Cheese & Salad · Tomato Mozzarella Pesto',
        },
        takeAwayPrice: '5,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'sand-poulet-thon',
        subcategory: { fr: 'Sandwichs', en: 'Sandwiches' },
        name: {
          fr: 'Poulet grillé (mayo ou andalouse) crudités · Thon mayo œufs salade',
          en: 'Grilled Chicken (mayo or Andalouse) · Tuna Mayo Egg Salad',
        },
        takeAwayPrice: '6,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'sand-legumes-saumon',
        subcategory: { fr: 'Sandwichs', en: 'Sandwiches' },
        name: { fr: 'Légumes grillés · Saumon fumé', en: 'Grilled Vegetables · Smoked Salmon' },
        takeAwayPrice: '8,00 €',
        takeAwayOnly: true,
      },
      {
        id: 'bucket-single',
        subcategory: { fr: 'Bucket Chicken', en: 'Chicken Buckets' },
        name: { fr: 'Bucket Single', en: 'Single Bucket' },
        description: {
          fr: '2 Tenders, 2 Wings, 1 petite frite, 2 sauces.',
          en: '2 Tenders, 2 Wings, 1 small fries, 2 sauces.',
        },
        takeAwayPrice: '9,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'bucket-friend',
        subcategory: { fr: 'Bucket Chicken', en: 'Chicken Buckets' },
        name: { fr: 'Bucket Friend', en: 'Friends Bucket' },
        description: {
          fr: '6 Tenders, 6 Wings, 3 petites frites, 4 sauces.',
          en: '6 Tenders, 6 Wings, 3 small fries, 4 sauces.',
        },
        takeAwayPrice: '24,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'texmex-frites',
        subcategory: { fr: 'Tex-Mex & Accompagnements', en: 'Tex-Mex & Sides' },
        name: { fr: 'Frites (Petite / Grande)', en: 'Fries (Small / Large)' },
        takeAwayPrice: '3,00 € / 4,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'texmex-frites-garnies',
        subcategory: { fr: 'Tex-Mex & Accompagnements', en: 'Tex-Mex & Sides' },
        name: { fr: 'Frites garnies', en: 'Loaded Fries' },
        description: {
          fr: 'Au choix : bacon, champignon, chili ou veggie.',
          en: 'Choice of bacon, mushroom, chili, or veggie.',
        },
        takeAwayPrice: '5,00 €',
        takeAwayOnly: true,
      },
      {
        id: 'texmex-rings',
        subcategory: { fr: 'Tex-Mex & Accompagnements', en: 'Tex-Mex & Sides' },
        name: { fr: 'Onion Rings (6 pièces)', en: 'Onion Rings (6 pcs)' },
        takeAwayPrice: '4,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'texmex-mozza',
        subcategory: { fr: 'Tex-Mex & Accompagnements', en: 'Tex-Mex & Sides' },
        name: { fr: 'Mozzarella Sticks (6 pièces)', en: 'Mozzarella Sticks (6 pcs)' },
        takeAwayPrice: '5,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'texmex-nuggets',
        subcategory: { fr: 'Tex-Mex & Accompagnements', en: 'Tex-Mex & Sides' },
        name: { fr: 'Chicken Nuggets (6 pièces)', en: 'Chicken Nuggets (6 pcs)' },
        takeAwayPrice: '6,50 €',
        takeAwayOnly: true,
      },
      {
        id: 'texmex-jalapenos',
        subcategory: { fr: 'Tex-Mex & Accompagnements', en: 'Tex-Mex & Sides' },
        name: { fr: 'Jalapeños (6 pièces)', en: 'Jalapeño Poppers (6 pcs)' },
        takeAwayPrice: '7,50 €',
        takeAwayOnly: true,
      },
    ],
  },
  {
    id: 'desserts-drinks',
    label: { fr: 'Desserts & Boissons', en: 'Desserts & Drinks' },
    subtitle: {
      fr: 'Pâtisseries orientales, thé à la menthe marocain, cocktails, mocktails, vins marocains et crémants du Luxembourg.',
      en: 'Oriental pastries, Moroccan mint tea, signature cocktails, mocktails, Moroccan wines, and Luxembourg Crémants.',
    },
    items: [
      {
        id: 'pastilla-jawhara',
        subcategory: { fr: 'Desserts', en: 'Desserts' },
        name: { fr: 'Pastilla Jawhara', en: 'Jawhara Milk Pastilla' },
        description: {
          fr: 'Feuilleté croustillant à la crème de lait et fleur d’oranger.',
          en: 'Crispy pastry layered with milk cream and orange blossom.',
        },
        dineInPrice: '13,00 €',
        allergens: [1, 5, 7],
      },
      {
        id: 'plaisir-oriental',
        subcategory: { fr: 'Desserts', en: 'Desserts' },
        name: { fr: 'Plaisir Oriental (à partager)', en: 'Oriental Delight (to share)' },
        description: {
          fr: '4 pâtisseries orientales accompagnées d’un thé à la menthe.',
          en: '4 oriental pastries served with Moroccan mint tea.',
        },
        dineInPrice: '15,00 €',
        allergens: [1, 3, 5, 8, 11],
      },
      {
        id: 'tiramisu-oriental',
        subcategory: { fr: 'Desserts', en: 'Desserts' },
        name: { fr: 'Tiramisu Oriental', en: 'Oriental Tiramisu' },
        dineInPrice: '8,00 €',
        allergens: [1, 3, 7],
      },
      {
        id: 'selou-glace',
        subcategory: { fr: 'Desserts', en: 'Desserts' },
        name: { fr: 'Selou & Glace Vanille', en: 'Selou & Vanilla Ice Cream' },
        dineInPrice: '8,00 €',
        allergens: [1, 5, 7, 8, 11],
      },
      {
        id: 'mousse-chocolat',
        subcategory: { fr: 'Desserts', en: 'Desserts' },
        name: { fr: 'Mousse au chocolat', en: 'Chocolate Mousse' },
        dineInPrice: '8,00 €',
        allergens: [3, 7],
      },
      {
        id: 'salade-orange-cannelle',
        subcategory: { fr: 'Desserts', en: 'Desserts' },
        name: { fr: 'Salade d’orange à la cannelle · Salade de fruits', en: 'Cinnamon Orange Salad · Seasonal Fruit Salad' },
        dineInPrice: '7,00 € / 8,00 €',
      },
      {
        id: 'cocktails-maison',
        subcategory: { fr: 'Cocktails & Mocktails', en: 'Cocktails & Mocktails' },
        name: { fr: 'Les Cocktails', en: 'Classic & Signature Cocktails' },
        description: {
          fr: 'Mojito, Negroni, Hugo, Campari Spritz, Caipiroska, Caipirinha, Piña Colada, St-Germain Spritz, Aperol Spritz, Espresso Martini.',
          en: 'Mojito, Negroni, Hugo, Campari Spritz, Caipiroska, Caipirinha, Piña Colada, St-Germain Spritz, Aperol Spritz, Espresso Martini.',
        },
        dineInPrice: '13,00 €',
      },
      {
        id: 'mocktails-maison',
        subcategory: { fr: 'Cocktails & Mocktails', en: 'Cocktails & Mocktails' },
        name: { fr: 'Les Mocktails (Sans alcool)', en: 'Zero-Proof Mocktails' },
        description: {
          fr: 'Virgin Mojito, Piña Colada Virgin, Aperol Zero Virgin, Aranja Virgin, Agadir Virgin, Aïcha Virgin.',
          en: 'Virgin Mojito, Piña Colada Virgin, Aperol Zero Virgin, Aranja Virgin, Agadir Virgin, Aïcha Virgin.',
        },
        dineInPrice: '10,00 €',
      },
      {
        id: 'the-menthe-chaudes',
        subcategory: { fr: 'Boissons Chaudes', en: 'Hot Drinks' },
        name: { fr: 'Thé Touareg à la menthe marocaine & Tisanes', en: 'Moroccan Mint Touareg Tea & Herbal Teas' },
        description: {
          fr: 'Également : Café / Expresso (2,70 €), Cappuccino (3,20 €), Lait Russe (3,40 €), Double Expresso (3,60 €), Chocolat chaud (3,00 €).',
          en: 'Also available: Coffee / Espresso (€2.70), Cappuccino (€3.20), Lait Russe (€3.40), Double Espresso (€3.60), Hot Chocolate (€3.00).',
        },
        dineInPrice: '3,50 €',
      },
      {
        id: 'softs-bieres',
        subcategory: { fr: 'Softs, Bières & Apéritifs', en: 'Soft Drinks, Beers & Aperitifs' },
        name: { fr: 'Softs & Eaux minérales', en: 'Soft Drinks & Mineral Waters' },
        description: {
          fr: 'Coca-Cola, Sprite, Fanta, Schweppes, Fuze Tea, Looza (3,00 € sur place / 2,50 € à emporter) · Viva, Rosport & San Pellegrino (2,60 € – 6,20 €).',
          en: 'Coca-Cola, Sprite, Fanta, Schweppes, Fuze Tea, Looza (€3.00 dine-in / €2.50 take-away) · Viva, Rosport & San Pellegrino (€2.60 – €6.20).',
        },
        dineInPrice: '2,60 € – 6,20 €',
        takeAwayPrice: '2,50 €',
      },
      {
        id: 'bieres-aperitifs',
        subcategory: { fr: 'Softs, Bières & Apéritifs', en: 'Soft Drinks, Beers & Aperitifs' },
        name: { fr: 'Bières (0,33l) & Apéritifs', en: 'Beers (0.33L) & Aperitifs' },
        description: {
          fr: 'Diekirch pression (3,50 €), Leffe blonde/brune (4,30 €), Diekirch sans alcool (4,00 €) · Apéritifs & Gins (4,20 € – 12,50 €).',
          en: 'Diekirch draft (€3.50), Leffe blonde/dark (€4.30), Diekirch 0.0% (€4.00) · Aperitifs & Gins (€4.20 – €12.50).',
        },
        dineInPrice: '3,20 € – 12,50 €',
      },
      {
        id: 'vins-cremants',
        subcategory: { fr: 'Vins, Prosecco & Crémants', en: 'Wines, Prosecco & Crémant' },
        name: { fr: 'Vins Marocains, Vins au Verre & Crémants BIO', en: 'Moroccan Wines, Wines by the Glass & Organic Crémant' },
        description: {
          fr: 'Vins au verre (6,00 € – 7,50 €) · Boulaouane rouge (16,00 € / 30,00 €) & Excellence de Boulaouane (32,00 €) · Natureo sans alcool · Prosecco (28,00 €) · Crémant Poll-Fabaire (32,00 €) & Sünnen-Hoffmann BIO (35,00 €).',
          en: 'By the glass (€6.00 – €7.50) · Moroccan Boulaouane red (€16.00 / €30.00) & Excellence de Boulaouane (€32.00) · Zero-alcohol Natureo · Prosecco (€28.00) · Poll-Fabaire (€32.00) & Organic Sünnen-Hoffmann Crémant (€35.00).',
        },
        dineInPrice: '6,00 € – 68,00 €',
      },
    ],
  },
];

export const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  {
    id: 'dining-room-wide',
    src: diningRoomWide,
    alt: {
      fr: 'Salle principale du restaurant Éléphant Rouge avec lanternes marocaines en laiton et végétation suspendue',
      en: 'Main dining room at Éléphant Rouge with brass Moroccan lanterns and hanging greenery',
    },
    caption: {
      fr: 'La salle principale — lanternes en laiton et tables dressées',
      en: 'The main dining room — brass lanterns and set tables',
    },
    category: 'dining',
    aspect: 'landscape',
  },
  {
    id: 'moroccan-lanterns-bar',
    src: moroccanLanternsBar,
    alt: {
      fr: 'Lanternes marocaines en verre coloré suspendues au-dessus du bar',
      en: 'Colorful stained-glass Moroccan lanterns hanging above the bar counter',
    },
    caption: {
      fr: 'Lanternes orientales en verre coloré au bar',
      en: 'Colorful Moroccan stained-glass lanterns at the bar',
    },
    category: 'bar',
    aspect: 'portrait',
  },
  {
    id: 'buffet-station',
    src: buffetStation,
    alt: {
      fr: 'Espace buffet chaud thaïlandais et européen avec mur texturé doré',
      en: 'Thai and European lunch buffet station with textured gold feature wall',
    },
    caption: {
      fr: 'L’espace buffet du midi — cuisine thaïlandaise & européenne',
      en: 'Lunch buffet station — Thai & European specialties',
    },
    category: 'terrace-buffet',
    aspect: 'landscape',
  },
  {
    id: 'bar-stools-lanterns',
    src: barStoolsLanterns,
    alt: {
      fr: 'Comptoir du bar éclairé avec tabourets rouges, lanternes marocaines et palmiers',
      en: 'Illuminated bar counter with red stools, Moroccan lanterns, and indoor palms',
    },
    caption: {
      fr: 'Le bar à cocktails — ambiance chaleureuse pour vos soirées',
      en: 'The cocktail bar — warm atmosphere for evening gatherings',
    },
    category: 'bar',
    aspect: 'landscape',
  },
  {
    id: 'gold-elephant-lanterns',
    src: goldElephantLanterns,
    alt: {
      fr: 'Statuette d’éléphant doré sur le comptoir sous les lanternes vertes et ambrées',
      en: 'Gold elephant figurine on the bar beneath emerald and amber Moroccan lanterns',
    },
    caption: {
      fr: 'L’emblème doré de la maison au comptoir',
      en: 'Our signature gold elephant detail at the bar',
    },
    category: 'bar',
    aspect: 'portrait',
  },
  {
    id: 'terrace-garden-elephant',
    src: terraceGardenElephant,
    alt: {
      fr: 'Terrasse extérieure arborée avec parasols rouges et sculpture éléphant rouge',
      en: 'Leafy outdoor patio terrace with red parasols and red elephant garden sculpture',
    },
    caption: {
      fr: 'La terrasse extérieure entourée de verdure',
      en: 'Our sunlit outdoor terrace surrounded by greenery',
    },
    category: 'terrace-buffet',
    aspect: 'landscape',
  },
  {
    id: 'dining-vines-windows',
    src: diningVinesWindows,
    alt: {
      fr: 'Salle lumineuse avec tables en bois sombre, plantes suspendues et rideaux clairs',
      en: 'Bright dining room with dark wood tables, hanging vines, and draped curtains',
    },
    caption: {
      fr: 'Lumière naturelle et végétation pour vos déjeuners',
      en: 'Natural daylight and lush greenery for weekday lunches',
    },
    category: 'dining',
    aspect: 'landscape',
  },
  {
    id: 'banquette-elephant-art',
    src: banquetteElephantArt,
    alt: {
      fr: 'Banquettes confortables sous un tableau d’éléphant au coucher de soleil',
      en: 'Plush banquette seating beneath a five-panel sunset elephant artwork',
    },
    caption: {
      fr: 'Espace banquettes — idéal pour groupes et familles',
      en: 'Comfortable banquette seating — ideal for groups & families',
    },
    category: 'dining',
    aspect: 'landscape',
  },
  {
    id: 'terrace-table-setting',
    src: terraceTableSetting,
    alt: {
      fr: 'Table dressée sur la terrasse avec sets rouges et fauteuils en osier',
      en: 'Outdoor terrace table set with crimson placemats and woven armchairs',
    },
    caption: {
      fr: 'Table dressée sur la terrasse aux beaux jours',
      en: 'Al fresco table setting under the red parasols',
    },
    category: 'terrace-buffet',
    aspect: 'portrait',
  },
  {
    id: 'bar-counter-full',
    src: barCounterFull,
    alt: {
      fr: 'Vue complète du bar avec étagères illuminées et collections d’éléphants',
      en: 'Full view of the bar counter with illuminated back-bar shelves and elephant figurines',
    },
    caption: {
      fr: 'Comptoir central, pression et sélection de cocktails',
      en: 'Central bar counter, draft beer, and cocktail selection',
    },
    category: 'bar',
    aspect: 'landscape',
  },
  {
    id: 'dining-window-perspective',
    src: diningWindowPerspective,
    alt: {
      fr: 'Perspective sur la rangée de tables dressées côté fenêtres et lanternes suspendues',
      en: 'Window-side dining tables lined beneath brass Moroccan pendant lamps',
    },
    caption: {
      fr: 'Côté fenêtres — cadre soigné pour déjeuners d’affaires et dîners',
      en: 'Window-side dining — refined setting for business lunches and dinners',
    },
    category: 'dining',
    aspect: 'landscape',
  },
  {
    id: 'terrace-patio',
    src: terracePatio,
    alt: {
      fr: 'Vue panoramique de la terrasse extérieure et de ses nombreux couverts',
      en: 'Wide view of the spacious outdoor terrace patio and seating',
    },
    caption: {
      fr: 'Grande terrasse accueillante avec accès parking gratuit',
      en: 'Spacious outdoor terrace with free parking nearby',
    },
    category: 'terrace-buffet',
    aspect: 'landscape',
  },
];
