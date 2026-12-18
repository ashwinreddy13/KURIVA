// Builds the static KURIVA Prototype 1 showcase site into <repo>/docs/ for GitHub Pages.
// - Bundles src/data.ts to read the official tokens/logo/content.
// - Runs code.js in the Figma mock (Starter single-mode path => every paint resolved to hex).
// - Dumps the real generated screens (03 — Screens) into docs/data.js for the web renderer.
// - Copies the web template (scripts/web), Inter fonts and favicon into docs/.

import fs from 'node:fs';
import path from 'node:path';
import { build as esbuild } from 'esbuild';
import { runPlugin, pluginDir } from './figma-mock.mjs';

const repoRoot = path.resolve(pluginDir, '..');
const docsDir = path.join(repoRoot, 'docs');
const webDir = path.join(pluginDir, 'scripts', 'web');
const fontSourceDir = path.resolve(repoRoot, '..', 'KURIVA_Prototype_1_Design', 'node_modules', '@fontsource', 'inter', 'files');
const fontFallbackDirs = [
  fontSourceDir,
  path.join(pluginDir, 'node_modules', '@fontsource', 'inter', 'files'),
  path.resolve(repoRoot, 'KURIVA_Prototype_1_Design', 'node_modules', '@fontsource', 'inter', 'files'),
];

/* ------------------------------------------------------------------ */
/* 1. Data from the plugin's own data.ts                               */
/* ------------------------------------------------------------------ */

const bundled = await esbuild({
  entryPoints: [path.join(pluginDir, 'src', 'data.ts')],
  bundle: true,
  format: 'esm',
  write: false,
  target: 'es2020',
});
const dataMod = await import('data:text/javascript;base64,' + Buffer.from(bundled.outputFiles[0].text).toString('base64'));
const DATA = dataMod;

/* ------------------------------------------------------------------ */
/* 2. Run the plugin and dump the generated screens                    */
/* ------------------------------------------------------------------ */

const { mock } = await runPlugin({ singleMode: true });
const errorNotices = mock.notifications.filter((n) => n.error);
if (errorNotices.length) {
  console.error('Plugin reported errors:', errorNotices);
  process.exit(1);
}
const pages = mock.currentPage.parent.children;
const page = (name) => pages.find((p) => p.name === name);
const screensPage = page('03 — Screens');
const screenFrames = screensPage.children.filter((n) => n.type === 'FRAME');

function screenKey(name) {
  const s = /^(\d\d)\s—/.exec(name);
  if (s) return 's' + s[1];
  const d = /^D(\d\d)\s—/.exec(name);
  if (d) return 'd' + d[1];
  return null;
}

const keyById = new Map();
for (const f of screenFrames) {
  const key = screenKey(f.name);
  if (key) keyById.set(f.id, key);
}

const compPage = page('02 — Components');
const variantNodesById = new Map();
if (compPage) {
  for (const c of compPage.findAll((n) => n.type === 'COMPONENT')) {
    variantNodesById.set(c.id, c);
  }
}

const DARK_HEX_MAP = {
  '#14122B': '#F8F8FC',
  '#000000': '#F8F8FC',
  '#52506E': '#BCB9D8',
  '#7E7B99': '#8A87AA',
  '#3A2FD0': '#A69FFF',
  '#D84727': '#FF9880',
  '#137A55': '#5EE0AF',
  '#FF6B4A': '#FF8E73',
};

function rgbHex(c) {
  const h = (v) =>
    Math.round(Math.max(0, Math.min(1, v)) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${h(c.r)}${h(c.g)}${h(c.b)}`;
}

function cssColor(c, alpha = 1) {
  const a = c.a === undefined ? 1 : c.a;
  const finalA = a * alpha;
  if (finalA < 0.999) {
    const r = Math.round(c.r * 255);
    const g = Math.round(c.g * 255);
    const b = Math.round(c.b * 255);
    return `rgba(${r},${g},${b},${Math.round(finalA * 1000) / 1000})`;
  }
  return rgbHex(c);
}

function cssPaint(p) {
  if (!p) return null;
  if (p.type === 'SOLID') return cssColor(p.color, p.opacity === undefined ? 1 : p.opacity);
  if (p.type === 'GRADIENT_LINEAR' || p.type === 'GRADIENT_RADIAL') {
    const stops = (p.gradientStops || [])
      .slice()
      .sort((a, b) => a.position - b.position)
      .map((s) => `${cssColor(s.color)} ${Math.round(s.position * 100)}%`);
    if (!stops.length) return null;
    return `linear-gradient(135deg, ${stops.join(', ')})`;
  }
  return null;
}

function cssFills(fills) {
  if (!fills || !fills.length) return null;
  const parts = fills.map(cssPaint).filter(Boolean);
  if (!parts.length) return null;
  return parts.reverse().join(', ');
}

function sideWeights(n) {
  return [n.strokeTopWeight || 0, n.strokeRightWeight || 0, n.strokeBottomWeight || 0, n.strokeLeftWeight || 0];
}

function cssStrokeColor(n) {
  const s = n.strokes && n.strokes[0];
  return s ? cssPaint(s) : null;
}

function radii(n) {
  const base = n.cornerRadius || 0;
  return [n.topLeftRadius || base, n.topRightRadius || base, n.bottomRightRadius || base, n.bottomLeftRadius || base];
}

const WEIGHTS = { Regular: 400, Medium: 500, 'Semi Bold': 600, SemiBold: 600, Bold: 700, Light: 300, 'Extra Bold': 800 };

function remapSvg(svg, isDark) {
  if (!isDark || !svg) return svg;
  return svg.replace(/#[0-9A-Fa-f]{6}/g, (hex) => DARK_HEX_MAP[hex.toUpperCase()] ?? hex);
}

function fitSvg(svg) {
  // Root <svg> fills its container; viewBox preserves proportions.
  return svg
    .replace(/^<svg\b/, '<svg style="display:block;width:100%;height:100%" preserveAspectRatio="xMidYMid meet"')
    .replace(/\swidth="[^"]+"/, '')
    .replace(/\sheight="[^"]+"/, '');
}

// Serializer with explicit parent-layout propagation.
function serializeTree(rootNode, isDark) {
  function addReact(out, n) {
    if (!n.reactions) return;
    let dest = null;
    let swap = null;
    let back = false;
    for (const r of n.reactions) {
      for (const a of r.actions || []) {
        if (a.type === 'BACK') back = true;
        else if (a.type === 'NODE' && a.navigation === 'CHANGE_TO' && variantNodesById.has(a.destinationId)) {
          swap = a.destinationId;
        } else if (a.type === 'NODE' && keyById.has(a.destinationId)) {
          dest = keyById.get(a.destinationId);
        }
      }
    }
    if (dest) out.go = dest;
    if (back) out.back = 1;
    if (swap) out.swap = swap;
  }

  function walk(n, parentLay) {
    const out = {};

    if (n.type === 'TEXT') {
      out.t = 'T';
      out.x = n.characters;
      out.fw = WEIGHTS[n.fontName?.style] ?? 400;
      out.fs = Math.round(n.fontSize * 100) / 100;
      if (n.lineHeight && n.lineHeight.unit === 'PIXELS') out.lh = n.lineHeight.value;
      if (n.letterSpacing && n.letterSpacing.unit === 'PIXELS' && n.letterSpacing.value) out.ls = n.letterSpacing.value;
      if (n.textAlignHorizontal && n.textAlignHorizontal !== 'LEFT') out.ta = n.textAlignHorizontal.toLowerCase();
      out.c = cssPaint(n.fills && n.fills[0]) || '#14122B';
      if (parentLay === null) {
        out.ax = Math.round(n.x * 100) / 100;
        out.ay = Math.round(n.y * 100) / 100;
      }
      if (n.layoutSizingHorizontal === 'FILL') out.fh = 1;
      else if (n.textAutoResize === 'HEIGHT') out.w = Math.round(n.width * 100) / 100;
      if (n.name && n.name !== 'Text') out.n = n.name;
      if (n.opacity !== undefined && n.opacity !== 1) out.o = Math.round(n.opacity * 1000) / 1000;
      addReact(out, n);
      return out;
    }

    if (n._isSvg) {
      out.t = 'S';
      out.svg = fitSvg(remapSvg(n._svg, isDark));
      out.w = Math.round(n.width * 100) / 100;
      out.h = Math.round(n.height * 100) / 100;
      if (parentLay === null) {
        out.ax = Math.round(n.x * 100) / 100;
        out.ay = Math.round(n.y * 100) / 100;
      }
      out.n = n.name;
      addReact(out, n);
      return out;
    }

    const isShape = n.type === 'RECTANGLE' || n.type === 'ELLIPSE';
    const lay = isShape ? null : n.layoutMode === 'HORIZONTAL' ? 'H' : n.layoutMode === 'VERTICAL' ? 'V' : null;

    // sizes & positioning
    if (parentLay === null) {
      // absolutely positioned child of a non-auto-layout frame
      out.ax = Math.round(n.x * 100) / 100;
      out.ay = Math.round(n.y * 100) / 100;
      out.w = Math.round(n.width * 100) / 100;
      out.h = Math.round(n.height * 100) / 100;
    } else if (lay) {
      const primaryFixed = n.primaryAxisSizingMode === 'FIXED';
      const counterFixed = n.counterAxisSizingMode === 'FIXED';
      const widthFixed = lay === 'H' ? primaryFixed : counterFixed;
      const heightFixed = lay === 'H' ? counterFixed : primaryFixed;
      if (widthFixed) out.w = Math.round(n.width * 100) / 100;
      if (heightFixed) out.h = Math.round(n.height * 100) / 100;
      if (n.layoutSizingHorizontal === 'FILL') out.fh = 1;
      if (n.layoutSizingVertical === 'FILL') out.fv = 1;
    } else {
      // shapes and non-auto-layout children inside auto-layout parents
      out.w = Math.round(n.width * 100) / 100;
      out.h = Math.round(n.height * 100) / 100;
      if (n.layoutSizingHorizontal === 'FILL') out.fh = 1;
      if (n.layoutSizingVertical === 'FILL') out.fv = 1;
    }

    if (n.opacity !== undefined && n.opacity !== 1) out.o = Math.round(n.opacity * 1000) / 1000;

    if (isShape) {
      out.t = n.type === 'ELLIPSE' ? 'E' : 'R';
    } else {
      out.t = 'F';
      if (lay) {
        out.l = lay;
        if (n.primaryAxisAlignItems && n.primaryAxisAlignItems !== 'MIN') out.jc = n.primaryAxisAlignItems;
        if (n.counterAxisAlignItems && n.counterAxisAlignItems !== 'MIN') out.ai = n.counterAxisAlignItems;
        if (n.itemSpacing) out.gap = Math.round(n.itemSpacing * 100) / 100;
        const pads = [n.paddingTop || 0, n.paddingRight || 0, n.paddingBottom || 0, n.paddingLeft || 0];
        if (pads.some((p) => p)) out.pad = pads;
        if (n.layoutWrap === 'WRAP') out.wrap = 1;
      }
    }

    const bg = cssFills(n.fills);
    if (bg) out.bg = bg;
    const sides = sideWeights(n);
    const sc = cssStrokeColor(n);
    if (sc && sides.some((s) => s > 0)) {
      out.b = sides;
      out.bc = sc;
    }
    const rad = radii(n);
    if (rad.some((r) => r > 0)) out.r = rad;
    if (!isShape) {
      if (n.clipsContent === false) out.oc = 1;
      if (n.overflowDirection === 'VERTICAL') out.scroll = 1;
    }
    if (n.name && !/^(FRAME|Frame|Text|Rectangle|Ellipse)$/.test(n.name)) out.n = n.name;
    addReact(out, n);

    if (n.children && n.children.length) {
      const childParentLay = isShape ? parentLay : lay ?? null;
      // children of shapes don't exist; children of non-auto-layout frames use absolute coords
      const nextLay = lay === null ? null : lay;
      out.k = n.children.map((c) => walk(c, nextLay));
      void childParentLay;
    }
    return out;
  }

  return walk(rootNode, undefined);
}

/* ------------------------------------------------------------------ */
/* 3. Serialize screens, links, notes, components                      */
/* ------------------------------------------------------------------ */

const darkPairs = [
  ['d01', 's02'],
  ['d02', 's04'],
  ['d03', 's05'],
  ['d04', 's06'],
  ['d05', 's07'],
  ['d06', 's09'],
  ['d07', 's10'],
  ['d08', 's11'],
];
const counterpart = {};
for (const [d, s] of darkPairs) {
  counterpart[d] = s;
  counterpart[s] = d;
}

function countHotspots(tree) {
  let c = 0;
  const walk = (n) => {
    if (n.go || n.back || n.swap) c++;
    (n.k || []).forEach(walk);
  };
  walk(tree);
  return c;
}

const screens = [];
for (const f of screenFrames) {
  const key = screenKey(f.name);
  if (!key) continue;
  const theme = key.startsWith('d') ? 'dark' : 'light';
  const tree = serializeTree(f, theme === 'dark');
  const parts = f.name.split(' — ');
  let num;
  let label;
  if (theme === 'dark') {
    num = parts[0].trim();
    label = parts.slice(1).join(' — ').replace(/\s·\sDark$/i, '');
  } else {
    num = parts[0].trim();
    label = parts.slice(1).join(' — ');
  }
  screens.push({
    key,
    num,
    name: f.name,
    label,
    theme,
    width: Math.round(f.width),
    height: Math.round(f.height),
    counterpart: counterpart[key] || null,
    hotspots: countHotspots(tree),
    tree,
  });
}
// Light first, then dark, each in design order.
screens.sort((a, b) => {
  if (a.theme !== b.theme) return a.theme === 'light' ? -1 : 1;
  return a.num.localeCompare(b.num);
});

// Prototype links table from page 04
const linksRoot = page('04 — Prototype Links').children[0];
const linkTexts = linksRoot.findAll((n) => n.type === 'TEXT').map((n) => n.characters);
const links = linkTexts.slice(2).map((txt) => {
  const parts = txt.split('  →  ').map((s) => s.trim());
  if (parts.length !== 3) return { from: txt.trim(), element: '', trigger: 'Tap', to: '' };
  const m = /^(.*?)\s*\(([^()]+)\)$/.exec(parts[1]);
  return {
    from: parts[0],
    element: (m ? m[1] : parts[1]).trim(),
    trigger: m ? m[2] : 'Tap',
    to: parts[2],
  };
});

// Collect interactive CHANGE_TO variants referenced across screens
const neededVariants = new Set();
function collectVariantRefs(tree) {
  if (tree.swap) neededVariants.add(tree.swap);
  (tree.k || []).forEach(collectVariantRefs);
}
screens.forEach((s) => collectVariantRefs(s.tree));
const variants = {};
const visitedVariants = new Set();
while (neededVariants.size) {
  const next = Array.from(neededVariants).filter((id) => !visitedVariants.has(id));
  if (!next.length) break;
  for (const id of next) {
    visitedVariants.add(id);
    neededVariants.delete(id);
    const node = variantNodesById.get(id);
    if (node) {
      const vTree = serializeTree(node, false);
      variants[id] = vTree;
      collectVariantRefs(vTree);
    }
  }
}

// Test notes & 7-section QA report from page 05
const notesRoot = page('05 — Test Notes').children[0];
const qaSections = notesRoot.children
  .filter((c) => c.type === 'FRAME')
  .map((card) => {
    const texts = card.children.filter((t) => t.type === 'TEXT').map((t) => t.characters);
    return {
      title: texts[0] || card.name,
      items: texts.slice(1).map((t) => t.replace(/^•\s*/, '')),
    };
  });
const noteTexts = notesRoot.findAll((n) => n.type === 'TEXT').map((n) => n.characters);
const notes = qaSections.length
  ? qaSections.flatMap((sec) => sec.items)
  : noteTexts.slice(1).map((t) => t.replace(/^•\s*/, ''));

// Components from page 02
const components = compPage.children
  .filter((n) => n.type === 'COMPONENT' || n.type === 'COMPONENT_SET')
  .map((n) => ({
    name: n.name,
    type: n.type,
    variants: n.type === 'COMPONENT_SET' ? n.children.map((c) => c.name) : [],
  }));

const requiredComponents = [
  { name: 'Button / Primary', label: 'Primary button', desc: 'Full-width 52px CTA with text property; used for Continue, View at Atelier Veda, Save and Publish.' },
  { name: 'Button / Secondary', label: 'Secondary button', desc: 'Outlined 44px action with text property; used for Follow, Cancel, Back to listing and Save product.' },
  { name: 'Card / Social Post', label: 'Social post card', desc: 'Single-column feed post: header, photo area, actions, caption and optional shopping tag + disclosure.' },
  { name: 'Card / Product', label: 'Product card', desc: 'Two-column product tile with photo, title, verified partner, price and affiliate disclosure.' },
  { name: 'Header / Creator Profile', label: 'Creator profile header', desc: 'Banner, avatar, name, handle and bio for a creator.' },
  { name: 'Header / Business Profile', label: 'Business profile header', desc: 'Banner, monogram, business name, demo verification badge and description.' },
  { name: 'Card / Category', label: 'Category card', desc: 'Gradient tile with title + count properties for the Explore 3-column grid.' },
  { name: 'Input / Search Bar', label: 'Search bar', desc: 'Search field with placeholder property, search icon and filter button.' },
  { name: 'Nav / Bottom 5-Tab', label: 'Bottom navigation', desc: 'Home, Reels (disabled, “Coming Soon”), Create, Explore, Profile — transparent hotspots wired across screens.' },
  { name: 'Badge / Affiliate Disclosure', label: 'Affiliate disclosure label', desc: 'Compact “Affiliate link” and full “KURIVA may earn a commission” variants.' },
  { name: 'Badge / Verified Partner', label: 'Partner verification indicator', desc: '“Demo partner (prototype)” pill — never implies real-world verification.' },
  { name: 'Sheet / Save Collection', label: 'Save collection sheet', desc: 'Bottom sheet with interactive Row / Save Collection toggles (Fashion Inspiration, Travel Wishlist, Tech Discoveries).' },
  { name: 'Menu / Report Listing', label: 'Report menu', desc: 'Report reasons menu expanded on Screen 13 — Report (6 options + interactive simulated submission).' },
];

const typography = [
  { name: 'Display / 32', sample: 'Discover what’s next', size: 32, line: 40, weight: 700 },
  { name: 'H1 / 28', sample: 'Welcome to KURIVA', size: 28, line: 36, weight: 700 },
  { name: 'H2 / 22', sample: 'Washed Linen Trench Coat', size: 22, line: 28, weight: 700 },
  { name: 'H3 / 18', sample: 'Save to existing collection', size: 18, line: 24, weight: 600 },
  { name: 'Body L / 16', sample: 'Discover trusted creator picks, inspiring ideas and verified businesses.', size: 16, line: 24, weight: 400 },
  { name: 'Body Semi / 14', sample: 'View at Atelier Veda', size: 14, line: 20, weight: 600 },
  { name: 'Label / 13', sample: 'Affiliate link · KURIVA may earn a commission', size: 13, line: 18, weight: 600 },
  { name: 'Caption / 12', sample: '@elenastyles · Fashion · 2h', size: 12, line: 16, weight: 500 },
  { name: 'Overline / 11', sample: 'DEMO PARTNER (PROTOTYPE)', size: 11, line: 16, weight: 600 },
];

const officialSwatches = [
  { name: 'Primary Indigo', hex: DATA.OFFICIAL_COLORS.indigo, usage: 'Actions, active states, links' },
  { name: 'Accent Coral', hex: DATA.OFFICIAL_COLORS.coral, usage: 'Highlights, brand dot, likes' },
  { name: 'Dark Navy', hex: DATA.OFFICIAL_COLORS.navy, usage: 'Text, dark surfaces, cover' },
  { name: 'Cool White', hex: DATA.OFFICIAL_COLORS.coolWhite, usage: 'Canvas, text on dark' },
];

const palette = Object.entries(DATA.COLOR_PALETTE).map(([name, spec]) => ({ name, light: spec.light, dark: spec.dark }));
const spacing = Object.entries(DATA.SPACING_TOKENS).map(([name, spec]) => ({ name, value: spec.value }));

const counts = {
  screens: screens.length,
  light: screens.filter((s) => s.theme === 'light').length,
  dark: screens.filter((s) => s.theme === 'dark').length,
  hotspots: screens.filter((s) => s.theme === 'light').reduce((a, s) => a + s.hotspots, 0),
  components: components.length,
  requiredComponents: requiredComponents.length,
  tokens: palette.length,
  links: links.length,
};

const siteData = {
  meta: {
    title: DATA.BRAND.projectName,
    brand: DATA.BRAND.name,
    tagline: DATA.BRAND.tagline,
    intro: DATA.BRAND.intro,
    version: 'Prototype 1 · Screens 01–13',
    generatedAt: new Date().toISOString(),
    logos: {
      fullWhite: DATA.buildLogoSvg('full', '#F8F8FC', '#FF6B4A', 200),
      fullNavy: DATA.buildLogoSvg('full', '#14122B', '#FF6B4A', 200),
      markWhite: DATA.buildLogoSvg('mark', '#F8F8FC', '#FF6B4A', 36),
      markNavy: DATA.buildLogoSvg('mark', '#14122B', '#FF6B4A', 36),
    },
  },
  counts,
  screens,
  variants,
  officialSwatches,
  palette,
  spacing,
  typography,
  requiredComponents,
  components,
  links,
  qaSections,
  notes,
};

/* ------------------------------------------------------------------ */
/* 4. Write docs/                                                      */
/* ------------------------------------------------------------------ */

fs.mkdirSync(docsDir, { recursive: true });
fs.mkdirSync(path.join(docsDir, 'fonts'), { recursive: true });

const template = fs.readFileSync(path.join(webDir, 'index.html'), 'utf8');
fs.writeFileSync(
  path.join(docsDir, 'index.html'),
  template
    .replaceAll('{{TITLE}}', siteData.meta.title)
    .replaceAll('{{TAGLINE}}', siteData.meta.tagline)
    .replaceAll('{{COUNTS_SCREENS}}', String(siteData.counts.screens))
    .replaceAll('{{YEAR}}', String(new Date().getFullYear()))
);
fs.copyFileSync(path.join(webDir, 'styles.css'), path.join(docsDir, 'styles.css'));
fs.copyFileSync(path.join(webDir, 'app.js'), path.join(docsDir, 'app.js'));
fs.writeFileSync(path.join(docsDir, 'data.js'), 'window.KURIVA_DATA = ' + JSON.stringify(siteData) + ';\n');
fs.writeFileSync(
  path.join(docsDir, 'favicon.svg'),
  DATA.buildLogoSvg('mark', DATA.OFFICIAL_COLORS.navy, DATA.OFFICIAL_COLORS.coral, 64)
);
fs.writeFileSync(
  path.join(docsDir, '.nojekyll'),
  ''
);

// Inter fonts (SIL OFL) copied from @fontsource/inter so the site works offline.
const fontDir = fontFallbackDirs.find((d) => fs.existsSync(d));
const copiedFonts = [];
if (fontDir) {
  for (const weight of [400, 500, 600, 700]) {
    const src = path.join(fontDir, `inter-latin-${weight}-normal.woff2`);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(docsDir, 'fonts', `inter-${weight}.woff2`));
      copiedFonts.push(weight);
    }
  }
}

const sizeKb = (p) => Math.round((fs.statSync(p).size / 1024) * 10) / 10;
console.log('KURIVA site built ->', docsDir);
console.log('  index.html', sizeKb(path.join(docsDir, 'index.html')) + ' KB');
console.log('  data.js   ', sizeKb(path.join(docsDir, 'data.js')) + ' KB');
console.log('  styles.css', sizeKb(path.join(docsDir, 'styles.css')) + ' KB');
console.log('  app.js    ', sizeKb(path.join(docsDir, 'app.js')) + ' KB');
console.log('  fonts     ', copiedFonts.length ? copiedFonts.join(', ') : 'NONE (fallback to system fonts)');
console.log('  counts    ', JSON.stringify(counts));
console.log('  links     ', links.length, '| notes', notes.length, '| components', components.length);
