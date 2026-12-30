import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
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
  ProfileAccountType,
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
  heroTone?: string;
  heroEmoji?: string;
  mediaLabel?: string;
  partnerName?: string;
  partnerDetail?: string;
  partnerLink?: string;
}

interface UpdateProfileInput {
  displayName: string;
  username: string;
  bio: string;
  accountType: ProfileAccountType;
  avatarBg?: string;
}

interface PrototypeContextValue {
  themeMode: ThemeMode;
  toggleTheme: () => void;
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
  renameCollection: (collectionId: string, name: string) => void;
  unsaveItem: (itemId: string) => void;
  isItemSaved: (itemId: string) => boolean;
  createDiscoveryPost: (input: CreatePostInput) => Post;
  reportedTargets: Record<string, string>;
  submitReport: (targetId: string, reason: string) => string;
  getAuthor: (authorId: string) => Profile | undefined;
  getProduct: (productId: string | null) => Product | undefined;
  getPartner: (partnerId: string) => PartnerInfo | undefined;
  products: readonly Product[];
  profiles: readonly Profile[];
  currentProfile: Profile;
  updateCurrentProfile: (input: UpdateProfileInput) => void;
  partners: readonly PartnerInfo[];
}

const PrototypeContext = createContext<PrototypeContextValue | null>(null);

const COLLECTIONS_STORAGE_KEY = 'kuriva.collections.v1';
const PROFILE_STORAGE_KEY = 'kuriva.profile.v1';
const CURRENT_PROFILE_ID = MOCK_PROFILES[0]?.id ?? 'u_maya';
const ACCOUNT_TYPES: ProfileAccountType[] = ['User', 'Creator', 'Business'];

function deriveInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KV';
  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();
}

function parseStoredProfile(raw: string, fallback: Profile): Profile | null {
  try {
    const parsed = JSON.parse(raw) as Partial<Profile>;
    if (
      typeof parsed.displayName !== 'string' ||
      typeof parsed.username !== 'string' ||
      typeof parsed.bio !== 'string'
    ) {
      return null;
    }
    const accountType = ACCOUNT_TYPES.includes(parsed.accountType as ProfileAccountType)
      ? (parsed.accountType as ProfileAccountType)
      : fallback.accountType;
    const displayName = parsed.displayName.trim() || fallback.displayName;
    return {
      ...fallback,
      displayName,
      username: parsed.username.replace(/^@/, '').trim() || fallback.username,
      bio: parsed.bio.trim() || fallback.bio,
      accountType,
      avatarBg:
        typeof parsed.avatarBg === 'string' && /^#[0-9a-fA-F]{6}$/.test(parsed.avatarBg)
          ? parsed.avatarBg
          : fallback.avatarBg,
      avatarInitials: deriveInitials(displayName),
    };
  } catch {
    return null;
  }
}

function parseStoredCollections(raw: string): Collection[] | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    const valid = parsed.every((entry) => {
      if (!entry || typeof entry !== 'object') return false;
      const candidate = entry as Partial<Collection>;
      return (
        typeof candidate.id === 'string' &&
        typeof candidate.name === 'string' &&
        typeof candidate.description === 'string' &&
        Array.isArray(candidate.itemIds) &&
        candidate.itemIds.every((itemId) => typeof itemId === 'string')
      );
    });
    if (!valid) return null;
    return parsed as Collection[];
  } catch {
    return null;
  }
}

export function PrototypeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>(systemScheme === 'dark' ? 'dark' : 'light');
  const [posts, setPosts] = useState<Post[]>([...MOCK_POSTS]);
  const [hiddenPostIds, setHiddenPostIds] = useState<string[]>([]);
  const [boostedCategory, setBoostedCategory] = useState<CategorySlug | null>(null);
  const [seenStoryIds, setSeenStoryIds] = useState<string[]>([]);
  const [likedPostIds, setLikedPostIds] = useState<string[]>(['post_01']);
  const [reels, setReels] = useState<ReelItem[]>([...MOCK_REELS]);
  const [likedReelIds, setLikedReelIds] = useState<string[]>(['reel_01']);
  const [messages, setMessages] = useState<MessageThread[]>([...INITIAL_MESSAGES]);
  const [collections, setCollections] = useState<Collection[]>([...INITIAL_COLLECTIONS]);
  const [profiles, setProfiles] = useState<Profile[]>(() =>
    MOCK_PROFILES.map((profile) => ({ ...profile })),
  );
  const [reportedTargets, setReportedTargets] = useState<Record<string, string>>({});
  const collectionsHydratedRef = useRef(false);
  const collectionsTouchedRef = useRef(false);
  const profileHydratedRef = useRef(false);
  const profileTouchedRef = useRef(false);

  useEffect(() => {
    let active = true;
    const fallback = { ...(MOCK_PROFILES[0] as Profile) };
    AsyncStorage.getItem(PROFILE_STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw || profileTouchedRef.current) return;
        const stored = parseStoredProfile(raw, fallback);
        if (stored) {
          setProfiles((prev) => prev.map((p) => (p.id === stored.id ? stored : p)));
        }
      })
      .catch(() => {
        /* Storage is optional in the prototype. */
      })
      .finally(() => {
        if (active) profileHydratedRef.current = true;
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!profileHydratedRef.current) return;
    const current = profiles.find((profile) => profile.id === CURRENT_PROFILE_ID);
    if (!current) return;
    AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(current)).catch(() => {
      /* Ignore storage failures in the prototype. */
    });
  }, [profiles]);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(COLLECTIONS_STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw || collectionsTouchedRef.current) return;
        const stored = parseStoredCollections(raw);
        if (stored) setCollections(stored);
      })
      .catch(() => {
        /* Storage is optional in the prototype. */
      })
      .finally(() => {
        if (active) collectionsHydratedRef.current = true;
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!collectionsHydratedRef.current) return;
    AsyncStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(collections)).catch(() => {
      /* Ignore storage failures in the prototype. */
    });
  }, [collections]);

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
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
    collectionsTouchedRef.current = true;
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
      description: 'Your curated KURIVA list',
      itemIds: [],
    };
    collectionsTouchedRef.current = true;
    setCollections((prev) => [next, ...prev]);
    return next;
  }, []);

  const renameCollection = useCallback((collectionId: string, name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    collectionsTouchedRef.current = true;
    setCollections((prev) =>
      prev.map((col) => (col.id === collectionId ? { ...col, name: trimmed } : col)),
    );
  }, []);

  const unsaveItem = useCallback((itemId: string) => {
    collectionsTouchedRef.current = true;
    setCollections((prev) =>
      prev.map((col) =>
        col.itemIds.includes(itemId)
          ? { ...col, itemIds: col.itemIds.filter((id) => id !== itemId) }
          : col,
      ),
    );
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
    const defaultEmoji =
      input.kind === 'place' ? '📍' : input.kind === 'service' ? '✨' : input.kind === 'product' ? '🛍️' : '📝';
    const newPost: Post = {
      id: `post_${Date.now()}`,
      authorId: CURRENT_PROFILE_ID,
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
      heroTone: input.heroTone ?? '#ECEAFF',
      heroEmoji: input.heroEmoji ?? defaultEmoji,
      mediaLabel: input.mediaLabel?.trim() || undefined,
      partnerName: input.partnerName?.trim() || undefined,
      partnerDetail: input.partnerDetail?.trim() || undefined,
      partnerLink: input.partnerLink?.trim() || undefined,
    };
    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  }, []);

  const updateCurrentProfile = useCallback((input: UpdateProfileInput) => {
    const displayName = input.displayName.trim();
    const username = input.username.replace(/^@/, '').trim();
    if (!displayName || !username) return;
    profileTouchedRef.current = true;
    setProfiles((prev) =>
      prev.map((profile) =>
        profile.id === CURRENT_PROFILE_ID
          ? {
              ...profile,
              displayName,
              username,
              bio: input.bio.trim(),
              accountType: input.accountType,
              avatarBg: input.avatarBg ?? profile.avatarBg,
              avatarInitials: deriveInitials(displayName),
            }
          : profile,
      ),
    );
  }, []);

  const submitReport = useCallback((targetId: string, reason: string): string => {
    const referenceCode = `KRV-${Math.floor(1000 + Math.random() * 9000)}`;
    setReportedTargets((prev) => ({ ...prev, [targetId]: `${referenceCode} · ${reason}` }));
    return referenceCode;
  }, []);

  const getAuthor = useCallback(
    (authorId: string) => profiles.find((profile) => profile.id === authorId),
    [profiles],
  );

  const currentProfile = useMemo(
    () => profiles.find((profile) => profile.id === CURRENT_PROFILE_ID) ?? (profiles[0] as Profile),
    [profiles],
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
      renameCollection,
      unsaveItem,
      isItemSaved,
      createDiscoveryPost,
      reportedTargets,
      submitReport,
      getAuthor,
      getProduct,
      getPartner,
      products: MOCK_PRODUCTS,
      profiles,
      currentProfile,
      updateCurrentProfile,
      partners: MOCK_PARTNERS,
    }),
    [
      themeMode,
      toggleTheme,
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
      renameCollection,
      unsaveItem,
      isItemSaved,
      createDiscoveryPost,
      reportedTargets,
      submitReport,
      getAuthor,
      getProduct,
      getPartner,
      profiles,
      currentProfile,
      updateCurrentProfile,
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
