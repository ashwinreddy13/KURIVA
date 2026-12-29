import { CATEGORIES } from '@/constants/categories';
import type { Collection, Post, Product, Profile, ReelItem } from '@/types/domain';

export type SavedItemType = 'product' | 'place' | 'experience' | 'post' | 'reel';

export interface SavedItem {
  id: string;
  type: SavedItemType;
  typeLabel: string;
  title: string;
  subtitle: string;
  meta: string;
  category: string;
  categoryLabel: string;
  emoji: string;
  route: string;
}

interface ResolveSavedItemContext {
  products: readonly Product[];
  posts: readonly Post[];
  reels: readonly ReelItem[];
  getAuthor: (authorId: string) => Profile | undefined;
}

export function resolveSavedItem(
  itemId: string,
  { products, posts, reels, getAuthor }: ResolveSavedItemContext,
): SavedItem | null {
  const product = products.find((item) => item.id === itemId);
  if (product) {
    const category = CATEGORIES.find((item) => item.slug === product.category);
    const type: SavedItemType =
      product.kind === 'place' ? 'place' : product.kind === 'service' ? 'experience' : 'product';
    const typeLabel =
      type === 'place' ? 'Place / Stay' : type === 'experience' ? 'Experience' : 'Product';
    const emoji = type === 'place' ? '📍' : type === 'experience' ? '✨' : '🛍️';
    return {
      id: product.id,
      type,
      typeLabel,
      title: product.title,
      subtitle: product.partnerName,
      meta: product.priceLabel,
      category: product.category,
      categoryLabel: category?.label ?? product.category,
      emoji,
      route: `/product/${product.id}`,
    };
  }

  const post = posts.find((item) => item.id === itemId);
  if (post) {
    const author = getAuthor(post.authorId);
    const category = CATEGORIES.find((item) => item.slug === post.category);
    return {
      id: post.id,
      type: 'post',
      typeLabel: 'Post',
      title: post.title,
      subtitle: author?.displayName ?? 'KURIVA community',
      meta: post.createdAtLabel,
      category: post.category,
      categoryLabel: category?.label ?? post.category,
      emoji: post.heroEmoji || '✦',
      route: `/post/${post.id}`,
    };
  }

  const reel = reels.find((item) => item.id === itemId);
  if (reel) {
    const author = getAuthor(reel.authorId);
    const category = CATEGORIES.find((item) => item.slug === reel.category);
    return {
      id: reel.id,
      type: 'reel',
      typeLabel: 'Reel',
      title: reel.title,
      subtitle: author?.displayName ?? 'KURIVA creator',
      meta: `${reel.durationLabel} · ${category?.label ?? reel.category}`,
      category: reel.category,
      categoryLabel: category?.label ?? reel.category,
      emoji: reel.heroEmoji || '▶',
      route: `/(tabs)/reels?reelId=${encodeURIComponent(reel.id)}`,
    };
  }

  return null;
}

export function getUniqueSavedItemIds(collections: readonly Collection[]): string[] {
  const seen = new Set<string>();
  const ids: string[] = [];
  collections.forEach((collection) => {
    collection.itemIds.forEach((id) => {
      if (!seen.has(id)) {
        seen.add(id);
        ids.push(id);
      }
    });
  });
  return ids;
}

const COLLECTION_EMOJI_RULES: readonly (readonly [RegExp, string])[] = [
  [/travel|trip|escape|monsoon|weekend/i, '🧭'],
  [/fashion|style|outfit|wardrobe|capsule|inspiration/i, '👗'],
  [/place|visit|stay|home/i, '📍'],
  [/tech|desk|studio|audio|gadget|pick/i, '🎧'],
  [/food|coffee|eat|cafe|kitchen/i, '☕'],
];

export function getCollectionEmoji(name: string): string {
  for (const [pattern, emoji] of COLLECTION_EMOJI_RULES) {
    if (pattern.test(name)) return emoji;
  }
  return '📁';
}

export function formatSavedCount(count: number): string {
  return `${count} ${count === 1 ? 'item' : 'items'}`;
}
