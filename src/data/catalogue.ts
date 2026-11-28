/**
 * CATALOGUE — collections and products.
 * Images live in /public/images/{collections,products}/ — replace a file with the
 * same name, or point `image` at a new file. Set `price: null` to hide a price
 * for a single product (or turn off `features.showPrices` in site.config).
 */

export type Collection = {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Product = {
  id: string;
  name: string;
  collection: Collection['id'];
  description: string;
  price: number | null;
  image: string;
  imageAlt: string;
  featured?: boolean;
  tag?: string;
};

export const collections: Collection[] = [
  {
    id: 'kurtas',
    name: 'Everyday Kurtas',
    description: 'Breathable cotton, linen and chikankari kurtas for office Fridays, family dinners and everything in between.',
    image: '/images/collections/kurtas.webp',
    imageAlt: 'Man in an ivory kurta with embroidered collar leaning on a bridge railing',
  },
  {
    id: 'wedding',
    name: 'Wedding & Sherwanis',
    description: 'Hand-embellished sherwanis, achkans and safas for grooms and the men who stand beside them.',
    image: '/images/collections/wedding.webp',
    imageAlt: 'Groom in an ivory embroidered sherwani and stole walking down a flower-lined aisle',
  },
  {
    id: 'festive-jackets',
    name: 'Festive Jackets & Indo-Western',
    description: 'Brocade bandhgalas, Nehru jackets and prince coats that bridge the ceremony and the reception.',
    image: '/images/collections/festive-jackets.webp',
    imageAlt: 'Man in an olive brocade jacket with a red and gold stole',
  },
  {
    id: 'kurta-sets',
    name: 'Kurta Sets & Pathanis',
    description: 'Matched kurta-pyjama and pathani sets, cut generously for Eid, puja season and family functions.',
    image: '/images/collections/kurta-sets.webp',
    imageAlt: 'Three young men in maroon, mauve and slate-blue kurtas on a terrace',
  },
  {
    id: 'formals',
    name: 'Tailored Formals',
    description: 'Suits, blazers and shirts cut in our atelier — for boardrooms, receptions and everything formal.',
    image: '/images/collections/formals.webp',
    imageAlt: 'Navy shawl-lapel jacket with a paisley lining hanging against a teal wall',
  },
];

export const products: Product[] = [
  {
    id: 'saffron-chikankari-kurta',
    name: 'Saffron Chikankari Kurta',
    collection: 'kurtas',
    description: 'Lucknowi hand chikankari with fine sequin highlights on soft cotton. Paired with ivory straight pants.',
    price: 3450,
    image: '/images/products/chikankari-kurta-saffron.webp',
    imageAlt: 'Man in a saffron-yellow chikankari kurta and white pants against a white backdrop',
    featured: true,
    tag: 'Haldi favourite',
  },
  {
    id: 'mint-mirror-kurta',
    name: 'Mint Mirror-Work Kurta',
    collection: 'kurtas',
    description: 'Pastel mint cotton-silk with all-over thread and mirror detailing. Side slits, mandarin collar.',
    price: 3890,
    image: '/images/products/mint-chikan-kurta.webp',
    imageAlt: 'Man in a mint green embroidered kurta leaning on a tree branch',
    featured: true,
  },
  {
    id: 'ivory-raw-silk-kurta',
    name: 'Ivory Raw Silk Kurta',
    collection: 'kurtas',
    description: 'Raw silk with a hand-embroidered collar, placket and cuffs. Our best-selling festive kurta.',
    price: 4250,
    image: '/images/products/ivory-raw-silk-kurta.webp',
    imageAlt: 'Man in an ivory raw silk kurta with embroidered collar and cuffs',
    featured: true,
    tag: 'Bestseller',
  },
  {
    id: 'noir-jacquard-kurta',
    name: 'Noir Jacquard Kurta',
    collection: 'kurtas',
    description: 'Tonal self-woven jacquard in deep black with contrast metal buttons. Short-length, smart-casual.',
    price: 2650,
    image: '/images/products/noir-jacquard-kurta.webp',
    imageAlt: 'Young man in a black jacquard kurta standing in front of a brick wall',
  },
  {
    id: 'cobalt-embroidered-kurta',
    name: 'Cobalt Embroidered Kurta',
    collection: 'kurtas',
    description: 'Bright cobalt handloom cotton with gold thread embroidery across the yoke and cuffs.',
    price: 2990,
    image: '/images/products/cobalt-embroidered-kurta.webp',
    imageAlt: 'Bearded man in sunglasses wearing a cobalt blue kurta with gold embroidery',
  },
  {
    id: 'lilac-kurta-brocade-jacket',
    name: 'Lilac Kurta with Brocade Jacket',
    collection: 'festive-jackets',
    description: 'A three-piece set: lilac cotton kurta and pyjama with a silver-woven brocade Nehru jacket.',
    price: 6950,
    image: '/images/products/lilac-kurta-brocade-jacket.webp',
    imageAlt: 'Man in a lilac kurta pyjama with a silver brocade Nehru jacket',
    featured: true,
    tag: 'Three-piece',
  },
  {
    id: 'royal-blue-pathani',
    name: 'Royal Blue Pathani Suit',
    collection: 'kurta-sets',
    description: 'Classic pathani with shirt collar, tonal embroidered placket and roomy salwar. Fine cotton-linen.',
    price: 3650,
    image: '/images/products/royal-blue-pathani.webp',
    imageAlt: 'Smiling man in a royal blue pathani suit against a beige backdrop',
    featured: true,
  },
  {
    id: 'ivory-zardozi-sherwani',
    name: 'Ivory Zardozi Sherwani',
    collection: 'wedding',
    description: 'Ivory silk sherwani with tonal resham and zardozi work, finished with a layered pearl mala.',
    price: 48500,
    image: '/images/products/ivory-zardozi-sherwani.webp',
    imageAlt: 'Ivory embroidered sherwani with a pearl necklace hanging at a gilded doorway framed by flowers',
    featured: true,
    tag: 'Groom',
  },
  {
    id: 'velvet-heritage-sherwani',
    name: 'Velvet Heritage Sherwani',
    collection: 'wedding',
    description: 'Midnight velvet open-front sherwani with dense gold borders over a black kurta. Statement winter wear.',
    price: 39500,
    image: '/images/products/velvet-heritage-sherwani.webp',
    imageAlt: 'Man in a black velvet sherwani with gold embroidered borders and a matching turban',
  },
  {
    id: 'champagne-indo-western',
    name: 'Champagne Brocade Indo-Western',
    collection: 'festive-jackets',
    description: 'Long-line indo-western in champagne brocade with a hand-embroidered pocket motif.',
    price: 18900,
    image: '/images/products/champagne-indo-western.webp',
    imageAlt: 'Man in a champagne brocade long jacket photographed at night against fairy lights',
  },
  {
    id: 'olive-brocade-prince-coat',
    name: 'Olive Brocade Prince Coat',
    collection: 'festive-jackets',
    description: 'Olive jacquard prince coat over a crisp white kurta — pair with a contrast stole for the sangeet.',
    price: 12500,
    image: '/images/products/olive-brocade-prince-coat.webp',
    imageAlt: 'Bearded man in an olive brocade coat with a red and gold stole',
  },
  {
    id: 'navy-shawl-lapel-jacket',
    name: 'Navy Shawl-Lapel Jacket',
    collection: 'formals',
    description: 'Textured navy dinner jacket with a paisley lining, pocket chain and silk pocket square.',
    price: 14500,
    image: '/images/products/navy-shawl-lapel-jacket.webp',
    imageAlt: 'Navy shawl-lapel jacket with paisley lining on a hanger',
    featured: true,
  },
];

export const collectionName = (id: string) => collections.find((c) => c.id === id)?.name ?? id;
