export type CategorySlug = 'fashion' | 'travel' | 'food' | 'lifestyle' | 'technology';

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  description: string;
  emoji: string;
  subtopics: readonly string[];
}

export const CATEGORIES: readonly CategoryMeta[] = [
  {
    slug: 'fashion',
    label: 'Fashion',
    description: 'Curated wardrobe staples, footwear, and independent labels.',
    emoji: '👗',
    subtopics: ['Beauty', 'Linen', 'Accessories', 'Everyday wear'],
  },
  {
    slug: 'travel',
    label: 'Travel',
    description: 'Carry-on essentials, stays, and creator-tested gear.',
    emoji: '🧭',
    subtopics: ['Heritage stays', 'Slow routes', 'Carry-on gear', 'Homestays'],
  },
  {
    slug: 'food',
    label: 'Food',
    description: 'Pantry finds, kitchen tools, and local dining picks.',
    emoji: '☕',
    subtopics: ['Coffee', 'Bakeries', 'Tasting flights', 'Pantry'],
  },
  {
    slug: 'lifestyle',
    label: 'Lifestyle',
    description: 'Home objects, wellness routines, and everyday upgrades.',
    emoji: '🏺',
    subtopics: ['Home Living', 'Ceramics', 'Wellness', 'Rituals'],
  },
  {
    slug: 'technology',
    label: 'Technology',
    description: 'Desk setups, audio gear, and everyday consumer tech.',
    emoji: '🎧',
    subtopics: ['Audio', 'Desk setups', 'Repairable tech', 'Everyday gadgets'],
  },
] as const;
