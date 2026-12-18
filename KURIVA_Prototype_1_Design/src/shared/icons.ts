// KURIVA Prototype 1 — icon set (24 × 24 grid, 1.8 stroke, round caps/joins).

export const ICONS: Record<string, string> = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4.05-4.05"/>',
  sliders:
    '<path d="M4 7h8.5M17.5 7H20M4 17h1.5M11 17h9"/><circle cx="15" cy="7" r="2.4"/><circle cx="8.5" cy="17" r="2.4"/>',
  bookmark: '<path d="M6 4.5h12a1 1 0 0 1 1 1V21l-7-4.2L5 21V5.5a1 1 0 0 1 1-1z"/>',
  bookmarkFilled:
    '<path d="M6 4.5h12a1 1 0 0 1 1 1V21l-7-4.2L5 21V5.5a1 1 0 0 1 1-1z" fill="currentColor" stroke="none"/>',
  home: '<path d="M3.5 10.5 12 3.5l8.5 7M5.5 9.5V20h13V9.5M9.5 20v-5.5h5V20"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
  compassFilled:
    '<circle cx="12" cy="12" r="8.5"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z" fill="currentColor" stroke="none"/>',
  user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c.8-3.4 3.8-5.2 7.5-5.2s6.7 1.8 7.5 5.2"/>',
  userFilled:
    '<circle cx="12" cy="8" r="3.8" fill="currentColor" stroke="none"/><path d="M4.5 20c.8-3.4 3.8-5.2 7.5-5.2s6.7 1.8 7.5 5.2" fill="currentColor" stroke="none"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  chevronRight: '<path d="m9 5 7 7-7 7"/>',
  chevronDown: '<path d="m5 9 7 7 7-7"/>',
  shieldCheck:
    '<path d="M12 3.2 5 5.8v5.4c0 4.3 2.8 7.4 7 9.6 4.2-2.2 7-5.3 7-9.6V5.8z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  shieldCheckFilled:
    '<path d="M12 2.6 4.5 5.5v5.7c0 4.6 3 8 7.5 10.3 4.5-2.3 7.5-5.7 7.5-10.3V5.5z" fill="currentColor" stroke="none"/><path d="m8.6 12 2.3 2.3 4.4-4.6" stroke="#fff" stroke-width="2"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.3M12 7.4v.4"/>',
  externalLink:
    '<path d="M14 4h6v6M20 4l-9 9M10 6H5.5A1.5 1.5 0 0 0 4 7.5v11A1.5 1.5 0 0 0 5.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"/>',
  heart: '<path d="M12 20.2S4 15.4 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3c0 6.1-8 10.9-8 10.9z"/>',
  heartFilled:
    '<path d="M12 20.2S4 15.4 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3c0 6.1-8 10.9-8 10.9z" fill="currentColor" stroke="none"/>',
  comment: '<path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4.5 19.5l1.3-4A7.5 7.5 0 1 1 20 11.5z"/>',
  share: '<path d="M12 15V4M8 8l4-4 4 4M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/>',
  more: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
  flag: '<path d="M5 21V4.5h9l-1.3 3.5L14 11.5H5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  globe:
    '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.3 4 5.2 4 8.5s-1.4 6.2-4 8.5c-2.6-2.3-4-5.2-4-8.5s1.4-6.2 4-8.5z"/>',
  pin: '<path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 1 1 13 0c0 5.3-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',
  star: '<path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
  starFilled:
    '<path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" fill="currentColor" stroke="none"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
  message: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.8 7.3 7.2 5.4 7.2-5.4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  bag: '<path d="M5.5 8h13l1 12h-15zM8.5 8a3.5 3.5 0 0 1 7 0"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  sparkle:
    '<path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9z"/><path d="M19 3v3M17.5 4.5h3"/>',
  lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  image:
    '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="m4 17 5-4.5 3.5 3 2.5-2 5 4"/>',
  // Category icons
  lamp: '<path d="M8 4.5h8l2.5 7h-13zM12 11.5V19M8.5 20h7"/>',
  hanger:
    '<path d="M12 8.2a2.1 2.1 0 1 1 2.1 2.1c-1.2.3-2.1 1-2.1 2.1M12 12.4 3.8 17.7a1 1 0 0 0 .5 1.8h15.4a1 1 0 0 0 .5-1.8z"/>',
  headphones:
    '<path d="M4.5 14.5V12a7.5 7.5 0 0 1 15 0v2.5"/><rect x="3.5" y="13.5" width="4" height="6" rx="1.6"/><rect x="16.5" y="13.5" width="4" height="6" rx="1.6"/>',
  cup: '<path d="M5 8.5h11v5.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.6a2.7 2.7 0 0 1 0 5.4H16M8 3.5c0 1.2-1 1.4-1 2.5M11.5 3.5c0 1.2-1 1.4-1 2.5"/>',
  leaf: '<path d="M19.5 4.5C11 4.5 5 8.5 5 15c0 2.3 1.7 4.5 4.5 4.5 6.5 0 10-6 10-15zM4.5 20c2-5 5-8 9.5-10.5"/>',
  palette:
    '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-1 2-1.8 0-1.6 1-2.2 2.3-2.2h1.4a2.8 2.8 0 0 0 2.8-2.8c0-5.6-3.8-10.2-8.5-10.2z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="10" r="1"/>',
  book: '<path d="M4.5 5.5A2 2 0 0 1 6.5 3.5H19v14H6.5a2 2 0 0 0 0 4H19M4.5 5.5v14"/>',
  play: '<path d="M8 5.5v13l10-6.5z" fill="currentColor" stroke="none"/>',
  sparkles: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/>',
};

export type IconName = keyof typeof ICONS;

export function iconSvg(name: string, color = '#14122B', size = 24, strokeWidth = 1.8): string {
  const body = ICONS[name];
  if (!body) throw new Error('Unknown icon: ' + name);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" color="${color}">${body}</svg>`;
}

/** Icons that are filled rather than stroked. */
export const FILLED_ICONS = new Set(['bookmarkFilled', 'heartFilled', 'starFilled', 'more', 'play', 'compassFilled', 'userFilled']);
