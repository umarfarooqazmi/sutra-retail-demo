/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the single place to rebrand this showcase for a new client.
 *  Brand, theme, contact details, copy, CTAs, WhatsApp templates and feature
 *  toggles all live here. Catalogue content lives in /src/data.
 *  Nothing in /src/components or /src/pages should contain client copy.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type FontPreset = 'cormorant-manrope' | 'playfair-dmsans' | 'bodoni-inter';

/** Font pairings that can be switched with `theme.fontPreset`. */
export const FONT_PRESETS: Record<FontPreset, { heading: string; body: string; googleFontsUrl: string }> = {
  'cormorant-manrope': {
    heading: "'Cormorant Garamond', 'Times New Roman', serif",
    body: "'Manrope', system-ui, sans-serif",
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap',
  },
  'playfair-dmsans': {
    heading: "'Playfair Display', Georgia, serif",
    body: "'DM Sans', system-ui, sans-serif",
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:wght@400;500;600;700&display=swap',
  },
  'bodoni-inter': {
    heading: "'Bodoni Moda', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600;700&display=swap',
  },
};

const fontPreset: FontPreset = 'cormorant-manrope';

export const site = {
  /* ── Brand ─────────────────────────────────────────────────────────────── */
  brand: {
    name: 'SUTRA & CO.',
    /** Short name used in the logo mark / favicon. */
    shortName: 'Sutra',
    tagline: 'Menswear, tailored in Mumbai since 1986',
    /** Set `logo.image` to a file in /public (e.g. '/images/store/logo.svg') to replace the text wordmark. */
    logo: { image: '' as string, alt: 'SUTRA & CO. — home' },
    favicon: '/favicon.svg',
    established: 'Est. 1986',
  },

  /* ── Theme tokens (become CSS variables) ───────────────────────────────── */
  theme: {
    colors: {
      background: '#E8DCC8', // Ivory
      surface: '#F1E8D9', // Lighter ivory for cards / bands
      ink: '#252321', // Charcoal text
      primary: '#651E2B', // Maroon accent
      primaryContrast: '#F6EFE3', // Text on maroon
      secondary: '#24372F', // Forest green — use sparingly
      accent: '#B18A54', // Muted gold — rare, decorative only
      line: 'rgba(37, 35, 33, 0.16)', // Hairlines and borders
    },
    fontPreset,
    fonts: FONT_PRESETS[fontPreset],
    /** Corner radius for cards/buttons. Keep small — this design avoids rounded "app" cards. */
    radius: '2px',
  },

  /* ── Feature toggles ───────────────────────────────────────────────────── */
  features: <Record<FeatureKey, boolean>>{
    showPrices: false,
    showLookbook: true,
    showTailoring: true,
    showFabricGuide: true,
    showBrandsWeCarry: true,
    /** Desktop floating WhatsApp button. Mobile always uses the bottom action bar. */
    showFloatingWhatsApp: true,
    /** Adds a Directions button to the mobile bottom bar. */
    showDirectionsInMobileBar: true,
  },

  /* ── Store & contact ───────────────────────────────────────────────────── */
  contact: {
    /** International format, digits only — used for wa.me and tel: links. DEMO NUMBER: replace before going live. */
    whatsappNumber: '919000000000',
    phoneDisplay: '+91 90000 00000',
    phoneDial: '+919000000000',
    email: 'hello@sutraandco.example',
    address: {
      line1: 'Ground Floor, Noor Mansion',
      line2: '24 Hill Road, Bandra West',
      city: 'Mumbai',
      postcode: '400050',
      state: 'Maharashtra',
      landmark: 'Opposite the old Bandra post office lane',
    },
    /** Google Maps embed — no API key needed. Replace the q= value with the client's place name or address. */
    mapEmbedUrl: 'https://www.google.com/maps?q=Hill+Road,+Bandra+West,+Mumbai+400050&output=embed',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Hill+Road,+Bandra+West,+Mumbai+400050',
    hours: [
      { days: 'Monday – Saturday', time: '11:00 am – 9:00 pm' },
      { days: 'Sunday', time: '12:00 pm – 8:00 pm' },
      { days: 'Fittings', time: 'By appointment, daily' },
    ],
    hoursNote: 'Open on most festival days — message us to confirm holiday timings.',
    socials: [
      { label: 'Instagram', handle: '@sutraandco', url: 'https://instagram.com/' },
      { label: 'Facebook', handle: 'Sutra & Co.', url: 'https://facebook.com/' },
      { label: 'YouTube', handle: 'Sutra & Co.', url: 'https://youtube.com/' },
    ],
  },

  currency: { symbol: '₹', locale: 'en-IN' },

  /* ── WhatsApp message templates ────────────────────────────────────────── */
  /** Tokens in {curly} braces are replaced at click time. */
  whatsapp: {
    general: 'Hello {brand}, I would like to know more about your collection.',
    product: 'Hello {brand}, I am interested in the {product} ({category}). Could you share the price and whether it is available in my size?',
    lookbook: 'Hello {brand}, I saw the look "{look}" in your {season} lookbook. Could you tell me more?',
    storeVisit: 'Hello {brand}, I would like to book a store visit / personal styling session. My preferred day and time is: ',
    tailoring: 'Hello {brand}, I would like to book a fitting for {service}. When can I come in?',
    fabric: 'Hello {brand}, I have a question about {fabric} fabric. ',
    brand: 'Hello {brand}, do you currently stock {brandName}? ',
    contactForm: 'Hello {brand}, my name is {name}.{phoneLine} I am enquiring about: {interest}. {message}',
  },

  /* ── CTA labels (reused across the site) ───────────────────────────────── */
  cta: {
    exploreCollections: 'Explore Collections',
    bookVisit: 'Book a Store Visit',
    personalStyling: 'Book Personal Styling',
    enquireWhatsApp: 'Enquire on WhatsApp',
    enquireLook: 'Enquire about this look',
    bookFitting: 'Book a Fitting',
    askWhatsApp: 'Ask us on WhatsApp',
    whatsapp: 'WhatsApp',
    call: 'Call',
    directions: 'Directions',
    getDirections: 'Get Directions',
    viewAll: 'View all',
  },

  /* ── Navigation ────────────────────────────────────────────────────────── */
  /** `feature` links are hidden automatically when that toggle is off. `more` items sit in the desktop "More" menu. */
  nav: [
    { label: 'Home', to: '/' },
    { label: 'Collections', to: '/collections' },
    { label: 'Lookbook', to: '/lookbook', feature: 'showLookbook' },
    { label: 'Tailoring', to: '/tailoring', feature: 'showTailoring' },
    { label: 'Visit Us', to: '/visit' },
    { label: 'Contact', to: '/contact' },
    { label: 'Fabric Guide', to: '/fabric-guide', feature: 'showFabricGuide', more: true },
    { label: 'Brands', to: '/brands', feature: 'showBrandsWeCarry', more: true },
    { label: 'Gallery', to: '/gallery', more: true },
    { label: 'About', to: '/about', more: true },
  ] as NavItem[],
  moreLabel: 'More',

  /* ── SEO ───────────────────────────────────────────────────────────────── */
  seo: {
    title: 'SUTRA & CO. — Menswear & Bespoke Tailoring, Bandra, Mumbai',
    description:
      'Kurtas, sherwanis, pathani suits and bespoke tailoring from a family-run Mumbai menswear house. Visit the Bandra store or enquire on WhatsApp.',
    /** Set to the production URL after deploying (used for canonical + Open Graph). */
    siteUrl: 'https://sutra-retail-demo.vercel.app',
    ogImage: '/og-image.jpg',
    lang: 'en-IN',
    locale: 'en_IN',
  },

  /* ── Home page copy ────────────────────────────────────────────────────── */
  hero: {
    eyebrow: 'Bandra, Mumbai · Est. 1986',
    headline: ['Cut for the', 'occasions that', 'matter.'],
    intro:
      'Three generations of menswear on Hill Road — hand-finished kurtas, wedding sherwanis and bespoke tailoring, fitted in person by people who know your name.',
    image: '/images/hero/hero-main.webp',
    imageAlt: 'Two men in hand-embroidered navy kurtas standing against a green lime-washed wall',
    secondaryImage: '/images/hero/hero-arches.webp',
    secondaryImageAlt: 'Carved white marble arches against a pale sky',
    caption: 'Festive Edit 2026 — Kashmiri aari embroidery',
  },

  home: {
    collections: { eyebrow: 'The Collections', title: 'Dressed for every chapter', intro: 'From the everyday kurta to the sherwani you will be photographed in for decades.' },
    brandIntro: {
      eyebrow: 'Our House',
      quote: 'A good garment is a quiet promise — it should fit on the first day and still feel like yours on the hundredth.',
      body:
        'Sutra began as a two-table tailoring shop on Hill Road. Today it is a menswear house with an in-store atelier, but the method has not changed: honest fabric, generous seams and a fitting room where nobody is rushed.',
      stats: [
        { value: '40', label: 'years on Hill Road' },
        { value: '12', label: 'master tailors in-house' },
        { value: '40k+', label: 'garments fitted' },
      ],
      image: '/images/tailoring/master-tailor.webp',
      imageAlt: 'An elderly master tailor in a white kurta stitching a bandhani fabric on a treadle sewing machine',
    },
    featured: { eyebrow: 'In Store Now', title: 'Featured pieces', intro: 'A few favourites from this season. Every piece can be altered to fit, usually within 48 hours.' },
    craft: {
      eyebrow: 'Craftsmanship',
      title: 'It starts with the cloth',
      body:
        'We buy directly from weavers in Banaras, Lucknow and Kutch. Ask us why a khadi breathes, why raw silk holds a crease, or which cotton survives a Mumbai monsoon — we will show you, swatch in hand.',
      link: 'Read the Fabric Guide',
      images: [
        { src: '/images/fabrics/block-print.webp', alt: 'Hand-carved wooden block-printing stamps with floral and paisley motifs' },
        { src: '/images/gallery/g-loom.webp', alt: 'Close-up of teal warp threads stretched on a handloom' },
      ],
    },
    lookbook: { eyebrow: 'Lookbook', link: 'View the full lookbook' },
    tailoring: {
      eyebrow: 'Tailoring & Alterations',
      title: 'Made to your measure, in our own atelier',
      body: 'Custom kurtas in a week. Sherwanis in three. Alterations while you wait. Every garment is cut and finished upstairs, by tailors who have been with us for decades.',
      image: '/images/tailoring/cutting-table.webp',
      imageAlt: 'A tailor with a measuring tape around his neck cutting fabric on a wooden table',
      link: 'Explore tailoring services',
    },
    brands: { eyebrow: 'Also in store', title: 'Labels we carry', link: 'See all brands' },
    store: {
      eyebrow: 'Visit the Store',
      title: 'Come in. Try it on. Take your time.',
      body: 'Tea is always on, the fitting rooms are generous and our tailors are a staircase away.',
      image: '/images/store/store-interior.webp',
      imageAlt: 'Warmly lit menswear boutique with shirts and ties on wooden rails',
    },
    testimonials: { eyebrow: 'Kind words' },
  },

  /* ── Inner page headers & copy ─────────────────────────────────────────── */
  pages: {
    collections: {
      eyebrow: 'Collections',
      title: 'The Sutra wardrobe',
      intro: 'Browse by category, then message us about anything that catches your eye. Sizes, colours and alterations are confirmed in person or on WhatsApp.',
      filterAll: 'All',
      filterLabel: 'Filter by category',
      empty: 'No pieces in this category yet — message us and we will show you what is in store.',
      closing: { title: 'Prefer to see it in person?', body: 'Book a personal styling slot and we will have your sizes pulled and pressed before you arrive.' },
    },
    lookbook: {
      closing: { title: 'Want this look for your occasion?', body: 'Bring the lookbook to the store — we will style it to you, and tailor it if needed.' },
    },
    tailoring: {
      eyebrow: 'Tailoring & Alterations',
      title: 'The atelier upstairs',
      intro:
        'Bespoke stitching, wedding commissions and precise alterations — cut by hand, finished by hand, fitted in person. Bring your own fabric or choose from ours.',
      heroImage: '/images/tailoring/master-tailor.webp',
      heroImageAlt: 'Master tailor at a treadle sewing machine in the atelier',
      servicesTitle: 'Services',
      turnaroundLabel: 'Turnaround',
      priceLabel: 'From',
      howTitle: 'How it works',
      steps: [
        { title: 'Consultation', body: 'Tell us the occasion, the date and how you like to wear things. We sketch, suggest and listen.' },
        { title: 'Measurements', body: 'Twenty-plus measurements taken by a senior tailor, noted for your file so future orders are effortless.' },
        { title: 'Fabric & design', body: 'Choose from our cloth room or bring your own. Collars, plackets, linings and embroidery are decided together.' },
        { title: 'Trial & delivery', body: 'A baste fitting, then a final trial. We adjust until it is right — then press, pack and hand it over.' },
      ],
      weddingTitle: 'Wedding & festive bespoke',
      weddingBody:
        'For grooms, families and wedding parties we run a dedicated bespoke calendar: coordinated colour stories, matching safas and stoles, multiple trials and a final pressing on the morning of the ceremony if you need it.',
      weddingPoints: ['Groom & family coordination', 'Hand zardozi, aari and dabka work', 'Two trials included', 'Priority alterations during wedding week'],
      gallery: [
        { src: '/images/tailoring/pattern-tape.webp', alt: 'Measuring tape coiled on a paper pattern on a drafting table' },
        { src: '/images/tailoring/thimble.webp', alt: 'A metal thimble resting on a vintage inch tape' },
        { src: '/images/tailoring/machine.webp', alt: 'Sewing machine and measuring tape lit by a single lamp' },
      ],
      note: 'Prices are indicative and depend on fabric, embroidery and urgency. Final quotes are confirmed at consultation.',
    },
    fabricGuide: {
      eyebrow: 'Fabric Guide',
      title: 'Know your cloth',
      intro: 'A short field guide to the fabrics we stock and stitch most — how they feel, when to wear them and how to look after them.',
      labels: { feel: 'Feel', season: 'Best for', care: 'Care' },
      closing: { title: 'Not sure which fabric suits your occasion?', body: 'Send us the date and the venue — we will suggest three options and keep swatches ready for you.' },
    },
    brands: {
      eyebrow: 'Brands We Carry',
      title: 'Labels on our shelves',
      intro: 'Alongside our own label, we stock a small edit of makers we trust. Ask on WhatsApp about current stock for any brand.',
      note: 'Demo note: these brand names are fictitious placeholders shown as text wordmarks.',
    },
    about: {
      eyebrow: 'About',
      title: 'Three generations, one fitting room',
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Inside Sutra',
      intro: 'Cloth, craft and the corners of our store.',
      close: 'Close',
      next: 'Next image',
      prev: 'Previous image',
    },
    visit: {
      eyebrow: 'Visit Us',
      title: 'Find us on Hill Road',
      intro: 'Walk in any day, or book a personal styling slot and we will have everything ready for you.',
      hoursTitle: 'Opening hours',
      addressTitle: 'Address',
      contactTitle: 'Talk to us',
      mapTitle: 'Map showing the SUTRA & CO. store location',
      mapLoading: 'Loading map…',
      images: [
        { src: '/images/store/store-interior.webp', alt: 'Warmly lit store interior with rails of shirts and ties' },
        { src: '/images/store/store-shirts.webp', alt: 'Floor-to-ceiling shelves of folded printed shirts' },
        { src: '/images/store/store-facade.webp', alt: 'Carved sandstone facade with arched windows' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Say hello',
      intro: 'The fastest way to reach us is WhatsApp — a real person replies, usually within the hour during store hours.',
      formTitle: 'Send an enquiry',
      formIntro: 'This opens WhatsApp (or your email app) with your message filled in — nothing is stored on this website.',
      fields: { name: 'Your name', phone: 'Phone (optional)', interest: 'I am interested in', message: 'Message' },
      interests: ['Ready-to-wear', 'Wedding / sherwani', 'Custom tailoring', 'Alterations', 'Store visit / styling', 'Something else'],
      sendWhatsApp: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      emailSubject: 'Enquiry from the website',
      required: 'Please add your name so we know who to reply to.',
    },
    notFound: { title: 'This page has wandered off', body: 'The link may be old or the page may be switched off for this store.', home: 'Back to home' },
  },

  /* ── Shared bands ──────────────────────────────────────────────────────── */
  storeVisitCta: {
    eyebrow: 'Personal Styling',
    title: 'Book a store visit',
    body: 'Reserve a quiet hour with a stylist. We pull your sizes, keep tea ready and have a tailor on hand for fittings.',
  },

  footer: {
    blurb: 'A family-run menswear house and tailoring atelier in Bandra, Mumbai.',
    explore: 'Explore',
    visit: 'Visit',
    follow: 'Follow',
    rights: 'All rights reserved.',
    credits: 'Photography credits',
    demoNote: 'Demo showcase — brand, contact details and catalogue are placeholders.',
  },

  /** Small UI labels (kept here so no copy is hard-coded in components). */
  labels: {
    priceOnRequest: 'Price on request',
    enquirePrice: 'Pricing depends on fabric, embroidery and urgency — message us on WhatsApp for a quote.',
    price: 'Price',
    onRequest: 'On request',
    piece: 'piece',
    pieces: 'pieces',
    look: 'Look',
    askAbout: 'Ask on WhatsApp about',
    ourStory: 'Our story',
    fabricsNav: 'Fabrics',
    storePhotos: 'Store photographs',
    whatsapp: 'WhatsApp',
    email: 'Email',
    on: 'on',
    phone: 'Phone',
    openLarger: 'open larger view',
    creditsLine: 'Photography from Unsplash (Unsplash License) by',
    primaryNav: 'Primary',
    mobileNav: 'Mobile',
  },

  /** Text for accessible labels on icon-only controls. */
  a11y: {
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    whatsappFloating: 'Chat with us on WhatsApp',
    skip: 'Skip to content',
    actionBar: 'Quick contact',
  },
};

export type FeatureKey =
  | 'showPrices'
  | 'showLookbook'
  | 'showTailoring'
  | 'showFabricGuide'
  | 'showBrandsWeCarry'
  | 'showFloatingWhatsApp'
  | 'showDirectionsInMobileBar';

export type NavItem = {
  label: string;
  to: string;
  feature?: FeatureKey;
  more?: boolean;
};

export type SiteConfig = typeof site;
