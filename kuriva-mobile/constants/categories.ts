export type CategorySlug = 'fashion' | 'travel' | 'food' | 'lifestyle' | 'technology';

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  description: string;
}

export const CATEGORIES: readonly CategoryMeta[] = [
  {
    slug: 'fashion',
    label: 'Fashion',
    description: 'Curated wardrobe staples, footwear, and independent labels.',
  },
  {
    slug: 'travel',
    label: 'Travel',
    description: 'Carry-on essentials, stays, and creator-tested gear.',
  },
  {
    slug: 'food',
    label: 'Food',
    description: 'Pantry finds, kitchen tools, and local dining picks.',
  },
  {
    slug: 'lifestyle',
    label: 'Lifestyle',
    description: 'Home objects, wellness routines, and everyday upgrades.',
  },
  {
    slug: 'technology',
    label: 'Technology',
    description: 'Desk setups, audio gear, and everyday consumer tech.',
  },
] as const;
