import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

import type { CategorySlug } from '@/constants/categories';
import {
  INITIAL_COLLECTIONS,
  MOCK_PARTNERS,
  MOCK_POSTS,
  MOCK_PRODUCTS,
  MOCK_PROFILES,
} from '@/data/mockPrototype';
import type {
  Collection,
  DiscoveryKind,
  PartnerInfo,
  Post,
  Product,
  Profile,
} from '@/types/domain';

export type ThemeMode = 'light' | 'dark';

interface CreatePostInput {
  title: string;
  caption: string;
  category: CategorySlug;
  kind: DiscoveryKind;
  locationLabel?: string;
}

interface PrototypeContextValue {
  themeMode: ThemeMode;
  toggleTheme: () => void;
  hasCompletedOnboarding: boolean;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  selectedInterests: CategorySlug[];
  toggleInterest: (slug: CategorySlug) => void;
  posts: Post[];
  likedPostIds: string[];
  toggleLike: (postId: string) => void;
  collections: Collection[];
  toggleSaveItem: (itemId: string, collectionId: string) => void;
  createCollection: (name: string) => Collection;
  isItemSaved: (itemId: string) => boolean;
  createDiscoveryPost: (input: CreatePostInput) => Post;
  reportedTargets: Record<string, string>;
  submitReport: (targetId: string, reason: string) => string;
  getAuthor: (authorId: string) => Profile | undefined;
  getProduct: (productId: string | null) => Product | undefined;
  getPartner: (partnerId: string) => PartnerInfo | undefined;
  products: readonly Product[];
  profiles: readonly Profile[];
}

const PrototypeContext = createContext<PrototypeContextValue | null>(null);

export function PrototypeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>(systemScheme === 'dark' ? 'dark' : 'light');
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<CategorySlug[]>([
    'travel',
    'food',
    'technology',
  ]);
  const [posts, setPosts] = useState<Post[]>([...MOCK_POSTS]);
  const [likedPostIds, setLikedPostIds] = useState<string[]>(['post_01']);
  const [collections, setCollections] = useState<Collection[]>([...INITIAL_COLLECTIONS]);
  const [reportedTargets, setReportedTargets] = useState<Record<string, string>>({});

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const completeOnboarding = useCallback(() => {
    setHasCompletedOnboarding(true);
  }, []);

  const resetOnboarding = useCallback(() => {
    setHasCompletedOnboarding(false);
  }, []);

  const toggleInterest = useCallback((slug: CategorySlug) => {
    setSelectedInterests((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  }, []);

  const toggleLike = useCallback((postId: string) => {
    setLikedPostIds((prev) => {
      const exists = prev.includes(postId);
      setPosts((currentPosts) =>
        currentPosts.map((p) =>
          p.id === postId ? { ...p, likesCount: p.likesCount + (exists ? -1 : 1) } : p,
        ),
      );
      return exists ? prev.filter((id) => id !== postId) : [...prev, postId];
    });
  }, []);

  const toggleSaveItem = useCallback((itemId: string, collectionId: string) => {
    setCollections((prev) =>
      prev.map((col) => {
        if (col.id !== collectionId) return col;
        const exists = col.itemIds.includes(itemId);
        return {
          ...col,
          itemIds: exists ? col.itemIds.filter((id) => id !== itemId) : [...col.itemIds, itemId],
        };
      }),
    );
  }, []);

  const createCollection = useCallback((name: string): Collection => {
    const trimmed = name.trim() || 'New Collection';
    const next: Collection = {
      id: `col_${Date.now()}`,
      name: trimmed,
      description: 'Custom curated list',
      itemIds: [],
    };
    setCollections((prev) => [next, ...prev]);
    return next;
  }, []);

  const isItemSaved = useCallback(
    (itemId: string) => collections.some((col) => col.itemIds.includes(itemId)),
    [collections],
  );

  const createDiscoveryPost = useCallback((input: CreatePostInput): Post => {
    const newPost: Post = {
      id: `post_${Date.now()}`,
      authorId: 'u_maya',
      kind: input.kind,
      title: input.title.trim(),
      caption: input.caption.trim(),
      category: input.category,
      locationLabel: input.locationLabel?.trim() || undefined,
      productId: null,
      likesCount: 1,
      savesCount: 0,
      comments: [],
      createdAtLabel: 'Just now',
      heroTone: '#ECEAFF',
      heroEmoji: input.kind === 'place' ? '📍' : input.kind === 'service' ? '✨' : '📝',
    };
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  }, []);

  const submitReport = useCallback((targetId: string, reason: string): string => {
    const referenceCode = `KRV-${Math.floor(1000 + Math.random() * 9000)}`;
    setReportedTargets((prev) => ({ ...prev, [targetId]: `${referenceCode} · ${reason}` }));
    return referenceCode;
  }, []);

  const getAuthor = useCallback(
    (authorId: string) => MOCK_PROFILES.find((p) => p.id === authorId),
    [],
  );

  const getProduct = useCallback(
    (productId: string | null) =>
      productId ? MOCK_PRODUCTS.find((prod) => prod.id === productId) : undefined,
    [],
  );

  const getPartner = useCallback(
    (partnerId: string) => MOCK_PARTNERS.find((pt) => pt.id === partnerId),
    [],
  );

  const value = useMemo<PrototypeContextValue>(
    () => ({
      themeMode,
      toggleTheme,
      hasCompletedOnboarding,
      completeOnboarding,
      resetOnboarding,
      selectedInterests,
      toggleInterest,
      posts,
      likedPostIds,
      toggleLike,
      collections,
      toggleSaveItem,
      createCollection,
      isItemSaved,
      createDiscoveryPost,
      reportedTargets,
      submitReport,
      getAuthor,
      getProduct,
      getPartner,
      products: MOCK_PRODUCTS,
      profiles: MOCK_PROFILES,
    }),
    [
      themeMode,
      toggleTheme,
      hasCompletedOnboarding,
      completeOnboarding,
      resetOnboarding,
      selectedInterests,
      toggleInterest,
      posts,
      likedPostIds,
      toggleLike,
      collections,
      toggleSaveItem,
      createCollection,
      isItemSaved,
      createDiscoveryPost,
      reportedTargets,
      submitReport,
      getAuthor,
      getProduct,
      getPartner,
    ],
  );

  return <PrototypeContext.Provider value={value}>{children}</PrototypeContext.Provider>;
}

export function usePrototype(): PrototypeContextValue {
  const ctx = useContext(PrototypeContext);
  if (!ctx) {
    throw new Error('usePrototype must be used within a PrototypeProvider');
  }
  return ctx;
}
