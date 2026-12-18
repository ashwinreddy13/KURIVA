import {
  CATEGORIES,
  Category,
  CREATORS,
  COVERS,
  AVATARS,
  DISCLOSURE,
  PARTNERS,
  POSTS,
  PLACEHOLDERS,
  PRODUCTS,
  Product,
  REPORT_REASONS,
  SAVE_COLLECTIONS,
  SocialPost,
} from '../shared';
import { iconSvg } from '../shared/icons';
import { artSvg, placeholderCss } from '../shared/art';
import { logoSvg } from '../shared/logo';
import { V } from './css';

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const ic = (name: string, color = 'currentColor', size = 24, sw = 1.8) => iconSvg(name, color, size, sw);

export const pos = (x: number, y: number, w?: number, h?: number) =>
  `position:absolute;left:${x}px;top:${y}px;` + (w != null ? `width:${w}px;` : '') + (h != null ? `height:${h}px;` : '');

export function productById(id: string): Product {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) throw new Error('Missing product ' + id);
  return p;
}
export function partnerById(id: string) {
  const p = PARTNERS.find((x) => x.id === id);
  if (!p) throw new Error('Missing partner ' + id);
  return p;
}
export function creatorById(id: string) {
  const c = CREATORS.find((x) => x.id === id);
  if (!c) throw new Error('Missing creator ' + id);
  return c;
}
export function categoryById(id: string): Category {
  const c = CATEGORIES.find((x) => x.id === id);
  if (!c) throw new Error('Missing category ' + id);
  return c;
}

export function statusBar(onMedia = false): string {
  return `<div class="statusbar${onMedia ? ' on-media' : ''}">
    <span class="time">9:41</span>
    <span class="icons">
      <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="4.5" y="6" width="3" height="6" rx="1"/><rect x="9" y="3" width="3" height="9" rx="1"/><rect x="13.5" y="0" width="3" height="12" rx="1"/></svg>
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1.5 4.2a9.2 9.2 0 0 1 13 0M4 6.8a5.7 5.7 0 0 1 8 0M6.6 9.3a2 2 0 0 1 2.8 0"/><circle cx="8" cy="10.6" r=".9" fill="currentColor" stroke="none"/></svg>
      <svg width="24" height="12" viewBox="0 0 24 12" fill="none"><rect x=".7" y=".7" width="20" height="10.6" rx="3" stroke="currentColor" stroke-width="1.2" opacity=".45"/><rect x="2.5" y="2.5" width="15" height="7" rx="1.6" fill="currentColor"/><path d="M22.3 4.2v3.6a2 2 0 0 0 0-3.6z" fill="currentColor" opacity=".45"/></svg>
    </span>
  </div>`;
}

export function homeIndicator(): string {
  return `<div class="home-indicator"></div>`;
}

export function btn(opts: {
  variant?: 'primary' | 'secondary';
  state?: 'default' | 'pressed' | 'disabled';
  size?: 'l' | 'm';
  label: string;
  icon?: string;
  iconRight?: string;
  width?: number | string;
  style?: string;
}): string {
  const { variant = 'primary', state = 'default', size = 'l', label, icon, iconRight, width, style = '' } = opts;
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-secondary'}${size === 'm' ? ' m' : ''}${state !== 'default' ? ' ' + state : ''}`;
  const w = width != null ? `width:${typeof width === 'number' ? width + 'px' : width};` : '';
  const icSize = size === 'm' ? 18 : 19;
  const left = icon ? ic(icon, 'currentColor', icSize, 2) : '';
  const right = iconRight ? ic(iconRight, 'currentColor', icSize, 2) : '';
  return `<div class="${cls}" style="${w}${style}">${left}<span>${esc(label)}</span>${right}</div>`;
}

export function verified(size: 'sm' | 'md' = 'sm'): string {
  if (size === 'md') {
    return `<span class="verified md">${ic('shieldCheck', V('success/default'), 15, 2)}Verified partner</span>`;
  }
  return `<span class="verified sm">${ic('shieldCheck', V('success/default'), 13, 2)}Verified</span>`;
}

export function disclosureLabel(text?: string, variant: 'compact' | 'full' = 'compact'): string {
  const full = variant === 'full';
  return `<span class="disc${full ? ' full' : ''}">${ic('info', V('accent/foreground'), full ? 15 : 12, 2)}${esc(text ?? (full ? DISCLOSURE.full : DISCLOSURE.compact))}</span>`;
}

export function searchBar(opts: { state?: 'default' | 'focused' | 'filled'; query?: string; width?: number; style?: string } = {}): string {
  const { state = 'default', query = '', width = 342, style = '' } = opts;
  const isFilled = state === 'filled';
  const q = isFilled
    ? `<span class="q">${esc(query)}</span>${ic('close', V('text/tertiary'), 16, 2)}`
    : `<span class="ph">Search products, creators, places</span>`;
  return `<div class="searchbar${state === 'focused' ? ' focused' : ''}" style="width:${width}px;${style}">
    ${ic('search', state === 'focused' ? V('primary/foreground') : V('text/tertiary'), 20, 2)}
    <span class="ph" style="display:none"></span>
    ${q}
    <span class="filter-btn-sq">${ic('sliders', V('primary/foreground'), 17, 2)}</span>
  </div>`;
}

export function avatarHtml(opts: { initials: string; variant: number; size: number }): string {
  const a = AVATARS[opts.variant] ?? AVATARS[1];
  return `<div class="avatar" style="width:${opts.size}px;height:${opts.size}px;font-size:${Math.round(opts.size * 0.34)}px;background:linear-gradient(135deg,${a.from},${a.to});color:${a.fg}">${esc(opts.initials)}</div>`;
}

export function categoryCard(cat: Category, opts: { width?: number; height?: number; style?: string } = {}): string {
  const { width = 160, height = 100, style = '' } = opts;
  const isIndigo = cat.tone === 'Indigo';
  const isCoral = cat.tone === 'Coral';
  const iconColor = isIndigo ? V('primary/foreground') : isCoral ? V('accent/foreground') : V('text/primary');
  return `<div class="cat-card tone-${cat.tone.toLowerCase()}" style="width:${width}px;height:${height}px;${style}">
    <div class="cat-top">
      <div class="cat-icon">${ic(cat.icon, iconColor, 19, 2)}</div>
      <div class="cat-arrow">${ic('arrowUpRight', 'currentColor', 15, 2)}</div>
    </div>
    <div>
      <div class="cat-name">${esc(cat.name)}</div>
      <div class="cat-count">${esc(cat.count)}</div>
    </div>
  </div>`;
}

export function productCard(p: Product, opts: { saved?: boolean; width?: number; style?: string } = {}): string {
  const { saved = false, width = 165, style = '' } = opts;
  const partner = partnerById(p.partnerId);
  const bg = placeholderCss(p.artVariant);
  return `<div class="product-card" style="width:${width}px;${style}">
    <div class="pc-media" style="background:${bg}">
      <div class="pc-art-deco" style="width:120px;height:120px;right:-36px;top:-46px;background:${PLACEHOLDERS[p.artVariant].deco}33"></div>
      <div class="pc-art-deco" style="width:58px;height:58px;left:-18px;bottom:-24px;background:${PLACEHOLDERS[p.artVariant].deco}26"></div>
      <div style="position:relative;line-height:0">${artSvg(p.art, p.artVariant, 92)}</div>
      <div class="pc-save">${ic(saved ? 'bookmarkFilled' : 'bookmark', 'currentColor', 15, 2)}</div>
    </div>
    <div class="pc-body">
      <div class="pc-cat">${esc(p.category)}</div>
      <div class="pc-title">${esc(p.title)}</div>
      <div class="pc-partner"><span style="transform:scale(.92);transform-origin:left center">${verified('sm')}</span><span style="font-size:11px;color:${V('text/secondary')};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">· ${esc(partner.name)}</span></div>
      <div class="pc-price">${esc(p.price)}</div>
      <div class="pc-disc">${disclosureLabel(DISCLOSURE.compact, 'compact')}</div>
    </div>
  </div>`;
}

export interface PostRenderOpts {
  post: SocialPost;
  width?: number;
  style?: string;
  hideBookmark?: boolean;
}

export function postCard({ post, width = 342, style = '' }: PostRenderOpts): string {
  const c = creatorById(post.creatorId);
  const hasProduct = !!post.productId;
  const p = hasProduct ? productById(post.productId!) : null;
  const av = AVATARS[c.avatarVariant];
  const bg = placeholderCss(post.artVariant);
  const ph = PLACEHOLDERS[post.artVariant];
  return `<div class="post-card" style="width:${width}px;${style}">
    <div class="post-head">
      <div class="avatar" style="width:32px;height:32px;font-size:11px;background:linear-gradient(135deg,${av.from},${av.to});color:${av.fg}">${esc(c.monogram)}</div>
      <div class="post-who">
        <div class="post-name">${esc(c.name)}</div>
        <div class="post-sub">${esc(c.handle)} · ${esc(c.category)} · ${esc(post.time)}</div>
      </div>
      <div class="icon-btn">${ic('more', V('text/tertiary'), 18)}</div>
    </div>
    <div class="post-media" style="background:${bg}">
      <div style="position:absolute;width:190px;height:190px;border-radius:999px;right:-36px;top:-72px;background:${ph.deco}26"></div>
      <div style="position:absolute;width:86px;height:86px;border-radius:999px;left:-22px;bottom:-34px;background:${ph.deco}1f"></div>
      <div style="position:absolute;width:190px;height:190px;border-radius:999px;border:1.5px solid rgba(255,255,255,.20);right:36px;top:20px"></div>
      <div style="position:relative;line-height:0">${artSvg(p?.art ?? 'lamp', post.artVariant, 108)}</div>
    </div>
    <div class="post-body">
      <div class="post-caption">${esc(post.caption)}</div>
      ${
        hasProduct && p
          ? `<div class="post-product">
              <div class="post-thumb" style="background:${placeholderCss(p.artVariant)}">${artSvg(p.art, p.artVariant, 30)}</div>
              <div style="flex:1;min-width:0">
                <div class="post-prod-title">${esc(p.title)}</div>
                <div class="post-prod-price">${esc(p.price)} · ${esc(partnerById(p.partnerId).name)}</div>
              </div>
              ${ic('arrowUpRight', V('text/tertiary'), 16, 2)}
            </div>
            <div class="post-disc">${disclosureLabel(post.disclosure ?? DISCLOSURE.short, 'compact')}</div>`
          : ''
      }
      <div class="post-actions">
        <div class="left">
          <span class="act">${ic('heart', V('text/secondary'), 17, 2)}${esc(post.likes)}</span>
          <span class="act">${ic('comment', V('text/secondary'), 17, 2)}${esc(post.comments)}</span>
          <span class="act">${ic('share', V('text/secondary'), 17, 2)}</span>
        </div>
        <div class="save">${ic('bookmark', V('text/tertiary'), 19, 2)}</div>
      </div>
    </div>
  </div>`;
}

export const STANDARD_POST: SocialPost = {
  id: 'post-standard',
  creatorId: 'maya',
  caption: 'Three small changes that made my work desk feel calmer this week. No purchases, just a little editing.',
  time: '2d',
  likes: '438',
  comments: '19',
  art: 'lampScene',
  artVariant: 4,
};

export function bottomNav(active: 'discover' | 'explore' | 'saved' | 'profile'): string {
  const items: { key: typeof active; label: string; icon: string; activeIcon: string }[] = [
    { key: 'discover', label: 'Discover', icon: 'home', activeIcon: 'home' },
    { key: 'explore', label: 'Explore', icon: 'compass', activeIcon: 'compass' },
    { key: 'saved', label: 'Saved', icon: 'bookmark', activeIcon: 'bookmarkFilled' },
    { key: 'profile', label: 'Profile', icon: 'user', activeIcon: 'user' },
  ];
  return `<div class="bottom-nav">
    <div class="nav-items">
      ${items
        .map(
          (it) => `<div class="nav-item${it.key === active ? ' active' : ''}">
            <span class="nav-pill">${ic(it.key === active ? it.activeIcon : it.icon, 'currentColor', 21, 2)}</span>
            <span>${it.label}</span>
          </span></div>`.replace('</span></div>', '</div>')
        )
        .join('')}
    </div>
    ${homeIndicator()}
  </div>`;
}

export function creatorHeader(creatorId = 'maya'): string {
  const c = creatorById(creatorId);
  const cv = COVERS[c.coverVariant];
  const av = AVATARS[c.avatarVariant];
  return `<div style="position:relative;width:390px;height:340px">
    <div class="cover" style="height:124px;background:linear-gradient(130deg,${cv.from} 0%,${cv.to} 100%)">
      <div class="orb" style="width:170px;height:170px;right:-44px;top:-72px;background:${cv.a};opacity:.9"></div>
      <div class="ring" style="width:150px;height:150px;right:22px;top:26px;border-color:${cv.b}66"></div>
      <div class="ring" style="width:92px;height:92px;right:106px;top:-26px;border-color:${cv.b}55"></div>
      <div class="orb" style="width:64px;height:64px;left:-18px;bottom:-26px;background:${cv.b};opacity:.35"></div>
      <div class="glass-btn" style="${pos(16, 12, 36, 36)}">${ic('arrowLeft', 'currentColor', 18, 2)}</div>
      <div class="glass-btn" style="${pos(338, 12, 36, 36)}">${ic('more', 'currentColor', 18)}</div>
    </div>
    <div class="profile-avatar" style="${pos(24, 88, 72, 72)};font-size:20px;background:linear-gradient(135deg,${av.from},${av.to});color:${av.fg}">${esc(c.monogram)}</div>
    <div class="prof-name" style="${pos(112, 102)}">${esc(c.name)}</div>
    <div class="prof-handle" style="${pos(112, 132)}">${esc(c.handle)} · ${esc(c.category)}</div>
    <div class="prof-bio" style="${pos(24, 172, 342)}">${esc(c.bio)}</div>
    <div style="${pos(24, 218)};display:flex;gap:34px">
      <div><div class="stat-val">${esc(c.posts)}</div><div class="stat-label">Posts</div></div>
      <div><div class="stat-val">${esc(c.followers)}</div><div class="stat-label">Followers</div></div>
      <div><div class="stat-val">${esc(c.following)}</div><div class="stat-label">Following</div></div>
    </div>
    <div style="${pos(24, 270, 342)};display:flex;gap:12px">
      ${btn({ variant: 'primary', size: 'm', label: 'Follow', width: 165 })}
      ${btn({ variant: 'secondary', size: 'm', label: 'Message', width: 165, icon: 'message' })}
    </div>
  </div>`;
}

export function businessHeader(partnerId = 'loom'): string {
  const p = partnerById(partnerId);
  const cv = COVERS[p.coverVariant];
  const lg = COVERS[p.logoVariant];
  return `<div style="position:relative;width:390px;height:352px">
    <div class="cover" style="height:116px;background:linear-gradient(130deg,${cv.from} 0%,${cv.to} 100%)">
      <div class="orb" style="width:160px;height:160px;right:-40px;top:-66px;background:${cv.a};opacity:.9"></div>
      <div class="ring" style="width:136px;height:136px;right:32px;top:22px;border-color:${cv.b}66"></div>
      <div class="ring" style="width:78px;height:78px;right:118px;top:-22px;border-color:${cv.b}55"></div>
      <div class="glass-btn" style="${pos(16, 12, 36, 36)}">${ic('arrowLeft', 'currentColor', 18, 2)}</div>
      <div class="glass-btn" style="${pos(338, 12, 36, 36)}">${ic('more', 'currentColor', 18)}</div>
    </div>
    <div class="logo-tile" style="${pos(24, 80, 72, 72)};font-size:22px;background:linear-gradient(135deg,${lg.from},${lg.to})">${esc(p.monogram)}</div>
    <div class="prof-name" style="${pos(112, 88)}">${esc(p.name)}</div>
    <div style="${pos(112, 120)}">${verified('md')}</div>
    <div class="prof-handle" style="${pos(112, 154)}">${esc(p.category)} · ${esc(p.specialty)}</div>
    <div class="prof-bio" style="${pos(24, 174, 342)}">${esc(p.bio)}</div>
    <div style="${pos(24, 216)};display:flex;align-items:center;gap:8px;font-size:12px;line-height:16px;color:${V('text/secondary')}">
      <span style="display:inline-flex;align-items:center;gap:3px">${ic('pin', V('text/tertiary'), 13, 2)}${esc(p.location)}</span>
      <span style="opacity:.4">•</span>
      <span style="display:inline-flex;align-items:center;gap:3px">${ic('starFilled', '#F5B942', 13)}<b style="color:${V('text/primary')};font-weight:600">${esc(p.rating)}</b> (${esc(p.ratingCount)})</span>
      <span style="opacity:.4">•</span>
      <span style="display:inline-flex;align-items:center;gap:3px">${ic('clock', V('text/tertiary'), 13, 2)}Open now</span>
    </div>
    <div style="${pos(24, 242)};display:flex;gap:34px">
      <div><div class="stat-val">${esc(p.products)}</div><div class="stat-label">Products</div></div>
      <div><div class="stat-val">${esc(p.followers)}</div><div class="stat-label">Followers</div></div>
      <div><div class="stat-val">${esc(p.rating)}</div><div class="stat-label">Partner rating</div></div>
    </div>
    <div style="${pos(24, 290, 342)};display:flex;gap:12px">
      ${btn({ variant: 'primary', size: 'm', label: 'Visit store', width: 165, icon: 'externalLink' })}
      ${btn({ variant: 'secondary', size: 'm', label: 'Follow', width: 165 })}
    </div>
  </div>`;
}

export function tabs(active: 'posts' | 'collections' | 'products' | 'about', y: number): string {
  const list: { k: typeof active; l: string }[] =
    active === 'posts' || active === 'collections'
      ? [
          { k: 'posts', l: 'Posts' },
          { k: 'collections', l: 'Collections' },
        ]
      : [
          { k: 'products', l: 'Products' },
          { k: 'about', l: 'About' },
        ];
  return `<div class="tabs" style="top:${y}px">${list
    .map((t) => `<div class="tab${t.k === active ? ' active' : ''}">${t.l}</div>`)
    .join('')}</div>`;
}

export function sheetSave(inline = false): string {
  const style = inline ? 'position:relative;border-radius:28px;box-shadow:0 12px 32px rgba(20,18,43,.18);' : '';
  return `<div class="sheet" style="${style}">
    <div class="sheet-handle"></div>
    <div class="sheet-head">
      <div class="sheet-title">Save to collection</div>
      <div class="icon-btn">${ic('close', V('text/secondary'), 20, 2)}</div>
    </div>
    <div class="sheet-sub">Choose where to keep this find.</div>
    <div class="sheet-list">
      ${SAVE_COLLECTIONS.map(
        (c) => `<div class="sheet-row">
          <div class="sheet-thumb" style="background:${placeholderCss(c.variant)}">${artSvg(c.art, c.variant, 34)}</div>
          <div style="flex:1">
            <div class="sheet-row-name">${esc(c.name)}</div>
            <div class="sheet-row-sub">${esc(c.count)}</div>
          </div>
          <div class="check-circle${c.selected ? ' on' : ''}">${c.selected ? ic('check', '#fff', 14, 2.6) : ''}</div>
        </div>`
      ).join('')}
      <div class="new-col-row">
        <div class="plus-tile">${ic('plus', 'currentColor', 20, 2)}</div>
        <div class="sheet-row-name" style="color:${V('primary/label')}">New collection</div>
      </div>
    </div>
    <div class="sheet-actions">
      ${btn({ variant: 'primary', label: 'Done' })}
    </div>
  </div>`;
}

export function sheetReport(inline = false): string {
  const style = inline ? 'position:relative;border-radius:28px;box-shadow:0 12px 32px rgba(20,18,43,.18);' : '';
  return `<div class="sheet" style="${style}">
    <div class="sheet-handle"></div>
    <div class="sheet-head">
      <div class="sheet-title">Report this listing</div>
      <div class="icon-btn">${ic('close', V('text/secondary'), 20, 2)}</div>
    </div>
    <div class="sheet-sub" style="max-width:310px">Help us keep KURIVA safe. Why are you reporting this listing?</div>
    <div class="sheet-list" style="margin-top:14px">
      ${REPORT_REASONS.map(
        (r, i) => `<div class="reason-row">
          <div class="radio${i === 0 ? ' on' : ''}"></div>
          <div class="reason-label">${esc(r)}</div>
        </div>`
      ).join('')}
    </div>
    <div class="sheet-actions" style="margin-top:14px">
      ${btn({ variant: 'primary', label: 'Submit report' })}
      ${btn({ variant: 'secondary', label: 'Cancel' })}
    </div>
  </div>`;
}

/** Build a post lookup for screens. */
export function getPost(id: string): SocialPost {
  const p = POSTS.find((x) => x.id === id);
  if (!p) throw new Error('Missing post ' + id);
  return p;
}

export function logoLockup(opts: { height?: number; artwork?: string; dot?: string } = {}): string {
  const { height = 28, artwork = V('text/primary'), dot = '#FF6B4A' } = opts;
  const w = Math.round((height * 1320) / 350);
  return logoSvg({ variant: 'full', artwork, dot, width: w, height });
}

export function logoSymbol(opts: { size?: number; artwork?: string; dot?: string } = {}): string {
  const { size = 40, artwork = V('text/primary'), dot = '#FF6B4A' } = opts;
  const h = Math.round((size * 325) / 345);
  return logoSvg({ variant: 'mark', artwork, dot, width: size, height: h });
}
