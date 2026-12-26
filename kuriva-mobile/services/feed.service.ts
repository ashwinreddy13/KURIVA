import type { CategorySlug } from '@/constants/categories';
import type { Post, Product } from '@/types/domain';

export const feedService = {
  async fetchFeedPosts(_category?: CategorySlug): Promise<Post[]> {
    // Skeleton: replace with Supabase PostgreSQL query once tables are provisioned.
    return [];
  },

  async fetchPostById(_postId: string): Promise<Post | null> {
    return null;
  },

  async fetchProductById(_productId: string): Promise<Product | null> {
    return null;
  },
};
