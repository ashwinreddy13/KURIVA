import type { CategorySlug } from '@/constants/categories';

export type DiscoveryKind = 'editorial' | 'product' | 'place' | 'service';
export type FeedSource = 'following' | 'suggested' | 'trending';
export type AccountType = 'Creator' | 'Brand' | 'Business';
export type ProfileAccountType = 'User' | 'Creator' | 'Business';

export interface Profile {
  id: string;
  username: string;
  displayName: string;
  roleLabel: string;
  avatarInitials: string;
  avatarBg: string;
  bio: string;
  accountType: ProfileAccountType;
  isVerifiedCreator: boolean;
  followersCount: number;
  discoveriesCount: number;
}

export interface PartnerInfo {
  id: string;
  name: string;
  domain: string;
  tagline: string;
  category: CategorySlug;
  isDemoVerified: boolean;
  locationOrOrigin: string;
  highlights: string[];
  ctaLabel: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  partnerId: string;
  partnerName: string;
  partnerDomain: string;
  priceLabel: string;
  category: CategorySlug;
  kind: Exclude<DiscoveryKind, 'editorial'>;
  affiliateUrl: string;
  disclosureText: string;
  rating: string;
  accentHex: string;
  highlights: string[];
}

export interface CommentItem {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  timeAgo: string;
}

export interface Post {
  id: string;
  authorId: string;
  kind: DiscoveryKind;
  feedSource: FeedSource;
  title: string;
  caption: string;
  category: CategorySlug;
  locationLabel?: string;
  productId: string | null;
  likesCount: number;
  savesCount: number;
  comments: CommentItem[];
  createdAtLabel: string;
  heroTone: string;
  heroEmoji: string;
  mediaLabel?: string;
  partnerName?: string;
  partnerDetail?: string;
  partnerLink?: string;
}

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  emoji: string;
  backdropHex: string;
  category: CategorySlug;
  productId?: string;
}

export interface StoryAccount {
  id: string;
  name: string;
  handle: string;
  accountType: AccountType;
  initials: string;
  avatarBg: string;
  slides: StorySlide[];
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  itemIds: string[];
}

export interface ReelItem {
  id: string;
  authorId: string;
  title: string;
  caption: string;
  category: CategorySlug;
  isSuggested: boolean;
  durationLabel: string;
  locationLabel?: string;
  productId: string | null;
  likesCount: number;
  comments: CommentItem[];
  heroEmoji: string;
  backdropHex: string;
}

export interface MessageThread {
  id: string;
  participantId: string;
  lastMessage: string;
  timeAgo: string;
  unread: boolean;
  messages: {
    id: string;
    sender: 'me' | 'them';
    text: string;
    timeAgo: string;
  }[];
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';

export interface AsyncState<T> {
  status: AsyncStatus;
  data: T | null;
  error: string | null;
}
