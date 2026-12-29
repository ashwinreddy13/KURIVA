import { CATEGORIES, type CategoryMeta } from '@/constants/categories';
import type { PartnerInfo, Post, Product, Profile } from '@/types/domain';

export interface ExploreSearchSources {
  products: readonly Product[];
  posts: readonly Post[];
  profiles: readonly Profile[];
  partners: readonly PartnerInfo[];
}

export interface ExploreSearchResults {
  categories: CategoryMeta[];
  offers: Product[];
  creators: Profile[];
  brands: PartnerInfo[];
  discoveries: Post[];
}

export function productKindLabel(kind: Product['kind']): string {
  if (kind === 'place') return 'Stay / Place';
  if (kind === 'service') return 'Experience';
  return 'Product';
}

export function matchesExploreQuery(
  query: string,
  parts: readonly (string | null | undefined)[],
): boolean {
  const terms = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (terms.length === 0) return false;
  const haystack = parts.filter(Boolean).join(' ').toLowerCase();
  return terms.every((term) => haystack.includes(term));
}

export function searchExplore(
  query: string,
  sources: ExploreSearchSources,
): ExploreSearchResults {
  if (!query.trim()) {
    return { categories: [], offers: [], creators: [], brands: [], discoveries: [] };
  }

  const categories = CATEGORIES.filter((category) =>
    matchesExploreQuery(query, [
      category.label,
      category.slug,
      category.description,
      category.subtopics.join(' '),
    ]),
  );

  const offers = sources.products.filter((product) =>
    matchesExploreQuery(query, [
      product.title,
      product.subtitle,
      product.partnerName,
      product.partnerDomain,
      product.category,
      product.kind,
      productKindLabel(product.kind),
      product.highlights.join(' '),
    ]),
  );

  const creators = sources.profiles.filter((profile) =>
    matchesExploreQuery(query, [
      profile.displayName,
      profile.username,
      profile.roleLabel,
      profile.bio,
    ]),
  );

  const brands = sources.partners.filter((partner) =>
    matchesExploreQuery(query, [
      partner.name,
      partner.domain,
      partner.tagline,
      partner.category,
      partner.locationOrOrigin,
      partner.highlights.join(' '),
    ]),
  );

  const discoveries = sources.posts.filter((post) => {
    const author = sources.profiles.find((profile) => profile.id === post.authorId);
    return matchesExploreQuery(query, [
      post.title,
      post.caption,
      post.category,
      post.locationLabel,
      post.kind,
      author?.displayName,
      author?.username,
    ]);
  });

  return { categories, offers, creators, brands, discoveries };
}
