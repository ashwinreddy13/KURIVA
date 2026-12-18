// Placeholder artwork for Prototype 1. These are deliberate, on-brand abstract stand-ins —
// replace with licensed product photography / creator media before any external test.

export interface Placeholder {
  from: string;
  to: string;
  fg: string;
  accent: string;
  deco: string;
  name: string;
}

export const PLACEHOLDERS: Record<number, Placeholder> = {
  1: { name: 'Indigo dusk', from: '#2A219E', to: '#5B52F0', fg: '#F8F8FC', accent: '#FF6B4A', deco: '#FFB7A5' },
  2: { name: 'Coral clay', from: '#FF6B4A', to: '#FFA58D', fg: '#14122B', accent: '#F8F8FC', deco: '#FFE1D8' },
  3: { name: 'Midnight tech', from: '#14122B', to: '#3A2FD0', fg: '#F8F8FC', accent: '#FF6B4A', deco: '#847BFF' },
  4: { name: 'Lilac linen', from: '#A9A1FF', to: '#E2DFFF', fg: '#14122B', accent: '#FF6B4A', deco: '#F8F8FC' },
  5: { name: 'Peach bloom', from: '#FF8768', to: '#FFD2C6', fg: '#14122B', accent: '#F8F8FC', deco: '#FFF0EB' },
  6: { name: 'Night cabin', from: '#19145C', to: '#3A2FD0', fg: '#F8F8FC', accent: '#FF6B4A', deco: '#847BFF' },
};

export const AVATARS: Record<number, { from: string; to: string; fg: string }> = {
  1: { from: '#FF6B4A', to: '#C23F24', fg: '#FFFFFF' },
  2: { from: '#3A2FD0', to: '#19145C', fg: '#FFFFFF' },
  3: { from: '#14122B', to: '#3A2FD0', fg: '#F8F8FC' },
};

export const COVERS: Record<number, { from: string; to: string; a: string; b: string }> = {
  1: { from: '#3A2FD0', to: '#19145C', a: '#FF6B4A', b: '#A9A1FF' },
  2: { from: '#FF6B4A', to: '#C23F24', a: '#F8F8FC', b: '#FFC7B7' },
  3: { from: '#14122B', to: '#3A2FD0', a: '#FF6B4A', b: '#847BFF' },
};

function artLamp(p: Placeholder) {
  return `
    <circle cx="60" cy="46" r="38" fill="${p.fg}" opacity="0.10"/>
    <path d="M34 41c0-20 52-20 52 0l-8 15H42z" fill="${p.fg}"/>
    <path d="M47 56h26" stroke="${p.accent}" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 56v34" stroke="${p.fg}" stroke-width="5" stroke-linecap="round"/>
    <rect x="38" y="90" width="44" height="8" rx="4" fill="${p.fg}"/>
    <path d="M50 97h20" stroke="${p.accent}" stroke-width="3" stroke-linecap="round"/>
  `;
}
function artCup(p: Placeholder) {
  return `
    <path d="M38 34h44L70 52H50z" fill="${p.fg}"/>
    <path d="M50 52h20l-3 33H53z" fill="${p.fg}" opacity="0.86"/>
    <rect x="46" y="84" width="28" height="7" rx="3.5" fill="${p.accent}"/>
    <path d="M59 28c0-4 4-4 4-8M51 28c0-4 4-4 4-8" stroke="${p.fg}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
    <circle cx="60" cy="68" r="9" fill="${p.accent}" opacity="0.92"/>
  `;
}
function artHeadphones(p: Placeholder) {
  return `
    <path d="M26 64V54a34 34 0 0 1 68 0v10" stroke="${p.fg}" stroke-width="7" stroke-linecap="round"/>
    <rect x="18" y="58" width="20" height="34" rx="9" fill="${p.fg}"/>
    <rect x="82" y="58" width="20" height="34" rx="9" fill="${p.fg}"/>
    <rect x="26" y="66" width="6" height="18" rx="3" fill="${p.accent}"/>
    <rect x="88" y="66" width="6" height="18" rx="3" fill="${p.accent}"/>
    <circle cx="60" cy="40" r="38" fill="${p.fg}" opacity="0.07"/>
  `;
}
function artShirt(p: Placeholder) {
  return `
    <path d="M42 28 24 42l10 16 8-6v40h36V52l8 6 10-16-18-14c-3 7-9 10-18 10s-15-3-18-10z" fill="${p.fg}"/>
    <path d="M51 30c2 5 5 8 9 8s7-3 9-8" stroke="${p.accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M60 52v22" stroke="${p.accent}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  `;
}
function artBottle(p: Placeholder) {
  return `
    <rect x="44" y="42" width="32" height="56" rx="10" fill="${p.fg}"/>
    <rect x="52" y="26" width="16" height="18" rx="4" fill="${p.accent}"/>
    <rect x="50" y="22" width="20" height="8" rx="4" fill="${p.fg}"/>
    <rect x="50" y="60" width="20" height="22" rx="5" fill="${p.accent}" opacity="0.35"/>
    <path d="M86 36c10 2 14 12 6 22-8-6-10-14-6-22z" fill="${p.fg}" opacity="0.82"/>
  `;
}
function artCabin(p: Placeholder) {
  return `
    <circle cx="84" cy="30" r="12" fill="${p.accent}"/>
    <path d="M8 92 40 50l20 26 12-14 40 30z" fill="${p.fg}" opacity="0.9"/>
    <path d="M8 97h104" stroke="${p.fg}" stroke-width="4" stroke-linecap="round" opacity="0.35"/>
    <path d="M42 89V68l12-9 12 9v21z" fill="${p.accent}"/>
    <rect x="51" y="76" width="6" height="13" fill="${p.fg}"/>
  `;
}

const ART_FN: Record<string, (p: Placeholder) => string> = {
  lamp: artLamp,
  cup: artCup,
  headphones: artHeadphones,
  shirt: artShirt,
  bottle: artBottle,
  cabin: artCabin,
};

/** Square 120×120 illustration rendered over a gradient placeholder background. */
export function artSvg(kind: string, variant: number, size = 120): string {
  const p = PLACEHOLDERS[variant] ?? PLACEHOLDERS[1];
  const fn = ART_FN[kind] ?? ART_FN.lamp;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 120 120" fill="none">${fn(p)}</svg>`;
}

/** CSS background for a placeholder media surface. */
export function placeholderCss(variant: number): string {
  const p = PLACEHOLDERS[variant] ?? PLACEHOLDERS[1];
  return `linear-gradient(135deg, ${p.from} 0%, ${p.to} 100%)`;
}
