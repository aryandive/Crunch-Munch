export const SITE = {
  brandName: 'Crunch & Munch',
  city: 'Pune',
  region: 'Pune, Maharashtra, India',
  tagline: 'Live Event Food Stalls & Bulk Snack Orders in Pune',
  description:
    'Live event food stalls and bulk snack orders across Pune. 100% Amul Butter, 100% Amul Cheese, zero-carryover fresh batches, and customizable platters & counters for weddings, corporate events, birthdays, and private gatherings.',
  whatsappNumber: '918830510980',
  whatsappDisplay: '+91 88305 10980',
  whatsappBaseUrl: 'https://wa.me/918830510980',
  menuPdfUrl: '/downloads/crunch-and-munch-menu.pdf',
  ogBannerPath: '/og-banner.jpg',
  heroImage: {
    src: '/images/sketches/hero-spread.webp',
    width: 800,
    height: 1000,
    alt: 'Editorial ink and watercolor illustration of Crunch & Munch Pune event spread with Amul-grilled sandwiches, crisp pattice, flaky samosas, and steaming cutting chai',
  },
  serviceAreas: [
    'Koregaon Park',
    'Kothrud',
    'Baner',
    'Balewadi',
    'Viman Nagar',
    'Wakad',
    'Hinjewadi',
    'Camp',
    'MG Road',
  ],
} as const;

export type ServiceFormatOption =
  | 'Live Stall Setup'
  | 'Bulk Order / Party Platter'
  | 'Both Stalls + Bulk Order';

export const SERVICE_FORMATS: {
  id: ServiceFormatOption;
  label: string;
}[] = [
  { id: 'Live Stall Setup', label: 'Live Stall Setup' },
  { id: 'Bulk Order / Party Platter', label: 'Bulk Order / Platter' },
  { id: 'Both Stalls + Bulk Order', label: 'Both Stalls + Bulk' },
];

export type EventTypeOption =
  | 'Wedding'
  | 'Birthday'
  | 'Corporate'
  | 'Private Gathering';

export const EVENT_TYPES: {
  id: EventTypeOption;
  label: string;
  note: string;
}[] = [
  {
    id: 'Wedding',
    label: 'Weddings & Sangeet',
    note: 'Live snack counters, midnight bars & guest room platters',
  },
  {
    id: 'Corporate',
    label: 'Corporate Events',
    note: 'High-throughput live stalls & office bulk snack boxes',
  },
  {
    id: 'Birthday',
    label: 'Birthday Parties',
    note: 'Kid-loved Amul-grilled classics & ready party platters',
  },
  {
    id: 'Private Gathering',
    label: 'Private Gatherings',
    note: 'Housewarmings, terrace mixers & drop-off bulk orders',
  },
];

export type MinQuantityBadge =
  | 'Min. 50 Plates'
  | 'Custom Setup (As per Guest Count)';

export interface MenuItem {
  id: string;
  name: string;
  category: 'cafe' | 'street';
  badge: MinQuantityBadge;
  description: string;
  highlights: string[];
  aspect: '4/3' | '4/5';
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export const CAFE_MENU_ITEMS: MenuItem[] = [
  {
    id: 'grilled-sandwiches',
    name: 'Amul-Grilled Artisanal Sandwiches',
    category: 'cafe',
    badge: 'Min. 50 Plates',
    description:
      'Thick-cut bakery bread toasted golden in 100% pure Amul Butter, layered with house-ground green chutney, crisp vegetables, and generous hand-grated 100% Amul Cheese. Available live or as boxed party platters.',
    highlights: ['Bombay Masala Toast', 'Corn & Spinach Melt', 'Live Grill or Bulk Boxes'],
    aspect: '4/3',
    imageSrc: '/images/sketches/grilled-sandwich.webp',
    imageWidth: 800,
    imageHeight: 600,
    imageAlt:
      'Editorial ink and watercolor sketch of Amul butter-toasted Bombay grilled sandwiches with melted grated cheese and green chutney for Pune events',
  },
  {
    id: 'loaded-nachos',
    name: 'Live Loaded Nachos Bar',
    category: 'cafe',
    badge: 'Min. 50 Plates',
    description:
      'Crisp stone-ground tortilla chips finished to order with warm melted 100% Amul Cheese sauce, slow-simmered salsa, jalapeños, and refried beans—served live or packed as bulk party kits.',
    highlights: ['Warm Amul Cheese Fondue', 'Fresh Pico de Gallo', 'Customizable Spice Level'],
    aspect: '4/3',
    imageSrc: '/images/sketches/loaded-nachos.webp',
    imageWidth: 800,
    imageHeight: 600,
    imageAlt:
      'Editorial ink and watercolor sketch of loaded nachos platter with melted cheese sauce, jalapenos, salsa, and lime wedges',
  },
  {
    id: 'tea-coffee-bar',
    name: 'Specialty Tea & Coffee Bar',
    category: 'cafe',
    badge: 'Custom Setup (As per Guest Count)',
    description:
      'Aromatic freshly brewed masala chai, crushed-ginger cutting chai, thick cold coffee, and espresso-style brews poured continuously across your event hours.',
    highlights: ['Fresh-Brewed Adrak Elaichi Chai', 'Thick Cafe Cold Coffee', 'Single-Batch Milk & Decoction'],
    aspect: '4/5',
    imageSrc: '/images/sketches/chai-coffee.webp',
    imageWidth: 800,
    imageHeight: 1000,
    imageAlt:
      'Editorial ink and watercolor sketch of Indian brass kettle pouring hot masala chai into fluted cutting glasses beside a tall cold coffee glass',
  },
  {
    id: 'cafe-snacks',
    name: 'Curated Cafe Snacks & Bulk Platters',
    category: 'cafe',
    badge: 'Custom Setup (As per Guest Count)',
    description:
      'Tailored cafe pairings combining garlic cheese toasties, spiced paneer skewers, and hot bites—available as live event counters or pre-packed bulk party platters across Pune.',
    highlights: ['Amul Garlic Cheese Bread', 'Herb Paneer Skewers', 'Drop-Off Bulk Platters'],
    aspect: '4/3',
    imageSrc: '/images/sketches/cafe-snacks.webp',
    imageWidth: 800,
    imageHeight: 600,
    imageAlt:
      'Editorial ink and watercolor sketch of garlic cheese toasties, spiced paneer skewers, and dipping ramekins for Pune cafe catering',
  },
];

export const STREET_MENU_ITEMS: MenuItem[] = [
  {
    id: 'puff-pattice',
    name: 'Crisp Pattice Stall',
    category: 'street',
    badge: 'Min. 50 Plates',
    description:
      'Flaky, multi-layered puff pastry patties baked golden with 100% Amul Butter and stuffed with warm spiced potato-pea or corn-cheese masala—served hot with house chutneys or packed in bulk party boxes.',
    highlights: ['Flaky Puff Pastry Layers', 'Classic Aloo & Cheese-Corn Fillings', 'Live Counter or Bulk Boxes'],
    aspect: '4/3',
    imageSrc: '/images/sketches/pattice.webp',
    imageWidth: 800,
    imageHeight: 600,
    imageAlt:
      'Editorial ink and watercolor sketch of crispy golden flaky Indian puff patties with spiced potato-pea filling, mint chutney, and tangy dip',
  },
  {
    id: 'samosa-counter',
    name: 'Hot Samosa & Chaat Counter',
    category: 'street',
    badge: 'Min. 50 Plates',
    description:
      'Flaky, hand-folded Punjabi and crisp mini samosas fried in small fresh batches throughout the event—served piping hot at live counters or delivered fresh for corporate & home bulk orders.',
    highlights: ['Small-Batch Frying', 'Classic Aloo & Corn-Cheese Fillings', 'Live Stall or Bulk Tray'],
    aspect: '4/3',
    imageSrc: '/images/sketches/samosa.webp',
    imageWidth: 800,
    imageHeight: 600,
    imageAlt:
      'Editorial ink and watercolor sketch of golden flaky Punjabi samosas in a woven brass serving tray with fresh mint and chutney bowls',
  },
  {
    id: 'live-counters',
    name: 'Bespoke Live Stalls & Event Bulk Orders',
    category: 'street',
    badge: 'Custom Setup (As per Guest Count)',
    description:
      'Modular street-luxe setups combining Amul-butter pav bhaji, tawa pulao, crispy corn chaat, and snack platters—custom-designed for full on-site service or punctual Pune bulk delivery.',
    highlights: ['Modular Stall Branding', 'Jain & No-Onion/Garlic Options', 'Live Crew or Bulk Drop-Off'],
    aspect: '4/5',
    imageSrc: '/images/sketches/stall-setup.webp',
    imageWidth: 800,
    imageHeight: 1000,
    imageAlt:
      'Editorial ink and watercolor architectural sketch of a boutique evening food catering counter with warm string lights and a chef plating fresh snacks',
  },
];

export const QUALITY_PILLARS = [
  {
    eyebrow: '01 · Dairy Purity',
    title: '100% Amul Butter & 100% Amul Cheese',
    body: 'Every sandwich and snack is prepared in real Amul Butter and topped with genuine hand-grated Amul Cheese. Zero synthetic cheese blends, zero margarine, zero palm-oil spreads—ever.',
  },
  {
    eyebrow: '02 · Zero-Carryover Policy',
    title: 'Fresh Batches Only. Zero Reheating.',
    body: 'Whether we set up a live stall or dispatch a bulk party order, we prep exclusively for your event. Nothing is ever carried over from a previous booking or reheated from cold storage.',
  },
  {
    eyebrow: '03 · Zero Food Waste',
    title: 'Surplus Stock Donated Locally',
    body: 'Because we never carry inventory forward, any untouched surplus ingredients or prepared food at the close of your event are responsibly donated to local Pune community kitchens.',
  },
] as const;

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Choose Live Stalls or Bulk Orders',
    detail:
      'Pick per-plate favourites (Min. 50 Plates), Custom Setups, or drop-off party platters calibrated to your Pune venue and guest count.',
  },
  {
    step: '02',
    title: 'Send Your Event Brief on WhatsApp',
    detail:
      'Use the quick builder below to share your service format, event type, guest count, and date in under 30 seconds.',
  },
  {
    step: '03',
    title: 'Custom Quote & Fresh-Batch Execution',
    detail:
      'Receive a tailored menu plan and transparent pricing—executed live on-site or delivered piping hot across Pune with 100% Amul ingredients.',
  },
] as const;
