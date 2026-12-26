import type { CategorySlug } from '@/constants/categories';

export interface Profile {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
  isVerifiedCreator: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  partnerName: string;
  priceCents: number;
  currency: string;
  category: CategorySlug;
  affiliateUrl: string;
  disclosureText: string;
  imageUrl: string | null;
}

export interface Post {
  id: string;
  authorId: string;
  author?: Profile;
  caption: string;
  mediaUrl: string | null;
  category: CategorySlug;
  productId: string | null;
  product?: Product;
  likesCount: number;
  savesCount: number;
  createdAt: string;
}

export interface Collection {
  id: string;
  ownerId: string;
  name: string;
  itemCount: number;
  createdAt: string;
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';

export interface AsyncState<T> {
  status: AsyncStatus;
  data: T | null;
  error: string | null;
}
