/**
 * EDITORIAL CONTENT — lookbook, tailoring, fabrics, brands, gallery, about, testimonials.
 * Replace images by keeping the same filename in /public/images/<folder>/ or by
 * changing the paths below.
 */

/* ── Lookbook ─────────────────────────────────────────────────────────────── */
export type LookBlock =
  | { type: 'full'; image: string; alt: string; title: string; caption: string }
  | { type: 'split'; image: string; alt: string; title: string; caption: string; reverse?: boolean }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'pair'; images: { image: string; alt: string; title: string; caption: string }[] };

export const lookbook = {
  season: 'Festive Edit 2026',
  eyebrow: 'Lookbook',
  title: 'Festive Edit 2026',
  intro:
    'Ivory, midnight and the colour of turmeric. This season we went back to the things our grandfathers wore well — generous cuts, honest embroidery, cloth that moves — and tailored them for the way men celebrate now.',
  cover: '/images/lookbook/look-01.webp',
  coverAlt: 'Ivory embroidered sherwani on a hanger at a gilded doorway framed by bougainvillea',
  blocks: [
    {
      type: 'full',
      image: '/images/lookbook/look-01.webp',
      alt: 'Ivory sherwani with a pearl mala hanging in a doorway framed by bougainvillea',
      title: 'The Ivory Hour',
      caption: 'Silk sherwani with tonal zardozi and a three-strand pearl mala. Made to measure in four weeks.',
    },
    {
      type: 'split',
      image: '/images/lookbook/look-02.webp',
      alt: 'Man in an ivory kurta with embroidered cuffs leaning on a railing',
      title: 'Morning Raw Silk',
      caption: 'The raw silk kurta, worn easy — sleeves loose, pyjama cropped, shoes polished.',
    },
    { type: 'quote', text: 'Celebration is not loud. It is a collar that sits right and a sleeve that falls exactly where it should.', attribution: 'Head Tailor, Sutra Atelier' },
    {
      type: 'split',
      image: '/images/lookbook/look-03.webp',
      alt: 'Man in a black velvet sherwani with gold borders and a matching turban',
      title: 'Midnight Velvet',
      caption: 'For winter weddings: velvet, gold dabka borders and a safa matched in the atelier.',
      reverse: true,
    },
    {
      type: 'pair',
      images: [
        {
          image: '/images/lookbook/look-05.webp',
          alt: 'Man in a champagne brocade indo-western at night',
          title: 'Reception Brocade',
          caption: 'Champagne brocade, cut long and lean.',
        },
        {
          image: '/images/lookbook/look-06.webp',
          alt: 'Man in a mint mirror-work kurta in a garden',
          title: 'Mehendi Mint',
          caption: 'Mirror-work on cotton-silk, for the daytime functions.',
        },
      ],
    },
    {
      type: 'full',
      image: '/images/lookbook/look-04.webp',
      alt: 'Three young men in coordinated maroon, mauve and slate kurtas on a terrace',
      title: 'Brothers, Coordinated',
      caption: 'Three colours, one family. We plan coordinated looks for groomsmen and cousins at no extra cost.',
    },
  ] as LookBlock[],
};

/* ── Tailoring services ───────────────────────────────────────────────────── */
export type TailoringService = { id: string; name: string; description: string; turnaround: string; priceFrom: number | null; whatsappLabel: string };

export const tailoringServices: TailoringService[] = [
  { id: 'kurta', name: 'Custom Kurtas & Kurta Sets', description: 'Your fabric or ours. Choose collar, length, placket and pockets — cut to your posture, not a size chart.', turnaround: '5–7 days', priceFrom: 1200, whatsappLabel: 'a custom kurta' },
  { id: 'sherwani', name: 'Sherwanis & Achkans', description: 'Fully structured, hand-finished sherwanis with optional zardozi, aari or dabka embroidery.', turnaround: '3–4 weeks', priceFrom: 14500, whatsappLabel: 'a bespoke sherwani' },
  { id: 'pathani', name: 'Pathani Suits', description: 'Classic shirt-collar pathanis with roomy salwars — in cotton, linen or winter wool blends.', turnaround: '7–10 days', priceFrom: 1800, whatsappLabel: 'a pathani suit' },
  { id: 'suits', name: 'Suits, Bandhgalas & Blazers', description: 'Half-canvas construction, hand-set sleeves and a baste fitting. Indian and Western cuts.', turnaround: '2–3 weeks', priceFrom: 9500, whatsappLabel: 'a suit or bandhgala' },
  { id: 'shirts', name: 'Shirts & Trousers', description: 'Made-to-measure shirts and trousers with your preferred collar, cuff and rise. Pattern saved for re-orders.', turnaround: '5–7 days', priceFrom: 950, whatsappLabel: 'shirts and trousers' },
  { id: 'alterations', name: 'Alterations', description: 'Shortening, tapering, re-sizing and repairs on garments bought anywhere. Small jobs while you wait.', turnaround: 'Same day – 72 hrs', priceFrom: 250, whatsappLabel: 'alterations' },
];

/* ── Fabric guide ─────────────────────────────────────────────────────────── */
export type Fabric = { id: string; name: string; what: string; feel: string; season: string; care: string; image: string; imageAlt: string };

export const fabrics: Fabric[] = [
  { id: 'cotton', name: 'Cotton', what: 'Spun from the cotton plant boll and woven plain, twill or as fine mulmul. The backbone of Indian menswear.', feel: 'Soft, breathable, matte; gets softer with every wash.', season: 'Summer and monsoon; daily wear, office, puja, haldi.', care: 'Machine wash cold, dry in shade, iron while slightly damp.', image: '/images/fabrics/cotton.webp', imageAlt: 'Close-up of soft ivory cotton fabric folds' },
  { id: 'silk', name: 'Silk', what: 'Natural protein fibre reeled from cocoons — we stock Banarasi, raw (dupion) and art-silk blends.', feel: 'Smooth with a natural lustre; raw silk has a gentle slub and crisp hand.', season: 'Weddings, receptions and festive evenings, year round.', care: 'Dry clean only. Store folded in muslin, away from direct sunlight.', image: '/images/fabrics/silk.webp', imageAlt: 'Champagne silk fabric with soft, lustrous folds' },
  { id: 'linen', name: 'Linen', what: 'Woven from flax fibres, one of the oldest textiles in the world. Cooler than cotton and very strong.', feel: 'Crisp and airy, with a characteristic relaxed crumple.', season: 'Peak summer, daytime functions and travel.', care: 'Gentle wash, line dry, iron on high while damp — or embrace the creases.', image: '/images/fabrics/linen.webp', imageAlt: 'Close-up of beige linen fabric showing its woven texture' },
  { id: 'khadi', name: 'Khadi', what: 'Hand-spun, hand-woven cloth — usually cotton, sometimes silk or wool. Each bolt is slightly different.', feel: 'Textured and lightly irregular; warm in winter, cool in summer.', season: 'All seasons; especially loved for kurtas and Nehru jackets.', care: 'Hand wash or gentle cycle, starch lightly for a crisp finish.', image: '/images/fabrics/khadi.webp', imageAlt: 'Close-up of hand-woven cream khadi showing slubbed texture' },
  { id: 'block-print', name: 'Hand Block Print', what: 'Cotton printed by hand with carved wooden blocks — a Rajasthani and Gujarati tradition.', feel: 'Soft cotton with gently uneven, characterful prints.', season: 'Summer, casual weekends and daytime family functions.', care: 'Wash separately the first few times in cold water; dry inside-out in shade.', image: '/images/fabrics/block-print.webp', imageAlt: 'Carved wooden printing blocks with intricate white motifs' },
  { id: 'embroidered', name: 'Hand Embroidery', what: 'Surface work done by hand — chikankari, kantha, aari and zardozi — on cotton, silk or velvet bases.', feel: 'Raised, tactile detail; weight depends on the density of work.', season: 'Festive and wedding wear; lighter chikan for summer events.', care: 'Dry clean heavy work; hand wash chikankari gently. Never wring.', image: '/images/fabrics/hand-embroidery.webp', imageAlt: 'Close-up of dense hand-stitched embroidery in black, red and ivory threads' },
];

/* ── Brands (text wordmarks; fictitious demo names) ───────────────────────── */
export type Brand = { name: string; style: 'serif' | 'serif-italic' | 'sans' | 'sans-wide' | 'mono'; note?: string };

export const brands: Brand[] = [
  { name: 'Rangrez & Sons', style: 'serif' },
  { name: 'NOORBAGH', style: 'sans-wide' },
  { name: 'Kashi Handloom Guild', style: 'serif-italic' },
  { name: 'Mehrab', style: 'serif' },
  { name: 'TAANBAAN', style: 'mono' },
  { name: 'Dhaaga Works', style: 'sans' },
  { name: 'Indigo Ghat', style: 'serif-italic' },
  { name: 'KHAYAAL', style: 'sans-wide' },
];

/* ── Gallery ──────────────────────────────────────────────────────────────── */
export type GalleryImage = { src: string; alt: string; tall?: boolean };

export const gallery: GalleryImage[] = [
  { src: '/images/gallery/g-boutique.webp', alt: 'Warm-lit boutique wall of shirts, ties and folded knits' },
  { src: '/images/gallery/g-blocks.webp', alt: 'Hand-carved wooden printing blocks', tall: true },
  { src: '/images/gallery/g-fabrics.webp', alt: 'Bolts of printed and handwoven fabric hanging side by side' },
  { src: '/images/gallery/g-sherwani-door.webp', alt: 'Ivory sherwani hanging at a gilded doorway', tall: true },
  { src: '/images/gallery/g-teal-silk.webp', alt: 'Teal silk satin in soft folds' },
  { src: '/images/gallery/g-pocket.webp', alt: 'Detail of a navy jacket pocket with a silk pocket square and chain' },
  { src: '/images/gallery/g-shirts-wall.webp', alt: 'Shelves stacked with folded printed shirts', tall: true },
  { src: '/images/gallery/g-loom.webp', alt: 'Teal warp threads on a handloom' },
  { src: '/images/gallery/g-hangers.webp', alt: 'Wooden hangers on a brass rail in warm light' },
  { src: '/images/gallery/g-dress-shirts.webp', alt: 'Row of dress shirts in blues and whites on hangers' },
  { src: '/images/gallery/g-haveli.webp', alt: 'Carved sandstone haveli facade with arched windows' },
  { src: '/images/gallery/g-bw-shirts.webp', alt: 'Black and white photo of shirts on wooden hangers' },
  { src: '/images/gallery/g-ivory-silk.webp', alt: 'Ivory silk with a soft sheen' },
];

/* ── About ────────────────────────────────────────────────────────────────── */
export const about = {
  lead: 'In 1986, Abdul Rasheed Sheikh rented two tables and a treadle machine on Hill Road. He measured every customer himself, wrote their numbers in a cloth-bound register, and asked them to come back for a second fitting whether they needed one or not.',
  heroImage: '/images/hero/hero-arches.webp',
  heroImageAlt: 'White marble arches with scalloped profiles against a pale sky',
  chapters: [
    {
      year: '1986',
      title: 'Two tables on Hill Road',
      body: 'Sutra started as a neighbourhood tailor stitching shirts and safari suits. Word travelled the old way — one well-fitted wedding guest at a time.',
      image: '/images/tailoring/master-tailor.webp',
      imageAlt: 'Elderly master tailor stitching at a treadle machine',
    },
    {
      year: '2004',
      title: 'From atelier to menswear house',
      body: 'The second generation added ready-to-wear: kurtas, sherwanis and jackets, sourced directly from weavers in Banaras, Lucknow and Kutch, and altered in-house before they leave the shop.',
      image: '/images/gallery/g-fabrics.webp',
      imageAlt: 'Bolts of printed and handwoven fabric',
    },
    {
      year: 'Today',
      title: 'A third generation at the cutting table',
      body: 'The register is digital now, but the method is the same: honest cloth, generous seams, and a fitting room where nobody is hurried.',
      image: '/images/tailoring/cutting-table.webp',
      imageAlt: 'Tailor cutting cloth on a wooden table',
    },
  ],
  philosophyTitle: 'What we believe',
  philosophy: [
    { title: 'Fit before fashion', body: 'A modest kurta that fits beautifully will always outshine an expensive one that does not. Every ready-to-wear piece includes complimentary basic alterations.' },
    { title: 'Know the cloth', body: 'We buy from weavers we have visited, and we will always tell you exactly what a fabric is — and isn’t.' },
    { title: 'Made to last', body: 'Wide seam allowances, reinforced buttons and hand-finished hems, so a garment can be let out, re-cut and passed on.' },
    { title: 'Time is part of service', body: 'Tea, a seat for your family and no pressure to buy. Many of our customers first came in with their fathers.' },
  ],
  signature: '— The Sheikh family',
};

/* ── Testimonials ─────────────────────────────────────────────────────────── */
export const testimonials = [
  { quote: 'They made my sherwani and my father’s achkan for the same wedding — both fitted perfectly on the first trial. The calmest part of the whole month.', name: 'Imran K.', detail: 'Groom, December 2025' },
  { quote: 'I have bought every Eid kurta here for twelve years. They still have my measurements and still ask about my mother.', name: 'Faisal A.', detail: 'Bandra West' },
  { quote: 'Brought a jacket from another store for alteration and walked out with it looking custom-made, the same afternoon.', name: 'Rohan M.', detail: 'Khar' },
];
