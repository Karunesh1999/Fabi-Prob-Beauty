export interface ServiceItem {
  id: string
  name: string
  category: 'Hair Services' | 'Color' | 'Beauty' | 'Bridal'
  shortDesc: string
  fullDesc: string
  image: string
  highlights: string[]
  tagline: string
  techniques?: { title: string; subtitle: string }[]
}

export const IMAGES = {
  welcomeHero: '/images/welcome-hero.jpg',
  homeHero: '/images/home-hero.jpg',
  hairCut: '/images/hair-cut.jpg',
  balayage: '/images/balayage.jpg',
  extensions: '/images/extensions.jpg',
  keratin: '/images/keratin.jpg',
  highlights: '/images/highlights.jpg',
  bridal: '/images/bridal.jpg',
  makeup: '/images/makeup.jpg',
  eyebrow: '/images/eyebrow.jpg',
  beforeBalayage: '/images/before-1.jpg',
  afterBalayage: '/images/after-1.jpg',
  beforeTransform2: '/images/before-2.jpg',
  afterTransform2: '/images/after-2.jpg',
  salonInterior: '/images/salon-interior.jpg',
  fabiPortrait: '/images/fabi-portrait.jpg',
  journalScalp: '/images/journal-scalp.jpg',
  journalSpring: '/images/journal-spring.jpg',
  journalBlowout: '/images/journal-blowout.jpg',
  journalRepair: '/images/journal-repair.jpg',
  studioMap: '/images/studio-map.jpg',
  work1: '/images/work-1.jpg',
  work2: '/images/work-2.jpg',
  work3: '/images/work-3.jpg',
  work4: '/images/work-4.jpg',
  work5: '/images/work-5.jpg',
  work6: '/images/work-6.jpg',
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'hair-cut',
    name: 'Hair Cut',
    category: 'Hair Services',
    shortDesc: 'Tailored cut & style finish',
    fullDesc: 'Tailored cut and finish designed for your face shape and lifestyle.',
    image: IMAGES.hairCut,
    highlights: ['Consultation included', 'Wash & style finish', 'Ideal for a refresh'],
    tagline: 'Architectural shaping tailored to bone structure and texture.',
  },
  {
    id: 'balayage',
    name: 'Balayage',
    category: 'Color',
    shortDesc: 'Hand-painted sun-kissed color',
    fullDesc: 'Custom hand-painted highlights that grow out seamlessly.',
    image: IMAGES.balayage,
    highlights: ['Natural, sun-kissed look', 'Low maintenance', 'No-bleach option'],
    tagline: 'Color & Dimension',
    techniques: [
      { title: 'Balayage', subtitle: 'Sun-kissed hand-painting' },
      { title: 'Highlights', subtitle: 'Full, partial & babylights' },
      { title: 'Grey Blending', subtitle: 'Soft natural coverage' },
      { title: 'Color Correction', subtitle: 'Restorative tone balance' },
    ],
  },
  {
    id: 'extensions',
    name: 'Extensions',
    category: 'Hair Services',
    shortDesc: 'Sew-in, I-Tip, K-Tip & Tape',
    fullDesc: 'Instant volume and length using high-quality human hair.',
    image: IMAGES.extensions,
    highlights: ['Sew-in, I-Tip, K-Tip, Tape', 'Color matching', 'Consultation required'],
    tagline: 'Seamless volume and length with exact color matching.',
  },
  {
    id: 'keratin',
    name: 'Keratin',
    category: 'Hair Services',
    shortDesc: 'Smooth, frizz-free shine',
    fullDesc: 'Transform frizzy, unmanageable hair into smooth, shiny hair.',
    image: IMAGES.keratin,
    highlights: ['Formaldehyde-free options', 'Lasts ~3–5 months', 'Reduces drying time'],
    tagline: 'Smoothing & Restoration',
  },
  {
    id: 'highlights',
    name: 'Highlights',
    category: 'Color',
    shortDesc: 'Full, partial & babylights',
    fullDesc: 'Brighten your look with expertly placed foils or painting.',
    image: IMAGES.highlights,
    highlights: ['Full or partial', 'Babylights available', 'Dimensional color'],
    tagline: 'Dimensional Brightness',
  },
  {
    id: 'bridal',
    name: 'Bridal',
    category: 'Bridal',
    shortDesc: 'Bespoke bridal styling',
    fullDesc: 'Bespoke bridal styling for your unforgettable day.',
    image: IMAGES.bridal,
    highlights: ['Trial run included', 'On-site services', 'Party packages'],
    tagline: 'Timeless Bridal Artistry',
  },
  {
    id: 'makeup',
    name: 'Makeup',
    category: 'Beauty',
    shortDesc: 'Natural or glam event wear',
    fullDesc: 'Professional makeup for events, shoots, and parties.',
    image: IMAGES.makeup,
    highlights: ['Natural or glam looks', 'Long-lasting wear', 'Premium products'],
    tagline: 'Editorial & Event Glam',
  },
  {
    id: 'eyebrow',
    name: 'Eyebrow',
    category: 'Beauty',
    shortDesc: 'Shaping, lamination & tint',
    fullDesc: 'Professional eyebrow shaping, lamination, and tinting.',
    image: IMAGES.eyebrow,
    highlights: ['Shaping & waxing', 'Lamination', 'Tinting'],
    tagline: 'Precision Brow Framing',
  },
]

export const MENU_ITEMS = [
  {
    category: 'Haircuts',
    title: 'Signature Haircut & Finish',
    subtitle: 'Consultation, wash & tailored blowout',
    tier: '[By Consultation]',
  },
  {
    category: 'Balayage',
    title: 'Custom Balayage',
    subtitle: 'Hand-painted or no-bleach virgin hair',
    tier: '[By Consultation]',
  },
  {
    category: 'Color',
    title: 'Full & Partial Highlights',
    subtitle: 'Foil placement & babylights',
    tier: '[By Consultation]',
  },
  {
    category: 'Extensions',
    title: 'Luxury Extensions',
    subtitle: 'Sew-in, I-Tip, K-Tip, Tape-in, Ice',
    tier: '[By Consultation]',
  },
  {
    category: 'Keratin',
    title: 'Keratin & Smoothing',
    subtitle: 'Formaldehyde-free · Lasts 3–5 months',
    tier: '[By Consultation]',
  },
  {
    category: 'Bridal',
    title: 'Bridal, Makeup & Eyebrow',
    subtitle: 'Trials, event glam, lamination & tint',
    tier: '[By Consultation]',
  },
]

export const REVIEWS = [
  {
    initials: 'SJ',
    name: 'Sarah J.',
    source: 'Google Review',
    quote:
      '"Absolutely the best balayage I\'ve had in NYC. Fabi is a true artist. The salon is beautiful and the service is impeccable."',
  },
  {
    initials: 'MK',
    name: 'Michelle K.',
    source: 'Yelp Review',
    quote:
      '"The atmosphere is so relaxing and the results are stunning. Highly recommend the extensions! Fabi matched my color perfectly."',
  },
  {
    initials: 'AR',
    name: 'Amanda R.',
    source: 'Google Review',
    quote:
      '"Finally found a stylist who understands texture. My keratin treatment changed my life. Worth every penny for this level of expertise."',
  },
]

export const JOURNAL_ARTICLES = [
  {
    id: 'scalp-health',
    category: 'Hair Health',
    featured: true,
    date: 'Spring 2026',
    title: 'Why Scalp Health is the New Skincare',
    excerpt:
      'Discover how balanced scalp rituals create the foundation for glossy, resilient hair growth.',
    image: IMAGES.journalScalp,
  },
  {
    id: 'spring-hair-refresh',
    category: 'Color',
    featured: false,
    date: 'Spring 2026',
    title: 'Spring Hair Refresh: Transitioning Your Color',
    excerpt: 'Soften winter tones with sun-lit dimension and low-maintenance glossing.',
    image: IMAGES.journalSpring,
  },
  {
    id: 'long-lasting-blowout',
    category: 'Styling',
    featured: false,
    date: 'NYC Styling',
    title: "The Busy New Yorker's Guide to a Long-Lasting Blowout",
    excerpt: 'Prep, silk pillowcases, and humidity-proofing tips for multi-day volume.',
    image: IMAGES.journalBlowout,
  },
  {
    id: 'hair-repair',
    category: 'Hair Health',
    featured: false,
    date: 'Restoration',
    title: 'Hair Repair and Chemically Damaged Hair',
    excerpt: 'Rebuilding disulfide bonds with Olaplex, K18, and targeted protein care.',
    image: IMAGES.journalRepair,
  },
]

export const TRUSTED_BRANDS = [
  'Olaplex',
  'K18',
  'Milbon',
  'Amika',
  'Schwarzkopf',
  'Bellami',
  'Brazilian Blowout',
  'Magic Sleek',
  'Wella',
  "L'Oréal",
]

export const STUDIO_INFO = {
  name: 'Fabi Pro Beauty',
  neighborhood: 'Midtown Manhattan',
  addressLine1: '222 E 34th St #19',
  addressLine2: 'New York, NY 10016, USA',
  phoneDisplay: '+1 (845) 248-7549',
  phoneHref: 'tel:+18452487549',
  hours: 'Every Day, 9 AM – 7 PM',
  email: 'concierge@fabiprobeauty.com',
  instagram: '@fabiprobeauty',
}
