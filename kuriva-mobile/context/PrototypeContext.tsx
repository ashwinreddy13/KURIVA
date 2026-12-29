import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

import type { CategorySlug } from '@/constants/categories';
import {
  INITIAL_COLLECTIONS,
  INITIAL_MESSAGES,
  MOCK_PARTNERS,
  MOCK_POSTS,
  MOCK_PRODUCTS,
  MOCK_PROFILES,
  MOCK_REELS,
  MOCK_STORIES,
} from '@/data/mockPrototype';
import type {
  Collection,
  DiscoveryKind,
  MessageThread,
  PartnerInfo,
  Post,
  Product,
  Profile,
  ReelItem,
  StoryAccount,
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
  hiddenPostIds: string[];
  hidePost: (postId: string) => void;
  notInterestedPost: (postId: string, category: CategorySlug) => void;
  boostedCategory: CategorySlug | null;
  seeMoreLikeThis: (category: CategorySlug | null) => void;
  stories: readonly StoryAccount[];
  seenStoryIds: string[];
  markStorySeen: (storyId: string) => void;
  likedPostIds: string[];
  toggleLike: (postId: string) => void;
  addCommentToPost: (postId: string, text: string) => void;
  reels: ReelItem[];
  likedReelIds: string[];
  toggleReelLike: (reelId: string) => void;
  addCommentToReel: (reelId: string, text: string) => void;
  messages: MessageThread[];
  unreadMessagesCount: number;
  markThreadRead: (threadId: string) => void;
  sendMessage: (threadId: string, text: string) => void;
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
  partners: readonly PartnerInfo[];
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
  const [hiddenPostIds, setHiddenPostIds] = useState<string[]>([]);
  const [boostedCategory, setBoostedCategory] = useState<CategorySlug | null>(null);
  const [seenStoryIds, setSeenStoryIds] = useState<string[]>([]);
  const [likedPostIds, setLikedPostIds] = useState<string[]>(['post_01']);
  const [reels, setReels] = useState<ReelItem[]>([...MOCK_REELS]);
  const [likedReelIds, setLikedReelIds] = useState<string[]>(['reel_01']);
  const [messages, setMessages] = useState<MessageThread[]>([...INITIAL_MESSAGES]);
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

  const addCommentToPost = useCallback((postId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setPosts((currentPosts) =>
      currentPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c_${Date.now()}`,
                  authorName: 'Maya Lin',
                  authorHandle: 'maya.lin',
                  text: trimmed,
                  timeAgo: 'Just now',
                },
              ],
            }
          : p,
      ),
    );
  }, []);

  const toggleReelLike = useCallback((reelId: string) => {
    setLikedReelIds((prev) => {
      const exists = prev.includes(reelId);
      setReels((currentReels) =>
        currentReels.map((r) =>
          r.id === reelId ? { ...r, likesCount: r.likesCount + (exists ? -1 : 1) } : r,
        ),
      );
      return exists ? prev.filter((id) => id !== reelId) : [...prev, reelId];
    });
  }, []);

  const addCommentToReel = useCallback((reelId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setReels((currentReels) =>
      currentReels.map((r) =>
        r.id === reelId
          ? {
              ...r,
              comments: [
                ...r.comments,
                {
                  id: `rc_${Date.now()}`,
                  authorName: 'Maya Lin',
                  authorHandle: 'maya.lin',
                  text: trimmed,
                  timeAgo: 'Just now',
                },
              ],
            }
          : r,
      ),
    );
  }, []);

  const markThreadRead = useCallback((threadId: string) => {
    setMessages((prev) => prev.map((t) => (t.id === threadId ? { ...t, unread: false } : t)));
  }, []);

  const sendMessage = useCallback((threadId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              unread: false,
              lastMessage: trimmed,
              timeAgo: 'Just now',
              messages: [
                ...t.messages,
                {
                  id: `m_${Date.now()}`,
                  sender: 'me',
                  text: trimmed,
                  timeAgo: 'Just now',
                },
              ],
            }
          : t,
      ),
    );
  }, []);

  const unreadMessagesCount = useMemo(() => messages.filter((m) => m.unread).length, [messages]);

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

  const hidePost = useCallback((postId: string) => {
    setHiddenPostIds((prev) => (prev.includes(postId) ? prev : [...prev, postId]));
  }, []);

  const notInterestedPost = useCallback((postId: string, category: CategorySlug) => {
    setHiddenPostIds((prev) => (prev.includes(postId) ? prev : [...prev, postId]));
    setBoostedCategory((prev) => (prev === category ? null : prev));
  }, []);

  const seeMoreLikeThis = useCallback((category: CategorySlug | null) => {
    setBoostedCategory(category);
  }, []);

  const markStorySeen = useCallback((storyId: string) => {
    setSeenStoryIds((prev) => (prev.includes(storyId) ? prev : [...prev, storyId]));
  }, []);

  const createDiscoveryPost = useCallback((input: CreatePostInput): Post => {
    const newPost: Post = {
      id: `post_${Date.now()}`,
      authorId: 'u_maya',
      kind: input.kind,
      feedSource: 'following',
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
      hiddenPostIds,
      hidePost,
      notInterestedPost,
      boostedCategory,
      seeMoreLikeThis,
      stories: MOCK_STORIES,
      seenStoryIds,
      markStorySeen,
      likedPostIds,
      toggleLike,
      addCommentToPost,
      reels,
      likedReelIds,
      toggleReelLike,
      addCommentToReel,
      messages,
      unreadMessagesCount,
      markThreadRead,
      sendMessage,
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
      partners: MOCK_PARTNERS,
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
      hiddenPostIds,
      hidePost,
      notInterestedPost,
      boostedCategory,
      seeMoreLikeThis,
      seenStoryIds,
      markStorySeen,
      likedPostIds,
      toggleLike,
      addCommentToPost,
      reels,
      likedReelIds,
      toggleReelLike,
      addCommentToReel,
      messages,
      unreadMessagesCount,
      markThreadRead,
      sendMessage,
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
