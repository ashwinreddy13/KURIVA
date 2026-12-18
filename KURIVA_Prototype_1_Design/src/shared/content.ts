// Sample content for KURIVA Prototype 1. All people, brands, prices and counts are fictional
// placeholder content for the prototype only.

export const BRAND = {
  name: 'KURIVA',
  tagline: 'Discover · Explore · Connect',
  projectName: 'KURIVA — Prototype 1 — Discovery & Affiliate Links',
  version: 'v1.0',
  date: 'December 2026',
} as const;

export type CategoryTone = 'Indigo' | 'Coral' | 'Navy';

export interface Category {
  id: string;
  name: string;
  shortName: string;
  count: string;
  icon: string;
  tone: CategoryTone;
}

export const CATEGORIES: Category[] = [
  { id: 'home', name: 'Home & Living', shortName: 'Home', count: '128 finds', icon: 'lamp', tone: 'Indigo' },
  { id: 'style', name: 'Style & Fashion', shortName: 'Style', count: '94 finds', icon: 'hanger', tone: 'Coral' },
  { id: 'tech', name: 'Tech & Gadgets', shortName: 'Tech', count: '76 finds', icon: 'headphones', tone: 'Navy' },
  { id: 'food', name: 'Food & Dining', shortName: 'Food', count: '112 finds', icon: 'cup', tone: 'Coral' },
  { id: 'beauty', name: 'Beauty & Wellness', shortName: 'Wellness', count: '88 finds', icon: 'leaf', tone: 'Indigo' },
  { id: 'travel', name: 'Travel & Places', shortName: 'Travel', count: '64 finds', icon: 'compass', tone: 'Navy' },
  { id: 'hobbies', name: 'Hobbies & Crafts', shortName: 'Hobbies', count: '52 finds', icon: 'palette', tone: 'Coral' },
  { id: 'learning', name: 'Learning & Books', shortName: 'Learning', count: '41 finds', icon: 'book', tone: 'Indigo' },
];

export interface Partner {
  id: string;
  name: string;
  monogram: string;
  category: string;
  specialty: string;
  location: string;
  bio: string;
  products: string;
  followers: string;
  rating: string;
  ratingCount: string;
  verified: boolean;
  coverVariant: number;
  logoVariant: number;
}

export const PARTNERS: Partner[] = [
  {
    id: 'loom',
    name: 'Loom & Light',
    monogram: 'LL',
    category: 'Home & Living',
    specialty: 'Lighting & decor',
    location: 'Bengaluru, India',
    bio: 'Small-batch lighting and thoughtful objects for slow, warm homes.',
    products: '42',
    followers: '8.6k',
    rating: '4.8',
    ratingCount: '312',
    verified: true,
    coverVariant: 1,
    logoVariant: 1,
  },
  {
    id: 'brew',
    name: 'Brew & Co.',
    monogram: 'BC',
    category: 'Food & Dining',
    specialty: 'Coffee & tableware',
    location: 'Pune, India',
    bio: 'Manual-brew essentials and stoneware made with local studios.',
    products: '28',
    followers: '5.2k',
    rating: '4.7',
    ratingCount: '204',
    verified: true,
    coverVariant: 2,
    logoVariant: 2,
  },
  {
    id: 'northline',
    name: 'Northline Audio',
    monogram: 'NA',
    category: 'Tech & Gadgets',
    specialty: 'Everyday audio',
    location: 'Hyderabad, India',
    bio: 'Considered audio for commutes, desks and long flights.',
    products: '19',
    followers: '12.4k',
    rating: '4.6',
    ratingCount: '487',
    verified: true,
    coverVariant: 3,
    logoVariant: 3,
  },
];

export interface Creator {
  id: string;
  name: string;
  handle: string;
  monogram: string;
  category: string;
  bio: string;
  posts: string;
  followers: string;
  following: string;
  avatarVariant: number;
  coverVariant: number;
}

export const CREATORS: Creator[] = [
  {
    id: 'maya',
    name: 'Maya Kapoor',
    handle: '@mayamakes.space',
    monogram: 'MK',
    category: 'Home & Living',
    bio: "Finding calm corners and objects that last. Sharing home finds I'd actually buy.",
    posts: '84',
    followers: '24.8k',
    following: '312',
    avatarVariant: 1,
    coverVariant: 1,
  },
  {
    id: 'arjun',
    name: 'Arjun Mehta',
    handle: '@arjun.tries',
    monogram: 'AM',
    category: 'Tech & Gadgets',
    bio: 'Honest everyday tech reviews. I test for weeks before I recommend anything.',
    posts: '57',
    followers: '18.3k',
    following: '201',
    avatarVariant: 2,
    coverVariant: 3,
  },
];

export interface Product {
  id: string;
  title: string;
  price: string;
  category: string;
  partnerId: string;
  art: string; // illustration key
  artVariant: number;
  description: string;
  highlights: string[];
  saves: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'arc-lamp',
    title: 'Arc Table Lamp',
    price: '₹4,499',
    category: 'Home & Living',
    partnerId: 'loom',
    art: 'lamp',
    artVariant: 1,
    description:
      'A softly curved table lamp with a warm, dimmable glow. Hand-finished in small batches for bedside tables, reading corners and slow evenings.',
    highlights: ['Warm white LED', 'Dimmable', '3-year warranty'],
    saves: '12 items',
  },
  {
    id: 'pour-over',
    title: 'Stoneware Pour-Over Set',
    price: '₹2,299',
    category: 'Food & Dining',
    partnerId: 'brew',
    art: 'cup',
    artVariant: 2,
    description:
      'A matte stoneware dripper and carafe set, thrown and glazed by a small studio. Designed for clean, bright cups every morning.',
    highlights: ['Serves 1–2', 'Dishwasher safe', 'Studio-made'],
    saves: '8 items',
  },
  {
    id: 'headphones',
    title: 'Everyday ANC Headphones',
    price: '₹7,999',
    category: 'Tech & Gadgets',
    partnerId: 'northline',
    art: 'headphones',
    artVariant: 3,
    description:
      'Balanced sound, calm noise cancellation and a 40-hour battery in a lightweight, fold-flat frame made for daily commutes.',
    highlights: ['40-hour battery', 'Adaptive ANC', 'USB-C fast charge'],
    saves: '15 items',
  },
  {
    id: 'linen-shirt',
    title: 'Linen Weekend Shirt',
    price: '₹2,650',
    category: 'Style & Fashion',
    partnerId: 'loom',
    art: 'shirt',
    artVariant: 4,
    description:
      'A relaxed, breathable linen shirt cut for warm days and easy layering. Garment-washed for a soft hand-feel from the first wear.',
    highlights: ['100% linen', 'Relaxed fit', 'Machine washable'],
    saves: '6 items',
  },
  {
    id: 'wellness-set',
    title: 'Botanical Retreat Set',
    price: '₹1,899',
    category: 'Beauty & Wellness',
    partnerId: 'brew',
    art: 'bottle',
    artVariant: 5,
    description:
      'A quiet evening ritual: botanical body oil, balm and a linen pouch, blended in small batches with cold-pressed oils.',
    highlights: ['Plant-based', 'Small batch', 'Gift-ready'],
    saves: '9 items',
  },
  {
    id: 'cabin',
    title: 'Forest Cabin Escape · 2N/3D',
    price: '₹12,400',
    category: 'Travel & Places',
    partnerId: 'loom',
    art: 'cabin',
    artVariant: 6,
    description:
      'A slow weekend in a cedar cabin above the valley — breakfast included, trails at the door and no schedule required.',
    highlights: ['2 nights · 3 days', 'Breakfast included', 'Free cancellation'],
    saves: '4 items',
  },
  {
    id: 'linen-shade',
    title: 'Linen Shade Table Lamp',
    price: '₹3,299',
    category: 'Home & Living',
    partnerId: 'loom',
    art: 'lamp',
    artVariant: 5,
    description:
      'A compact bedside lamp with a hand-stitched linen shade and a warm, diffused glow for slow evenings.',
    highlights: ['Hand-stitched shade', 'Warm white bulb', '2-year warranty'],
    saves: '7 items',
  },
  {
    id: 'halo-floor',
    title: 'Halo Floor Light',
    price: '₹6,999',
    category: 'Home & Living',
    partnerId: 'loom',
    art: 'lamp',
    artVariant: 4,
    description:
      'A slim floor light with a soft halo head that brightens reading corners without taking up table space.',
    highlights: ['Adjustable head', 'Foot dimmer', '3-year warranty'],
    saves: '5 items',
  },
  {
    id: 'pillar-candles',
    title: 'Pillar Candle Trio',
    price: '₹1,299',
    category: 'Home & Living',
    partnerId: 'loom',
    art: 'bottle',
    artVariant: 2,
    description:
      'Three hand-poured soy candles with cedar, fig and amber notes — made in small batches for unhurried evenings.',
    highlights: ['Soy wax blend', '30-hour burn', 'Set of 3'],
    saves: '3 items',
  },
];

export interface SocialPost {
  id: string;
  creatorId: string;
  caption: string;
  time: string;
  likes: string;
  comments: string;
  productId?: string;
  art: string;
  artVariant: number;
  disclosure?: string;
}

export const POSTS: SocialPost[] = [
  {
    id: 'post-maya-lamp',
    creatorId: 'maya',
    caption:
      "My desk finally feels finished. The Arc lamp gives the warmest evening glow — I've linked the exact one below.",
    time: '2h',
    likes: '1.2k',
    comments: '48',
    productId: 'arc-lamp',
    art: 'lampScene',
    artVariant: 1,
    disclosure: 'Affiliate link · I may earn a commission',
  },
  {
    id: 'post-arjun-anc',
    creatorId: 'arjun',
    caption:
      'Two weeks of flights, trains and open-plan offices later — these are the headphones I keep reaching for.',
    time: '5h',
    likes: '864',
    comments: '31',
    productId: 'headphones',
    art: 'headphonesScene',
    artVariant: 3,
    disclosure: 'Affiliate link · I may earn a commission',
  },
  {
    id: 'post-maya-coffee',
    creatorId: 'maya',
    caption: 'Slow Sunday mornings start here. The stoneware set that made me retire my old plastic dripper.',
    time: '1d',
    likes: '642',
    comments: '22',
    productId: 'pour-over',
    art: 'cupScene',
    artVariant: 2,
    disclosure: 'Affiliate link · I may earn a commission',
  },
];

export const COLLECTIONS = [
  { id: 'wishlist', name: 'Wishlist', count: '12 items', artVariant: 1, preview: 'lamp' },
  { id: 'home-refresh', name: 'Home refresh', count: '8 items', artVariant: 2, preview: 'cup' },
  { id: 'gift-ideas', name: 'Gift ideas', count: '5 items', artVariant: 3, preview: 'bottle' },
  { id: 'weekend', name: 'Weekend escapes', count: '4 items', artVariant: 4, preview: 'cabin' },
];

export const REPORT_REASONS = [
  'Misleading or inaccurate listing',
  'Spam or repetitive content',
  'Unsafe or counterfeit product',
  'Intellectual property concern',
  'Something else',
];

export const SAVE_COLLECTIONS = [
  { id: 'wishlist', name: 'Wishlist', count: '12 items', selected: true, art: 'lamp', variant: 1 },
  { id: 'home-refresh', name: 'Home refresh', count: '8 items', selected: false, art: 'cup', variant: 2 },
  { id: 'gift-ideas', name: 'Gift ideas', count: '5 items', selected: false, art: 'bottle', variant: 5 },
  { id: 'weekend', name: 'Weekend escapes', count: '4 items', selected: false, art: 'cabin', variant: 6 },
];

export const DISCLOSURE = {
  compact: 'Affiliate link',
  full: 'Affiliate link · We may earn a commission',
  short: 'Affiliate link · I may earn a commission',
  detail:
    'When you continue to Loom & Light, KURIVA may earn a commission. The price you pay stays the same.',
  long:
    'KURIVA may earn a commission when you buy through affiliate links on this page. This never changes the price you pay or how listings are ranked.',
};

export const TEST_NOTES = {
  objective:
    'Validate that first-time users can discover a relevant find, understand when a link is an affiliate link, and save or report a listing without confusion.',
  hypotheses: [
    'H1 · People can move from Discover to a product in three taps or fewer.',
    'H2 · The affiliate disclosure is noticed before leaving KURIVA.',
    'H3 · Verified partner indicators increase trust in unfamiliar businesses.',
    'H4 · The Save collection sheet is understood without instruction.',
  ],
  tasks: [
    {
      id: 'T1',
      title: 'Find a lamp for a bedside table',
      flow: 'Home → Search “lamp” → Product · Arc Table Lamp',
      success: 'Reaches Product detail within 60s',
      observe: 'Does the category row or search bar get used first?',
    },
    {
      id: 'T2',
      title: 'Explore a category you would shop from',
      flow: 'Explore → Home & Living → Category feed',
      success: 'Opens a category and identifies a verified partner',
      observe: 'Can they explain what the shield indicator means?',
    },
    {
      id: 'T3',
      title: 'Follow an affiliate link to the partner',
      flow: 'Product → View on partner site → Affiliate redirect',
      success: 'Reads the disclosure before tapping Continue to partner',
      observe: 'Verbalise what they think the commission means for price.',
    },
    {
      id: 'T4',
      title: 'Save the lamp to a collection',
      flow: 'Product → Save → Save collection sheet → Done',
      success: 'Sees Wishlist selected, taps Done and returns to the product',
      observe: 'Do they notice the sheet is overlay vs a new page?',
    },
    {
      id: 'T5',
      title: 'Report a listing that looks misleading',
      flow: 'Product → Flag icon → Report menu → Submit report',
      success: 'Selects a reason and reaches confirmation',
      observe: 'Is “Misleading or inaccurate listing” easy to find?',
    },
  ],
  metrics: [
    { name: 'Task completion', target: '≥ 85% per task' },
    { name: 'Disclosure recall', target: '≥ 4 / 5 can explain affiliation' },
    { name: 'Single Ease Question', target: 'Average ≥ 5.5 / 7' },
    { name: 'Critical confusion', target: '0 participants' },
  ],
  severity: [
    { level: 'S1 · Blocker', desc: 'Cannot finish the task or misinterprets affiliate disclosure as a price change.' },
    { level: 'S2 · Major', desc: 'Completes with heavy effort or misses verification meaning.' },
    { level: 'S3 · Minor', desc: 'Hesitation or a small visual/label issue with a workaround.' },
    { level: 'S4 · Polish', desc: 'Cosmetic observation, no effect on task.' },
  ],
};
