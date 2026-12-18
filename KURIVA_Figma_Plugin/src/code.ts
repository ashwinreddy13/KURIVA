import {
  APPROVED_PRODUCT_CATALOGUE,
  BRAND,
  CATEGORIES_5,
  COLOR_PALETTE,
  CONTENT_LIBRARY_STATS,
  DEMO_CREATORS,
  DEMO_PARTNERS,
  DEMO_PRODUCTS,
  FASHION_PRODUCTS,
  FEATURED_PRODUCT_DETAIL,
  HOME_FEED_POSTS,
  OFFICIAL_COLORS,
  PARTNER_BY_ID,
  PROFILE_DATA,
  REPORT_OPTIONS,
  SAMPLE_POSTS,
  SAVE_SHEET_COLLECTIONS,
  SPACING_TOKENS,
  buildLogoSvg,
  iconSvg,
  ICONS,
  FeedPost,
  toFeedPost,
} from './data';

type FontMap = {
  regular: FontName;
  medium: FontName;
  semiBold: FontName;
  bold: FontName;
};

type ColorVarMap = Record<string, Variable>;
type FloatVarMap = Record<string, Variable>;

function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  return {
    r: parseInt(full.slice(0, 2), 16) / 255,
    g: parseInt(full.slice(2, 4), 16) / 255,
    b: parseInt(full.slice(4, 6), 16) / 255,
  };
}

function solid(hex: string, opacity = 1): SolidPaint {
  return { type: 'SOLID', color: hexToRgb(hex), opacity };
}

function boundPaint(hex: string, colorVar?: Variable): SolidPaint {
  const base = solid(hex);
  return colorVar ? figma.variables.setBoundVariableForPaint(base, 'color', colorVar) : base;
}

function gradPaint(fromHex: string, toHex: string): GradientPaint {
  return {
    type: 'GRADIENT_LINEAR',
    gradientTransform: [
      [0.7, 0.7, 0],
      [-0.7, 0.7, 0.5],
    ],
    gradientStops: [
      { position: 0, color: { ...hexToRgb(fromHex), a: 1 } },
      { position: 1, color: { ...hexToRgb(toHex), a: 1 } },
    ],
  };
}

function autoLayout(
  direction: 'HORIZONTAL' | 'VERTICAL',
  opts: {
    name?: string;
    gap?: number;
    padding?: number | [number, number, number, number];
    align?: 'MIN' | 'CENTER' | 'MAX' | 'SPACE_BETWEEN';
    counterAlign?: 'MIN' | 'CENTER' | 'MAX' | 'BASELINE';
    fill?: Paint[];
    stroke?: Paint[];
    strokeWeight?: number;
    radius?: number;
    clips?: boolean;
  } = {}
): FrameNode {
  const f = figma.createFrame();
  f.layoutMode = direction;
  f.primaryAxisSizingMode = 'AUTO';
  f.counterAxisSizingMode = 'AUTO';
  f.fills = opts.fill ?? [];
  if (opts.name) f.name = opts.name;
  if (opts.gap !== undefined) f.itemSpacing = opts.gap;
  if (typeof opts.padding === 'number') {
    f.paddingTop = opts.padding;
    f.paddingRight = opts.padding;
    f.paddingBottom = opts.padding;
    f.paddingLeft = opts.padding;
  } else if (Array.isArray(opts.padding)) {
    f.paddingTop = opts.padding[0];
    f.paddingRight = opts.padding[1];
    f.paddingBottom = opts.padding[2];
    f.paddingLeft = opts.padding[3];
  }
  if (opts.align) f.primaryAxisAlignItems = opts.align;
  if (opts.counterAlign) f.counterAxisAlignItems = opts.counterAlign;
  if (opts.stroke) {
    f.strokes = opts.stroke;
    f.strokeWeight = opts.strokeWeight ?? 1;
  }
  if (opts.radius !== undefined) f.cornerRadius = opts.radius;
  if (opts.clips !== undefined) f.clipsContent = opts.clips;
  return f;
}

function makeText(
  content: string,
  font: FontName,
  size: number,
  colorHex: string,
  opts: {
    colorVar?: Variable;
    lineHeight?: number;
    letterSpacing?: number;
    align?: 'LEFT' | 'CENTER' | 'RIGHT';
    wrapWidth?: number;
    name?: string;
    opacity?: number;
  } = {}
): TextNode {
  const t = figma.createText();
  t.fontName = font;
  t.fontSize = size;
  t.characters = content;
  t.fills = [boundPaint(colorHex, opts.colorVar)];
  if (opts.lineHeight) t.lineHeight = { unit: 'PIXELS', value: opts.lineHeight };
  if (opts.letterSpacing !== undefined) t.letterSpacing = { unit: 'PIXELS', value: opts.letterSpacing };
  if (opts.align) t.textAlignHorizontal = opts.align;
  if (opts.name) t.name = opts.name;
  if (opts.opacity !== undefined) t.opacity = opts.opacity;
  if (opts.wrapWidth !== undefined) {
    t.resize(opts.wrapWidth, Math.max(16, opts.lineHeight ?? size * 1.35));
    t.textAutoResize = 'HEIGHT';
  }
  return t;
}

function makeIcon(name: keyof typeof ICONS, hex: string, size: number): FrameNode {
  const node = figma.createNodeFromSvg(iconSvg(name, hex, size));
  node.name = `icon/${name}`;
  node.resize(size, size);
  return node;
}

async function resolveInterFonts(): Promise<FontMap> {
  const allFonts = await figma.listAvailableFontsAsync();
  const inter = allFonts.filter((f) => f.fontName.family === 'Inter').map((f) => f.fontName.style);
  const pick = (candidates: string[], fallback: string): FontName => {
    for (const c of candidates) {
      if (inter.includes(c)) return { family: 'Inter', style: c };
    }
    return { family: 'Inter', style: inter[0] ?? fallback };
  };
  const fonts: FontMap = {
    regular: pick(['Regular'], 'Regular'),
    medium: pick(['Medium', 'Regular'], 'Regular'),
    semiBold: pick(['Semi Bold', 'SemiBold', 'Bold'], 'Bold'),
    bold: pick(['Bold', 'Semi Bold', 'SemiBold'], 'Bold'),
  };
  await Promise.all([
    figma.loadFontAsync(fonts.regular),
    figma.loadFontAsync(fonts.medium),
    figma.loadFontAsync(fonts.semiBold),
    figma.loadFontAsync(fonts.bold),
  ]);
  return fonts;
}

async function ensurePages(): Promise<Record<string, PageNode>> {
  const required = [
    '00 — Cover',
    '01 — Foundations',
    '02 — Components',
    '03 — Screens',
    '04 — Prototype Links',
    '05 — Test Notes',
  ];
  const pages: Record<string, PageNode> = {};
  const existing = figma.root.children;

  if (!existing.find((p) => p.name === required[0]) && existing[0]?.name === 'Page 1') {
    existing[0].name = required[0];
  }

  for (const name of required) {
    let page = figma.root.children.find((p) => p.name === name);
    if (!page) {
      page = figma.createPage();
      page.name = name;
    }
    pages[name] = page;
  }
  return pages;
}

async function ensureTokens(): Promise<{
  colors: ColorVarMap;
  darkColors: ColorVarMap;
  spacing: FloatVarMap;
  multiModeSupported: boolean;
}> {
  const existingCols = await figma.variables.getLocalVariableCollectionsAsync();
  const existingVars = await figma.variables.getLocalVariablesAsync();

  const findOrCreateCol = (name: string): VariableCollection => {
    const found = existingCols.find((c) => c.name === name);
    return found ?? figma.variables.createVariableCollection(name);
  };

  // 1. Spacing & Radius collection (8px system)
  const spacingCol = findOrCreateCol('Spacing & Radii');
  const spacingModeId = spacingCol.modes[0].modeId;
  spacingCol.renameMode(spacingModeId, 'Value');
  const spacing: FloatVarMap = {};
  for (const [name, spec] of Object.entries(SPACING_TOKENS)) {
    let v = existingVars.find((x) => x.name === name && x.variableCollectionId === spacingCol.id);
    if (!v) {
      v = figma.variables.createVariable(name, spacingCol, 'FLOAT');
    }
    v.setValueForMode(spacingModeId, spec.value);
    v.scopes = spec.scopes;
    spacing[name] = v;
  }

  // 2. Light & Dark Color Tokens (handles Starter 1-mode limit gracefully)
  const colorCol = findOrCreateCol('Color');
  const lightModeId = colorCol.modes[0].modeId;
  colorCol.renameMode(lightModeId, 'Light');

  let darkModeId: string | null = colorCol.modes.find((m) => m.name === 'Dark')?.modeId ?? null;
  let multiModeSupported = !!darkModeId;
  if (!darkModeId) {
    try {
      darkModeId = colorCol.addMode('Dark');
      multiModeSupported = true;
    } catch {
      multiModeSupported = false;
    }
  }

  const colors: ColorVarMap = {};
  const darkColors: ColorVarMap = {};

  if (multiModeSupported && darkModeId) {
    for (const [name, spec] of Object.entries(COLOR_PALETTE)) {
      let v = existingVars.find((x) => x.name === name && x.variableCollectionId === colorCol.id);
      if (!v) v = figma.variables.createVariable(name, colorCol, 'COLOR');
      v.setValueForMode(lightModeId, { ...hexToRgb(spec.light), a: 1 });
      v.setValueForMode(darkModeId, { ...hexToRgb(spec.dark), a: 1 });
      v.scopes = spec.scopes;
      colors[name] = v;
      darkColors[name] = v;
    }
  } else {
    // Starter plan: 1 mode per collection -> create Color (Light) + Color — Dark (Dark)
    const darkCol = findOrCreateCol('Color — Dark');
    const dmId = darkCol.modes[0].modeId;
    darkCol.renameMode(dmId, 'Dark');
    for (const [name, spec] of Object.entries(COLOR_PALETTE)) {
      let lv = existingVars.find((x) => x.name === name && x.variableCollectionId === colorCol.id);
      if (!lv) lv = figma.variables.createVariable(name, colorCol, 'COLOR');
      lv.setValueForMode(lightModeId, { ...hexToRgb(spec.light), a: 1 });
      lv.scopes = spec.scopes;
      colors[name] = lv;

      let dv = existingVars.find((x) => x.name === name && x.variableCollectionId === darkCol.id);
      if (!dv) dv = figma.variables.createVariable(name, darkCol, 'COLOR');
      dv.setValueForMode(dmId, { ...hexToRgb(spec.dark), a: 1 });
      dv.scopes = spec.scopes;
      darkColors[name] = dv;
    }
  }

  return { colors, darkColors, spacing, multiModeSupported };
}

async function ensureStyles(fonts: FontMap) {
  const existingText = await figma.getLocalTextStylesAsync();
  const ramp: Array<[string, FontName, number, number]> = [
    ['Display / 32', fonts.bold, 32, 40],
    ['H1 / 28', fonts.bold, 28, 36],
    ['H2 / 22', fonts.bold, 22, 28],
    ['H3 / 18', fonts.semiBold, 18, 24],
    ['Body L / 16', fonts.regular, 16, 24],
    ['Body M / 14', fonts.regular, 14, 20],
    ['Body Semi / 14', fonts.semiBold, 14, 20],
    ['Label / 13', fonts.semiBold, 13, 18],
    ['Caption / 12', fonts.medium, 12, 16],
    ['Overline / 11', fonts.semiBold, 11, 16],
    ['Micro / 10', fonts.semiBold, 10, 14],
  ];
  for (const [name, fn, fs, lh] of ramp) {
    if (!existingText.find((s) => s.name === name)) {
      const ts = figma.createTextStyle();
      ts.name = name;
      ts.fontName = fn;
      ts.fontSize = fs;
      ts.lineHeight = { unit: 'PIXELS', value: lh };
    }
  }

  const existingEffects = await figma.getLocalEffectStylesAsync();
  if (!existingEffects.find((e) => e.name === 'Elevation / Card')) {
    const es = figma.createEffectStyle();
    es.name = 'Elevation / Card';
    es.effects = [
      {
        type: 'DROP_SHADOW',
        color: { ...hexToRgb('#14122B'), a: 0.06 },
        offset: { x: 0, y: 2 },
        radius: 8,
        spread: 0,
        visible: true,
        blendMode: 'NORMAL',
      },
    ];
  }
}

function clearGeneratedFrames(page: PageNode) {
  for (const child of [...page.children]) {
    child.remove();
  }
}

function buildCoverPage(page: PageNode, fonts: FontMap, colors: ColorVarMap) {
  clearGeneratedFrames(page);
  const cover = autoLayout('VERTICAL', {
    name: 'KURIVA — Cover',
    gap: 24,
    padding: 64,
    fill: [boundPaint('#14122B', colors['brand/navy'])],
    radius: 24,
  });
  cover.resize(1200, 680);
  cover.primaryAxisSizingMode = 'FIXED';
  cover.counterAxisSizingMode = 'FIXED';
  cover.primaryAxisAlignItems = 'SPACE_BETWEEN';

  const topRow = autoLayout('HORIZONTAL', { name: 'Top', align: 'SPACE_BETWEEN', counterAlign: 'CENTER' });
  const logoSvg = figma.createNodeFromSvg(buildLogoSvg('full', '#F8F8FC', '#FF6B4A', 220));
  logoSvg.name = 'KURIVA Official Logo';
  topRow.appendChild(logoSvg);
  const badge = autoLayout('HORIZONTAL', {
    name: 'Badge',
    padding: [8, 16, 8, 16],
    radius: 999,
    fill: [solid('#3A2FD0')],
  });
  badge.appendChild(makeText('Prototype 1 · v1.0', fonts.semiBold, 13, '#FFFFFF'));
  topRow.appendChild(badge);
  cover.appendChild(topRow);
  topRow.layoutSizingHorizontal = 'FILL';

  const mid = autoLayout('VERTICAL', { name: 'Title Block', gap: 16 });
  mid.appendChild(makeText('KURIVA — Prototype 1 — Discovery & Affiliate Links', fonts.bold, 40, '#F8F8FC', { lineHeight: 48, wrapWidth: 1000 }));
  mid.appendChild(makeText(BRAND.tagline, fonts.semiBold, 20, '#FF6B4A', { lineHeight: 28 }));
  mid.appendChild(
    makeText(
      'Mobile UI System (390 × 844) · Screens 01–13: Onboarding, Home, Post Detail, Explore, Category Feed, Product Details, Leaving KURIVA, Mock Partner, Save Sheet, Profile, Create, Create Discovery, and Report.',
      fonts.regular,
      16,
      '#BCB9D8',
      { lineHeight: 24, wrapWidth: 880 }
    )
  );
  cover.appendChild(mid);

  const swatches = autoLayout('HORIZONTAL', { name: 'Official Swatches', gap: 16 });
  const brandSwatches: Array<[string, string]> = [
    ['Primary Indigo', '#3A2FD0'],
    ['Accent Coral', '#FF6B4A'],
    ['Dark Navy', '#14122B'],
    ['Cool White', '#F8F8FC'],
  ];
  for (const [label, hex] of brandSwatches) {
    const item = autoLayout('HORIZONTAL', {
      name: label,
      gap: 10,
      padding: [10, 14, 10, 10],
      radius: 12,
      fill: [solid('#1F1C3F')],
      counterAlign: 'CENTER',
    });
    const dot = figma.createRectangle();
    dot.resize(24, 24);
    dot.cornerRadius = 6;
    dot.fills = [solid(hex)];
    item.appendChild(dot);
    item.appendChild(makeText(`${label} · ${hex}`, fonts.medium, 12, '#F8F8FC'));
    swatches.appendChild(item);
  }
  cover.appendChild(swatches);
  page.appendChild(cover);
}

function buildFoundationsPage(page: PageNode, fonts: FontMap, colors: ColorVarMap, multiMode: boolean) {
  clearGeneratedFrames(page);
  const root = autoLayout('VERTICAL', {
    name: 'Foundations — KURIVA Design System',
    gap: 32,
    padding: 48,
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    radius: 20,
  });
  root.resize(1360, 100);
  root.counterAxisSizingMode = 'FIXED';

  root.appendChild(makeText('01 — Foundations', fonts.bold, 28, '#14122B', { colorVar: colors['text/primary'] }));
  root.appendChild(
    makeText(
      `Official Brand Colours, Light & Dark Semantic Tokens (${multiMode ? 'Light + Dark Modes' : 'Starter Plan: Light + Dark Token Collections'}), Inter Typography, and 8px Spacing System.`,
      fonts.regular,
      14,
      '#52506E',
      { colorVar: colors['text/secondary'], wrapWidth: 1100 }
    )
  );

  // Official Colours + Theme Comparison
  const paletteRow = autoLayout('HORIZONTAL', { name: 'Themes Comparison', gap: 24 });
  for (const mode of ['light', 'dark'] as const) {
    const isDark = mode === 'dark';
    const card = autoLayout('VERTICAL', {
      name: `${isDark ? 'Dark' : 'Light'} Theme Tokens`,
      gap: 12,
      padding: 24,
      radius: 16,
      fill: [solid(isDark ? '#14122B' : '#FFFFFF')],
      stroke: [solid(isDark ? '#2B274F' : '#E4E3F0')],
    });
    card.resize(610, 100);
    card.counterAxisSizingMode = 'FIXED';
    card.appendChild(
      makeText(isDark ? 'Dark Theme Colour Tokens' : 'Light Theme Colour Tokens', fonts.bold, 18, isDark ? '#F8F8FC' : '#14122B')
    );

    const grid = autoLayout('HORIZONTAL', { name: 'Grid', gap: 12 });
    grid.layoutWrap = 'WRAP';
    for (const [tokenName, spec] of Object.entries(COLOR_PALETTE)) {
      const hex = isDark ? spec.dark : spec.light;
      const chip = autoLayout('HORIZONTAL', {
        name: tokenName,
        gap: 8,
        padding: [8, 10, 8, 8],
        radius: 8,
        fill: [solid(isDark ? '#1E1B3D' : '#F8F8FC')],
        stroke: [solid(isDark ? '#2B274F' : '#E4E3F0')],
        counterAlign: 'CENTER',
      });
      chip.resize(180, 42);
      chip.primaryAxisSizingMode = 'FIXED';
      chip.counterAxisSizingMode = 'FIXED';
      const sw = figma.createRectangle();
      sw.resize(24, 24);
      sw.cornerRadius = 6;
      sw.fills = [solid(hex)];
      sw.strokes = [solid(isDark ? '#3E396E' : '#CECCE0')];
      sw.strokeWeight = 1;
      chip.appendChild(sw);
      const col = autoLayout('VERTICAL', { gap: 1 });
      col.appendChild(makeText(tokenName, fonts.semiBold, 10, isDark ? '#F8F8FC' : '#14122B'));
      col.appendChild(makeText(hex, fonts.regular, 10, isDark ? '#BCB9D8' : '#52506E'));
      chip.appendChild(col);
      grid.appendChild(chip);
    }
    card.appendChild(grid);
    grid.layoutSizingHorizontal = 'FILL';
    paletteRow.appendChild(card);
  }
  root.appendChild(paletteRow);

  // Spacing & Typography Summary
  const bottomRow = autoLayout('HORIZONTAL', { name: 'Type & 8px Spacing', gap: 24 });

  const typeBox = autoLayout('VERTICAL', {
    name: 'Typography — Inter',
    gap: 12,
    padding: 24,
    radius: 16,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  typeBox.resize(610, 100);
  typeBox.counterAxisSizingMode = 'FIXED';
  typeBox.appendChild(makeText('Typography — Inter', fonts.bold, 18, '#14122B', { colorVar: colors['text/primary'] }));
  const samples: Array<[string, FontName, number, number]> = [
    ['Display 32 / 40 · Discover · Explore · Connect', fonts.bold, 24, 30],
    ['H1 28 / 36 · Screen Heading', fonts.bold, 20, 26],
    ['H2 22 / 28 · Section Title', fonts.bold, 18, 24],
    ['H3 18 / 24 · Card & Header Title', fonts.semiBold, 16, 22],
    ['Body 14 / 20 · Captions, descriptions and feed copy', fonts.regular, 14, 20],
    ['Caption 12 / 16 · Metadata, timestamps & affiliate tags', fonts.medium, 12, 16],
  ];
  for (const [txt, fn, fs, lh] of samples) {
    typeBox.appendChild(makeText(txt, fn, fs, '#14122B', { lineHeight: lh, colorVar: colors['text/primary'], wrapWidth: 550 }));
  }
  bottomRow.appendChild(typeBox);

  const spaceBox = autoLayout('VERTICAL', {
    name: '8px Spacing System',
    gap: 12,
    padding: 24,
    radius: 16,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  spaceBox.resize(610, 100);
  spaceBox.counterAxisSizingMode = 'FIXED';
  spaceBox.appendChild(makeText('8px Spacing Scale & Radii', fonts.bold, 18, '#14122B', { colorVar: colors['text/primary'] }));
  for (const [name, spec] of Object.entries(SPACING_TOKENS)) {
    const row = autoLayout('HORIZONTAL', { gap: 12, counterAlign: 'CENTER' });
    const bar = figma.createRectangle();
    bar.resize(Math.min(240, spec.value === 999 ? 120 : spec.value * 3), 12);
    bar.cornerRadius = 4;
    bar.fills = [boundPaint(name.startsWith('radius') ? '#FF6B4A' : '#3A2FD0', colors[name.startsWith('radius') ? 'accent/default' : 'primary/default'])];
    row.appendChild(makeText(`${name}: ${spec.value}px`, fonts.medium, 12, '#14122B', { colorVar: colors['text/primary'] }));
    row.appendChild(bar);
    spaceBox.appendChild(row);
  }
  bottomRow.appendChild(spaceBox);

  root.appendChild(bottomRow);
  page.appendChild(root);
}

function buildContentLibraryReferenceFrame(page: PageNode, fonts: FontMap, colors: ColorVarMap) {
  for (const ch of [...page.children]) {
    if (ch.name === 'Sample Content Library — Reference') {
      ch.remove();
    }
  }
  let maxY = 0;
  for (const ch of page.children) {
    maxY = Math.max(maxY, ch.y + ch.height);
  }

  const ref = autoLayout('VERTICAL', {
    name: 'Sample Content Library — Reference',
    gap: 24,
    padding: 40,
    radius: 20,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  ref.resize(1360, 100);
  ref.counterAxisSizingMode = 'FIXED';
  ref.x = 0;
  ref.y = maxY > 0 ? maxY + 48 : 0;

  ref.appendChild(
    makeText('Sample Content Library — Demonstration Reference', fonts.bold, 24, '#14122B', { colorVar: colors['text/primary'] })
  );
  ref.appendChild(
    makeText(
      `${CONTENT_LIBRARY_STATS.totalPosts} Posts (${CONTENT_LIBRARY_STATS.nonShoppingPosts} non-shopping · ${CONTENT_LIBRARY_STATS.taggedPosts} tagged, 8 per category) · ${CONTENT_LIBRARY_STATS.totalCreators} Creators (2 per category) · ${CONTENT_LIBRARY_STATS.totalPartners} Partners (A–F) · ${CONTENT_LIBRARY_STATS.totalProducts} Products (4 per category).`,
      fonts.semiBold,
      13,
      '#3A2FD0',
      { colorVar: colors['text/indigo'], wrapWidth: 1260 }
    )
  );

  // 1. 6 Invented Partners (Partner A – F)
  const pSec = autoLayout('VERTICAL', { name: 'Partners A-F', gap: 10 });
  pSec.appendChild(makeText('Invented Partners (6 · Partner A – Partner F)', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  const pGrid = autoLayout('HORIZONTAL', { gap: 12 });
  pGrid.layoutWrap = 'WRAP';
  for (const pt of DEMO_PARTNERS) {
    const card = autoLayout('VERTICAL', {
      gap: 4,
      padding: 12,
      radius: 12,
      fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    card.resize(410, 100);
    card.counterAxisSizingMode = 'FIXED';
    card.appendChild(makeText(`${pt.slot} · ${pt.name} (${pt.domain})`, fonts.bold, 13, '#14122B', { colorVar: colors['text/primary'] }));
    card.appendChild(makeText(`${pt.primaryCategory} · ${pt.demoBadge}`, fonts.semiBold, 11, '#137A55', { colorVar: colors['text/success'] }));
    card.appendChild(makeText(pt.description, fonts.regular, 11, '#52506E', { colorVar: colors['text/secondary'], wrapWidth: 386 }));
    pGrid.appendChild(card);
  }
  pSec.appendChild(pGrid);
  pGrid.layoutSizingHorizontal = 'FILL';
  ref.appendChild(pSec);
  pSec.layoutSizingHorizontal = 'FILL';

  // 2. 10 Fictional Creators (2 per category)
  const cSec = autoLayout('VERTICAL', { name: 'Creators 10', gap: 10 });
  cSec.appendChild(makeText('Fictional Creators (10 · 2 per category)', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  const cGrid = autoLayout('HORIZONTAL', { gap: 12 });
  cGrid.layoutWrap = 'WRAP';
  for (const cr of DEMO_CREATORS) {
    const card = autoLayout('VERTICAL', {
      gap: 4,
      padding: 12,
      radius: 12,
      fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    card.resize(244, 100);
    card.counterAxisSizingMode = 'FIXED';
    card.appendChild(makeText(`${cr.name} (${cr.initials})`, fonts.bold, 12, '#14122B', { colorVar: colors['text/primary'] }));
    card.appendChild(makeText(`${cr.username} · ${cr.category}`, fonts.semiBold, 11, '#3A2FD0', { colorVar: colors['text/indigo'] }));
    card.appendChild(makeText(cr.bio, fonts.regular, 10, '#52506E', { colorVar: colors['text/secondary'], wrapWidth: 220 }));
    cGrid.appendChild(card);
  }
  cSec.appendChild(cGrid);
  cGrid.layoutSizingHorizontal = 'FILL';
  ref.appendChild(cSec);
  cSec.layoutSizingHorizontal = 'FILL';

  // 3. 20 Fictional Products (4 per category)
  const prSec = autoLayout('VERTICAL', { name: 'Products 20', gap: 10 });
  prSec.appendChild(makeText('Product Catalogue (20 · 4 per category)', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  const prGrid = autoLayout('HORIZONTAL', { gap: 12 });
  prGrid.layoutWrap = 'WRAP';
  for (const pr of DEMO_PRODUCTS) {
    const pt = PARTNER_BY_ID[pr.partnerId];
    const card = autoLayout('VERTICAL', {
      gap: 4,
      padding: 12,
      radius: 12,
      fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    card.resize(306, 100);
    card.counterAxisSizingMode = 'FIXED';
    card.appendChild(makeText(`${pr.title} · ${pr.price}`, fonts.bold, 12, '#14122B', { colorVar: colors['text/primary'], wrapWidth: 282 }));
    card.appendChild(makeText(`${pr.category} · ${pt.name} (${pt.slot})`, fonts.semiBold, 11, '#137A55', { colorVar: colors['text/success'] }));
    card.appendChild(makeText(pr.description, fonts.regular, 10, '#52506E', { colorVar: colors['text/secondary'], wrapWidth: 282 }));
    prGrid.appendChild(card);
  }
  prSec.appendChild(prGrid);
  prGrid.layoutSizingHorizontal = 'FILL';
  ref.appendChild(prSec);
  prSec.layoutSizingHorizontal = 'FILL';

  // 4. 40-Post Distribution Summary
  const distSec = autoLayout('VERTICAL', { name: 'Posts Distribution 40', gap: 8 });
  distSec.appendChild(makeText('Sample Posts Distribution (40 total · 8 non-shopping · 32 tagged)', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  for (const cat of CATEGORIES_5) {
    const catPosts = SAMPLE_POSTS.filter((p) => p.category === cat.name);
    const nonShop = catPosts.filter((p) => !p.productId).length;
    const tagged = catPosts.length - nonShop;
    const row = autoLayout('HORIZONTAL', {
      padding: 10,
      radius: 10,
      fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    });
    row.appendChild(
      makeText(
        `${cat.name}: ${catPosts.length} posts (${nonShop} non-shopping · ${tagged} tagged with Affiliate Link + Demo partner (prototype) badge)`,
        fonts.medium,
        12,
        '#14122B',
        { colorVar: colors['text/primary'] }
      )
    );
    distSec.appendChild(row);
    row.layoutSizingHorizontal = 'FILL';
  }
  ref.appendChild(distSec);
  distSec.layoutSizingHorizontal = 'FILL';

  page.appendChild(ref);
}

interface ComponentLibrary {
  logoFull: ComponentNode;
  logoMark: ComponentNode;
  primaryBtn: ComponentNode;
  secondaryBtn: ComponentNode;
  reportIconBtn: ComponentNode;
  likeDefault: ComponentNode;
  likeActive: ComponentNode;
  saveRowUnselected: ComponentNode;
  saveRowSelected: ComponentNode;
  publishReady: ComponentNode;
  publishDone: ComponentNode;
  submitReportReady: ComponentNode;
  submitReportDone: ComponentNode;
  searchBar: ComponentNode;
  verifiedBadge: ComponentNode;
  disclosureCompact: ComponentNode;
  disclosureFull: ComponentNode;
  interestUnselected: ComponentNode;
  interestSelected: ComponentNode;
  bottomNavHome: ComponentNode;
  bottomNavExplore: ComponentNode;
  bottomNavDefault: ComponentNode;
  productCard: ComponentNode;
  categoryCard: ComponentNode;
  creatorHeader: ComponentNode;
  businessHeader: ComponentNode;
  saveSheet: ComponentNode;
  reportMenu: ComponentNode;
}

async function buildComponentsPage(page: PageNode, fonts: FontMap, colors: ColorVarMap): Promise<ComponentLibrary> {
  clearGeneratedFrames(page);
  let cursorY = 40;

  const placeSection = (title: string, nodes: SceneNode[], gap = 24) => {
    const hdr = makeText(title, fonts.bold, 20, '#14122B', { colorVar: colors['text/primary'] });
    hdr.x = 40;
    hdr.y = cursorY;
    page.appendChild(hdr);
    cursorY += 36;
    let x = 40;
    let maxH = 0;
    for (const n of nodes) {
      page.appendChild(n);
      n.x = x;
      n.y = cursorY;
      x += n.width + gap;
      maxH = Math.max(maxH, n.height);
    }
    cursorY += maxH + 48;
  };

  // 1. Official Logos
  const logoFull = figma.createComponent();
  logoFull.name = 'Logo / Full';
  logoFull.resize(112, 30);
  const lfSvg = figma.createNodeFromSvg(buildLogoSvg('full', OFFICIAL_COLORS.navy, OFFICIAL_COLORS.coral, 112));
  lfSvg.resize(112, 30);
  lfSvg.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
  logoFull.appendChild(lfSvg);

  const logoMark = figma.createComponent();
  logoMark.name = 'Logo / Mark';
  logoMark.resize(36, 34);
  const lmSvg = figma.createNodeFromSvg(buildLogoSvg('mark', OFFICIAL_COLORS.navy, OFFICIAL_COLORS.coral, 36));
  lmSvg.resize(36, 34);
  lmSvg.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
  logoMark.appendChild(lmSvg);

  placeSection('Brand — Official KURIVA Vector Logo', [logoFull, logoMark]);

  // 2. Buttons
  const primaryBtn = figma.createComponent();
  primaryBtn.name = 'Button / Primary';
  primaryBtn.layoutMode = 'HORIZONTAL';
  primaryBtn.primaryAxisAlignItems = 'CENTER';
  primaryBtn.counterAxisAlignItems = 'CENTER';
  primaryBtn.paddingLeft = 24;
  primaryBtn.paddingRight = 24;
  primaryBtn.resize(342, 52);
  primaryBtn.primaryAxisSizingMode = 'FIXED';
  primaryBtn.counterAxisSizingMode = 'FIXED';
  primaryBtn.cornerRadius = 16;
  primaryBtn.fills = [boundPaint('#3A2FD0', colors['primary/default'])];
  const pBtnKey = primaryBtn.addComponentProperty('Label', 'TEXT', 'Continue');
  const pBtnTxt = makeText('Continue', fonts.semiBold, 15, '#FFFFFF', { colorVar: colors['text/onPrimary'] });
  primaryBtn.appendChild(pBtnTxt);
  pBtnTxt.componentPropertyReferences = { characters: pBtnKey };

  const secondaryBtn = figma.createComponent();
  secondaryBtn.name = 'Button / Secondary';
  secondaryBtn.layoutMode = 'HORIZONTAL';
  secondaryBtn.primaryAxisAlignItems = 'CENTER';
  secondaryBtn.counterAxisAlignItems = 'CENTER';
  secondaryBtn.paddingLeft = 20;
  secondaryBtn.paddingRight = 20;
  secondaryBtn.resize(164, 44);
  secondaryBtn.primaryAxisSizingMode = 'FIXED';
  secondaryBtn.counterAxisSizingMode = 'FIXED';
  secondaryBtn.cornerRadius = 12;
  secondaryBtn.fills = [boundPaint('#FFFFFF', colors['bg/surface'])];
  secondaryBtn.strokes = [boundPaint('#CECCE0', colors['border/strong'])];
  secondaryBtn.strokeWeight = 1;
  const sBtnKey = secondaryBtn.addComponentProperty('Label', 'TEXT', 'Follow');
  const sBtnTxt = makeText('Follow', fonts.semiBold, 14, '#14122B', { colorVar: colors['text/primary'] });
  secondaryBtn.appendChild(sBtnTxt);
  sBtnTxt.componentPropertyReferences = { characters: sBtnKey };

  const reportIconBtn = figma.createComponent();
  reportIconBtn.name = 'Button / Report Icon';
  reportIconBtn.layoutMode = 'HORIZONTAL';
  reportIconBtn.primaryAxisSizingMode = 'AUTO';
  reportIconBtn.counterAxisSizingMode = 'AUTO';
  reportIconBtn.counterAxisAlignItems = 'CENTER';
  reportIconBtn.paddingTop = 6;
  reportIconBtn.paddingRight = 6;
  reportIconBtn.paddingBottom = 6;
  reportIconBtn.paddingLeft = 6;
  reportIconBtn.cornerRadius = 999;
  reportIconBtn.fills = [boundPaint('#FFF0EC', colors['bg/coralSoft'])];
  reportIconBtn.appendChild(makeIcon('flag', '#D84727', 16));

  // Interactive Like Toggle ComponentSet (Liked=False <-> Liked=True)
  const makeLikeVariant = (liked: boolean) => {
    const c = figma.createComponent();
    c.name = `Liked=${liked ? 'True' : 'False'}`;
    c.layoutMode = 'HORIZONTAL';
    c.primaryAxisSizingMode = 'AUTO';
    c.counterAxisSizingMode = 'AUTO';
    c.counterAxisAlignItems = 'CENTER';
    c.itemSpacing = 5;
    c.paddingTop = 4;
    c.paddingBottom = 4;
    c.paddingLeft = 4;
    c.paddingRight = 4;
    const countKey = c.addComponentProperty('Count', 'TEXT', '1,840');
    c.appendChild(makeIcon(liked ? 'heartFilled' : 'heart', liked ? '#FF6B4A' : '#14122B', 20));
    const cnt = makeText('1,840', fonts.semiBold, 12, liked ? '#D84727' : '#14122B', {
      colorVar: liked ? colors['text/coral'] : colors['text/primary'],
    });
    c.appendChild(cnt);
    cnt.componentPropertyReferences = { characters: countKey };
    return c;
  };
  const likeDefault = makeLikeVariant(false);
  const likeActive = makeLikeVariant(true);
  const likeSet = figma.combineAsVariants([likeDefault, likeActive], page);
  likeSet.name = 'Button / Like Toggle';
  likeDefault.x = 16;
  likeDefault.y = 16;
  likeActive.x = likeDefault.width + 32;
  likeActive.y = 16;
  likeSet.resizeWithoutConstraints(likeActive.x + likeActive.width + 16, 60);

  placeSection('Buttons & Interactive Like Toggle', [primaryBtn, secondaryBtn, reportIconBtn, likeSet]);

  // 3. Badges, Disclosure & Interest Chips
  const verifiedBadge = figma.createComponent();
  verifiedBadge.name = 'Badge / Verified Partner';
  verifiedBadge.layoutMode = 'HORIZONTAL';
  verifiedBadge.primaryAxisSizingMode = 'AUTO';
  verifiedBadge.counterAxisSizingMode = 'AUTO';
  verifiedBadge.counterAxisAlignItems = 'CENTER';
  verifiedBadge.itemSpacing = 4;
  verifiedBadge.paddingLeft = 8;
  verifiedBadge.paddingRight = 8;
  verifiedBadge.paddingTop = 4;
  verifiedBadge.paddingBottom = 4;
  verifiedBadge.cornerRadius = 999;
  verifiedBadge.fills = [boundPaint('#E7F6EF', colors['bg/successSoft'])];
  verifiedBadge.appendChild(makeIcon('shieldCheck', '#137A55', 13));
  verifiedBadge.appendChild(makeText('Demo partner (prototype)', fonts.semiBold, 11, '#137A55', { colorVar: colors['text/success'] }));

  const makeDisc = (variantName: string, text: string) => {
    const c = figma.createComponent();
    c.name = variantName;
    c.layoutMode = 'HORIZONTAL';
    c.primaryAxisSizingMode = 'AUTO';
    c.counterAxisSizingMode = 'AUTO';
    c.counterAxisAlignItems = 'CENTER';
    c.itemSpacing = 5;
    c.paddingLeft = 8;
    c.paddingRight = 8;
    c.paddingTop = 4;
    c.paddingBottom = 4;
    c.cornerRadius = 8;
    c.fills = [boundPaint('#FFF0EC', colors['bg/coralSoft'])];
    c.appendChild(makeIcon('info', '#D84727', 12));
    c.appendChild(makeText(text, fonts.semiBold, 11, '#D84727', { colorVar: colors['text/coral'] }));
    return c;
  };
  const disclosureCompact = makeDisc('Variant=Compact', 'Affiliate link');
  const disclosureFull = makeDisc('Variant=Full', 'Affiliate link · KURIVA may earn a commission');
  const discSet = figma.combineAsVariants([disclosureCompact, disclosureFull], page);
  discSet.name = 'Badge / Affiliate Disclosure';
  disclosureCompact.x = 16;
  disclosureCompact.y = 16;
  disclosureFull.x = 16;
  disclosureFull.y = 56;
  discSet.resizeWithoutConstraints(Math.max(disclosureCompact.width, disclosureFull.width) + 32, 96);

  const makeInterest = (selected: boolean) => {
    const c = figma.createComponent();
    c.name = `Selected=${selected ? 'True' : 'False'}`;
    c.layoutMode = 'HORIZONTAL';
    c.primaryAxisSizingMode = 'AUTO';
    c.counterAxisSizingMode = 'AUTO';
    c.counterAxisAlignItems = 'CENTER';
    c.itemSpacing = 8;
    c.paddingLeft = 16;
    c.paddingRight = 16;
    c.paddingTop = 12;
    c.paddingBottom = 12;
    c.cornerRadius = 999;
    c.fills = [boundPaint(selected ? '#3A2FD0' : '#FFFFFF', selected ? colors['primary/default'] : colors['bg/surface'])];
    if (!selected) {
      c.strokes = [boundPaint('#CECCE0', colors['border/strong'])];
      c.strokeWeight = 1;
    }
    const key = c.addComponentProperty('Label', 'TEXT', 'Fashion');
    if (selected) c.appendChild(makeIcon('check', '#FFFFFF', 14));
    const txt = makeText('Fashion', fonts.semiBold, 14, selected ? '#FFFFFF' : '#14122B', {
      colorVar: selected ? colors['text/onPrimary'] : colors['text/primary'],
    });
    c.appendChild(txt);
    txt.componentPropertyReferences = { characters: key };
    return c;
  };
  const interestUnselected = makeInterest(false);
  const interestSelected = makeInterest(true);
  const chipSet = figma.combineAsVariants([interestUnselected, interestSelected], page);
  chipSet.name = 'Chip / Interest';
  interestUnselected.x = 16;
  interestUnselected.y = 16;
  interestSelected.x = interestUnselected.width + 32;
  interestSelected.y = 16;
  chipSet.resizeWithoutConstraints(interestSelected.x + interestSelected.width + 16, 76);

  // Wire interactive toggle between Chip / Interest states
  await interestUnselected.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: interestSelected.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.15 },
        },
      ],
    },
  ]);
  await interestSelected.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: interestUnselected.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.15 },
        },
      ],
    },
  ]);
  await likeDefault.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: likeActive.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.15 },
        },
      ],
    },
  ]);
  await likeActive.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: likeDefault.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.15 },
        },
      ],
    },
  ]);

  placeSection('Badges, Disclosures & Interest Chips', [verifiedBadge, discSet, chipSet]);

  // 4. Search Bar
  const searchBar = figma.createComponent();
  searchBar.name = 'Input / Search Bar';
  searchBar.layoutMode = 'HORIZONTAL';
  searchBar.primaryAxisSizingMode = 'FIXED';
  searchBar.counterAxisSizingMode = 'FIXED';
  searchBar.counterAxisAlignItems = 'CENTER';
  searchBar.itemSpacing = 10;
  searchBar.paddingLeft = 16;
  searchBar.paddingRight = 10;
  searchBar.resize(342, 48);
  searchBar.cornerRadius = 16;
  searchBar.fills = [boundPaint('#FFFFFF', colors['bg/surface'])];
  searchBar.strokes = [boundPaint('#E4E3F0', colors['border/subtle'])];
  searchBar.strokeWeight = 1;
  searchBar.appendChild(makeIcon('search', '#7E7B99', 18));
  const sbKey = searchBar.addComponentProperty('Placeholder', 'TEXT', 'Search products, creators, places');
  const sbText = makeText('Search products, creators, places', fonts.regular, 14, '#7E7B99', {
    colorVar: colors['text/tertiary'],
  });
  searchBar.appendChild(sbText);
  sbText.layoutSizingHorizontal = 'FILL';
  sbText.componentPropertyReferences = { characters: sbKey };
  const filterBtn = autoLayout('HORIZONTAL', {
    name: 'Filter',
    padding: 8,
    radius: 10,
    fill: [boundPaint('#ECEAFF', colors['bg/indigoSoft'])],
  });
  filterBtn.appendChild(makeIcon('sliders', '#3A2FD0', 16));
  searchBar.appendChild(filterBtn);

  placeSection('Search Bar', [searchBar]);

  // 5. Category Card (for 3-column Explore grid) & Product Card
  const categoryCard = figma.createComponent();
  categoryCard.name = 'Card / Category';
  categoryCard.layoutMode = 'VERTICAL';
  categoryCard.primaryAxisSizingMode = 'FIXED';
  categoryCard.counterAxisSizingMode = 'FIXED';
  categoryCard.primaryAxisAlignItems = 'SPACE_BETWEEN';
  categoryCard.paddingTop = 10;
  categoryCard.paddingBottom = 10;
  categoryCard.paddingLeft = 10;
  categoryCard.paddingRight = 10;
  categoryCard.resize(108, 128);
  categoryCard.cornerRadius = 16;
  categoryCard.fills = [gradPaint('#3A2FD0', '#6C63FF')];
  const catCountKey = categoryCard.addComponentProperty('Count', 'TEXT', '142 finds');
  const catNameKey = categoryCard.addComponentProperty('Title', 'TEXT', 'Fashion');
  const topPill = autoLayout('HORIZONTAL', {
    padding: [4, 8, 4, 8],
    radius: 999,
    fill: [solid('#14122B', 0.35)],
  });
  const countTxt = makeText('142 finds', fonts.medium, 10, '#F8F8FC');
  topPill.appendChild(countTxt);
  countTxt.componentPropertyReferences = { characters: catCountKey };
  categoryCard.appendChild(topPill);
  const nameTxt = makeText('Fashion', fonts.bold, 14, '#FFFFFF');
  categoryCard.appendChild(nameTxt);
  nameTxt.componentPropertyReferences = { characters: catNameKey };

  const productCard = figma.createComponent();
  productCard.name = 'Card / Product';
  productCard.layoutMode = 'VERTICAL';
  productCard.primaryAxisSizingMode = 'AUTO';
  productCard.counterAxisSizingMode = 'FIXED';
  productCard.resize(165, 100);
  productCard.cornerRadius = 16;
  productCard.clipsContent = true;
  productCard.fills = [boundPaint('#FFFFFF', colors['bg/surface'])];
  productCard.strokes = [boundPaint('#E4E3F0', colors['border/subtle'])];
  productCard.strokeWeight = 1;

  const pcMedia = autoLayout('VERTICAL', {
    name: 'Media',
    padding: 10,
    align: 'MIN',
    counterAlign: 'MAX',
    fill: [gradPaint('#3A2FD0', '#6C63FF')],
  });
  pcMedia.resize(165, 132);
  pcMedia.primaryAxisSizingMode = 'FIXED';
  pcMedia.counterAxisSizingMode = 'FIXED';
  const pcSave = autoLayout('HORIZONTAL', { padding: 6, radius: 999, fill: [solid('#FFFFFF', 0.9)] });
  pcSave.appendChild(makeIcon('bookmark', '#14122B', 14));
  pcMedia.appendChild(pcSave);
  productCard.appendChild(pcMedia);
  pcMedia.layoutSizingHorizontal = 'FILL';

  const pcBody = autoLayout('VERTICAL', { name: 'Body', gap: 6, padding: 12 });
  const pcPartnerKey = productCard.addComponentProperty('Partner', 'TEXT', 'Atelier Veda');
  const pcTitleKey = productCard.addComponentProperty('Title', 'TEXT', 'Washed Linen Trench');
  const pcPriceKey = productCard.addComponentProperty('Price', 'TEXT', '₹4,850');

  const pcTitle = makeText('Washed Linen Trench', fonts.semiBold, 13, '#14122B', {
    colorVar: colors['text/primary'],
    lineHeight: 18,
    wrapWidth: 141,
  });
  pcBody.appendChild(pcTitle);
  pcTitle.componentPropertyReferences = { characters: pcTitleKey };

  const pcPartnerRow = autoLayout('HORIZONTAL', { gap: 4, counterAlign: 'CENTER' });
  pcPartnerRow.appendChild(makeIcon('shieldCheck', '#137A55', 12));
  const pcPartnerTxt = makeText('Atelier Veda', fonts.medium, 11, '#52506E', { colorVar: colors['text/secondary'] });
  pcPartnerRow.appendChild(pcPartnerTxt);
  pcPartnerTxt.componentPropertyReferences = { characters: pcPartnerKey };
  pcBody.appendChild(pcPartnerRow);

  const pcPrice = makeText('₹4,850', fonts.bold, 14, '#14122B', { colorVar: colors['text/primary'] });
  pcBody.appendChild(pcPrice);
  pcPrice.componentPropertyReferences = { characters: pcPriceKey };

  const pcDisc = disclosureCompact.createInstance();
  pcBody.appendChild(pcDisc);
  productCard.appendChild(pcBody);
  pcBody.layoutSizingHorizontal = 'FILL';

  placeSection('Category Card & Product Card', [categoryCard, productCard]);

  // 6. Creator Profile Header & Business Profile Header
  const creatorHeader = figma.createComponent();
  creatorHeader.name = 'Header / Creator Profile';
  creatorHeader.layoutMode = 'VERTICAL';
  creatorHeader.primaryAxisSizingMode = 'AUTO';
  creatorHeader.counterAxisSizingMode = 'FIXED';
  creatorHeader.resize(390, 100);
  creatorHeader.fills = [boundPaint('#FFFFFF', colors['bg/surface'])];
  creatorHeader.strokes = [boundPaint('#E4E3F0', colors['border/subtle'])];
  const chBanner = figma.createRectangle();
  chBanner.resize(390, 88);
  chBanner.fills = [gradPaint('#3A2FD0', '#14122B')];
  creatorHeader.appendChild(chBanner);
  const chBody = autoLayout('VERTICAL', { gap: 8, padding: 16 });
  const chTop = autoLayout('HORIZONTAL', { gap: 12, counterAlign: 'CENTER' });
  const chAv = autoLayout('HORIZONTAL', {
    padding: 0,
    align: 'CENTER',
    counterAlign: 'CENTER',
    radius: 999,
    fill: [solid('#FF6B4A')],
  });
  chAv.resize(48, 48);
  chAv.primaryAxisSizingMode = 'FIXED';
  chAv.counterAxisSizingMode = 'FIXED';
  chAv.appendChild(makeText('EV', fonts.bold, 16, '#FFFFFF'));
  chTop.appendChild(chAv);
  const chMeta = autoLayout('VERTICAL', { gap: 2 });
  chMeta.appendChild(makeText('Elena Vance', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  chMeta.appendChild(makeText('@elenastyles · Fashion Creator', fonts.medium, 12, '#52506E', { colorVar: colors['text/secondary'] }));
  chTop.appendChild(chMeta);
  chBody.appendChild(chTop);
  chBody.appendChild(makeText('Curating breathable wardrobe staples & honest brand finds.', fonts.regular, 13, '#52506E', { colorVar: colors['text/secondary'], wrapWidth: 358 }));
  creatorHeader.appendChild(chBody);
  chBody.layoutSizingHorizontal = 'FILL';

  const businessHeader = figma.createComponent();
  businessHeader.name = 'Header / Business Profile';
  businessHeader.layoutMode = 'VERTICAL';
  businessHeader.primaryAxisSizingMode = 'AUTO';
  businessHeader.counterAxisSizingMode = 'FIXED';
  businessHeader.resize(390, 100);
  businessHeader.fills = [boundPaint('#FFFFFF', colors['bg/surface'])];
  businessHeader.strokes = [boundPaint('#E4E3F0', colors['border/subtle'])];
  const bhBanner = figma.createRectangle();
  bhBanner.resize(390, 88);
  bhBanner.fills = [gradPaint('#14122B', '#3A2FD0')];
  businessHeader.appendChild(bhBanner);
  const bhBody = autoLayout('VERTICAL', { gap: 8, padding: 16 });
  const bhTop = autoLayout('HORIZONTAL', { gap: 12, counterAlign: 'CENTER' });
  const bhAv = autoLayout('HORIZONTAL', {
    align: 'CENTER',
    counterAlign: 'CENTER',
    radius: 12,
    fill: [solid('#3A2FD0')],
  });
  bhAv.resize(48, 48);
  bhAv.primaryAxisSizingMode = 'FIXED';
  bhAv.counterAxisSizingMode = 'FIXED';
  bhAv.appendChild(makeText('AV', fonts.bold, 16, '#FFFFFF'));
  bhTop.appendChild(bhAv);
  const bhMeta = autoLayout('VERTICAL', { gap: 4 });
  bhMeta.appendChild(makeText('Atelier Veda', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  bhMeta.appendChild(verifiedBadge.createInstance());
  bhTop.appendChild(bhMeta);
  bhBody.appendChild(bhTop);
  bhBody.appendChild(makeText('Small-batch linen tailoring · Fashion Partner · Bengaluru', fonts.regular, 13, '#52506E', { colorVar: colors['text/secondary'], wrapWidth: 358 }));
  businessHeader.appendChild(bhBody);
  bhBody.layoutSizingHorizontal = 'FILL';

  placeSection('Profile Headers — Creator & Business', [creatorHeader, businessHeader]);

  // 7. 5-Tab Bottom Navigation (Home, Reels [disabled + Coming Soon], Create, Explore, Profile)
  const buildNavVariant = (activeTab: 'Home' | 'Explore' | 'None') => {
    const c = figma.createComponent();
    c.name = `Active=${activeTab}`;
    c.layoutMode = 'VERTICAL';
    c.primaryAxisSizingMode = 'FIXED';
    c.counterAxisSizingMode = 'FIXED';
    c.resize(390, 88);
    c.paddingTop = 8;
    c.paddingBottom = 8;
    c.paddingLeft = 8;
    c.paddingRight = 8;
    c.primaryAxisAlignItems = 'SPACE_BETWEEN';
    c.counterAxisAlignItems = 'CENTER';
    c.fills = [boundPaint('#FFFFFF', colors['bg/surface'])];
    c.strokes = [boundPaint('#E4E3F0', colors['border/subtle'])];
    c.strokeTopWeight = 1;
    c.strokeBottomWeight = 0;
    c.strokeLeftWeight = 0;
    c.strokeRightWeight = 0;

    const row = autoLayout('HORIZONTAL', { name: 'Tabs', align: 'SPACE_BETWEEN', counterAlign: 'CENTER' });
    const tabs: Array<{ label: string; icon: keyof typeof ICONS; disabled?: boolean; badge?: string }> = [
      { label: 'Home', icon: 'home' },
      { label: 'Reels', icon: 'reels', disabled: true, badge: 'Coming Soon' },
      { label: 'Create', icon: 'create' },
      { label: 'Explore', icon: 'explore' },
      { label: 'Profile', icon: 'profile' },
    ];

    for (const tab of tabs) {
      const isActive = tab.label === activeTab;
      const item = autoLayout('VERTICAL', {
        name: `Tab / ${tab.label}`,
        gap: 3,
        align: 'CENTER',
        counterAlign: 'CENTER',
      });
      item.resize(70, 56);
      item.primaryAxisSizingMode = 'FIXED';
      item.counterAxisSizingMode = 'FIXED';
      if (tab.disabled) item.opacity = 0.52;

      const iconColor = isActive ? '#3A2FD0' : tab.disabled ? '#7E7B99' : '#52506E';
      item.appendChild(makeIcon(tab.icon, iconColor, 20));
      item.appendChild(
        makeText(tab.label, isActive ? fonts.bold : fonts.medium, 10, iconColor, {
          colorVar: isActive ? colors['text/indigo'] : colors['text/secondary'],
        })
      );
      if (tab.badge) {
        const soon = autoLayout('HORIZONTAL', {
          name: 'Coming Soon Pill',
          padding: [1, 4, 1, 4],
          radius: 999,
          fill: [boundPaint('#EFEFF7', colors['bg/muted'])],
        });
        soon.appendChild(makeText(tab.badge, fonts.semiBold, 7, '#52506E', { colorVar: colors['text/secondary'] }));
        item.appendChild(soon);
      }
      row.appendChild(item);
    }
    c.appendChild(row);
    row.layoutSizingHorizontal = 'FILL';

    const homeBar = figma.createRectangle();
    homeBar.name = 'Home Indicator';
    homeBar.resize(134, 4);
    homeBar.cornerRadius = 999;
    homeBar.fills = [boundPaint('#14122B', colors['text/primary'])];
    homeBar.opacity = 0.25;
    c.appendChild(homeBar);
    return c;
  };

  const bottomNavHome = buildNavVariant('Home');
  const bottomNavExplore = buildNavVariant('Explore');
  const bottomNavDefault = buildNavVariant('None');
  const navSet = figma.combineAsVariants([bottomNavHome, bottomNavExplore, bottomNavDefault], page);
  navSet.name = 'Nav / Bottom 5-Tab';
  bottomNavHome.x = 16;
  bottomNavHome.y = 16;
  bottomNavExplore.x = 16;
  bottomNavExplore.y = 120;
  bottomNavDefault.x = 16;
  bottomNavDefault.y = 224;
  navSet.resizeWithoutConstraints(422, 328);

  placeSection('Bottom Navigation (5-Tab · Reels Coming Soon)', [navSet]);

  // 8. Save Collection Sheet & Report Menu (for complete component inventory)
  const saveSheet = figma.createComponent();
  saveSheet.name = 'Sheet / Save Collection';
  saveSheet.layoutMode = 'VERTICAL';
  saveSheet.primaryAxisSizingMode = 'AUTO';
  saveSheet.counterAxisSizingMode = 'FIXED';
  saveSheet.resize(390, 100);
  saveSheet.itemSpacing = 12;
  saveSheet.paddingTop = 16;
  saveSheet.paddingBottom = 24;
  saveSheet.paddingLeft = 24;
  saveSheet.paddingRight = 24;
  saveSheet.cornerRadius = 24;
  saveSheet.fills = [boundPaint('#FFFFFF', colors['bg/surface'])];
  saveSheet.strokes = [boundPaint('#E4E3F0', colors['border/subtle'])];
  saveSheet.appendChild(makeText('Save to Collection', fonts.bold, 18, '#14122B', { colorVar: colors['text/primary'] }));
  for (const colName of ['Fashion Wishlist · 12 items', 'Summer Travel · 8 items']) {
    const r = autoLayout('HORIZONTAL', {
      padding: 12,
      radius: 12,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
      fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    });
    r.appendChild(makeText(colName, fonts.medium, 14, '#14122B', { colorVar: colors['text/primary'] }));
    r.appendChild(makeIcon('bookmarkFilled', '#3A2FD0', 16));
    saveSheet.appendChild(r);
    r.layoutSizingHorizontal = 'FILL';
  }
  const sheetDone = primaryBtn.createInstance();
  saveSheet.appendChild(sheetDone);
  sheetDone.layoutSizingHorizontal = 'FILL';

  const reportMenu = figma.createComponent();
  reportMenu.name = 'Menu / Report Listing';
  reportMenu.layoutMode = 'VERTICAL';
  reportMenu.primaryAxisSizingMode = 'AUTO';
  reportMenu.counterAxisSizingMode = 'FIXED';
  reportMenu.resize(390, 100);
  reportMenu.itemSpacing = 10;
  reportMenu.paddingTop = 16;
  reportMenu.paddingBottom = 24;
  reportMenu.paddingLeft = 24;
  reportMenu.paddingRight = 24;
  reportMenu.cornerRadius = 24;
  reportMenu.fills = [boundPaint('#FFFFFF', colors['bg/surface'])];
  reportMenu.strokes = [boundPaint('#E4E3F0', colors['border/subtle'])];
  reportMenu.appendChild(makeText('Report Listing', fonts.bold, 18, '#14122B', { colorVar: colors['text/primary'] }));
  for (const reason of ['Misleading or inaccurate listing', 'Spam or repetitive content', 'Undisclosed affiliate link']) {
    const r = autoLayout('HORIZONTAL', {
      padding: 12,
      radius: 12,
      gap: 10,
      counterAlign: 'CENTER',
      fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    });
    r.appendChild(makeIcon('flag', '#D84727', 16));
    r.appendChild(makeText(reason, fonts.medium, 13, '#14122B', { colorVar: colors['text/primary'] }));
    reportMenu.appendChild(r);
    r.layoutSizingHorizontal = 'FILL';
  }

  placeSection('Overlays — Save Collection Sheet & Report Menu', [saveSheet, reportMenu]);

  // Interactive Save Collection Row ComponentSet (Selected=False <-> Selected=True)
  const makeSaveRow = (selected: boolean) => {
    const c = figma.createComponent();
    c.name = `Selected=${selected ? 'True' : 'False'}`;
    c.layoutMode = 'HORIZONTAL';
    c.primaryAxisSizingMode = 'FIXED';
    c.counterAxisSizingMode = 'AUTO';
    c.primaryAxisAlignItems = 'SPACE_BETWEEN';
    c.counterAxisAlignItems = 'CENTER';
    c.resize(342, 58);
    c.paddingTop = 12;
    c.paddingBottom = 12;
    c.paddingLeft = 12;
    c.paddingRight = 12;
    c.cornerRadius = 12;
    c.fills = [boundPaint(selected ? '#F8F8FC' : '#FFFFFF', selected ? colors['bg/canvas'] : colors['bg/surface'])];
    c.strokes = [boundPaint(selected ? '#3A2FD0' : '#E4E3F0', selected ? colors['primary/default'] : colors['border/subtle'])];
    c.strokeWeight = selected ? 1.5 : 1;
    const tKey = c.addComponentProperty('Title', 'TEXT', 'Fashion Inspiration');
    const mKey = c.addComponentProperty('Meta', 'TEXT', 'Fashion · 14 items');
    const left = autoLayout('VERTICAL', { gap: 2 });
    const tNode = makeText('Fashion Inspiration', fonts.semiBold, 14, '#14122B', { colorVar: colors['text/primary'] });
    tNode.componentPropertyReferences = { characters: tKey };
    const mNode = makeText('Fashion · 14 items', fonts.regular, 11, '#7E7B99', { colorVar: colors['text/tertiary'] });
    mNode.componentPropertyReferences = { characters: mKey };
    left.appendChild(tNode);
    left.appendChild(mNode);
    c.appendChild(left);
    const circle = autoLayout('HORIZONTAL', {
      align: 'CENTER',
      counterAlign: 'CENTER',
      radius: 999,
      fill: selected ? [solid('#3A2FD0')] : [],
      stroke: selected ? undefined : [solid('#CECCE0')],
    });
    circle.resize(24, 24);
    circle.primaryAxisSizingMode = 'FIXED';
    circle.counterAxisSizingMode = 'FIXED';
    if (selected) circle.appendChild(makeIcon('check', '#FFFFFF', 14));
    c.appendChild(circle);
    return c;
  };
  const saveRowUnselected = makeSaveRow(false);
  const saveRowSelected = makeSaveRow(true);
  const saveRowSet = figma.combineAsVariants([saveRowUnselected, saveRowSelected], page);
  saveRowSet.name = 'Row / Save Collection';
  saveRowUnselected.x = 16;
  saveRowUnselected.y = 16;
  saveRowSelected.x = 16;
  saveRowSelected.y = 92;
  saveRowSet.resizeWithoutConstraints(374, 170);

  await saveRowUnselected.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: saveRowSelected.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.15 },
        },
      ],
    },
  ]);
  await saveRowSelected.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: saveRowUnselected.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.15 },
        },
      ],
    },
  ]);

  // Interactive Publish Discovery Action (State=Ready <-> State=Published)
  const publishReady = figma.createComponent();
  publishReady.name = 'State=Ready';
  publishReady.layoutMode = 'HORIZONTAL';
  publishReady.primaryAxisSizingMode = 'FIXED';
  publishReady.counterAxisSizingMode = 'FIXED';
  publishReady.primaryAxisAlignItems = 'CENTER';
  publishReady.counterAxisAlignItems = 'CENTER';
  publishReady.resize(350, 52);
  publishReady.cornerRadius = 16;
  publishReady.fills = [boundPaint('#3A2FD0', colors['primary/default'])];
  publishReady.appendChild(makeText('Publish Discovery', fonts.semiBold, 15, '#FFFFFF', { colorVar: colors['text/onPrimary'] }));

  const publishDone = figma.createComponent();
  publishDone.name = 'State=Published';
  publishDone.layoutMode = 'VERTICAL';
  publishDone.primaryAxisSizingMode = 'AUTO';
  publishDone.counterAxisSizingMode = 'FIXED';
  publishDone.resize(350, 76);
  publishDone.itemSpacing = 6;
  publishDone.paddingTop = 14;
  publishDone.paddingBottom = 14;
  publishDone.paddingLeft = 14;
  publishDone.paddingRight = 14;
  publishDone.cornerRadius = 14;
  publishDone.fills = [boundPaint('#E7F6EF', colors['bg/successSoft'])];
  publishDone.strokes = [solid('#63C39A')];
  const pdDoneHdr = autoLayout('HORIZONTAL', { gap: 8, counterAlign: 'CENTER' });
  pdDoneHdr.appendChild(makeIcon('check', '#137A55', 16));
  pdDoneHdr.appendChild(makeText('Discovery published! (Simulated)', fonts.bold, 13, '#137A55', { colorVar: colors['text/success'] }));
  publishDone.appendChild(pdDoneHdr);
  publishDone.appendChild(
    makeText('Your Discovery is live in Fashion with transparent affiliate disclosure. Tap to reset.', fonts.regular, 11, '#14122B', {
      lineHeight: 16,
      wrapWidth: 322,
    })
  );

  const publishSet = figma.combineAsVariants([publishReady, publishDone], page);
  publishSet.name = 'Action / Publish Discovery';
  publishReady.x = 16;
  publishReady.y = 16;
  publishDone.x = 16;
  publishDone.y = 88;
  publishSet.resizeWithoutConstraints(382, 196);
  await publishReady.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: publishDone.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.25 },
        },
      ],
    },
  ]);
  await publishDone.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: publishReady.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.2 },
        },
      ],
    },
  ]);

  // Interactive Submit Report Action (State=Ready <-> State=Submitted)
  const submitReportReady = figma.createComponent();
  submitReportReady.name = 'State=Ready';
  submitReportReady.layoutMode = 'HORIZONTAL';
  submitReportReady.primaryAxisSizingMode = 'FIXED';
  submitReportReady.counterAxisSizingMode = 'FIXED';
  submitReportReady.primaryAxisAlignItems = 'CENTER';
  submitReportReady.counterAxisAlignItems = 'CENTER';
  submitReportReady.resize(350, 52);
  submitReportReady.cornerRadius = 16;
  submitReportReady.fills = [boundPaint('#3A2FD0', colors['primary/default'])];
  submitReportReady.appendChild(makeText('Submit report', fonts.semiBold, 15, '#FFFFFF', { colorVar: colors['text/onPrimary'] }));

  const submitReportDone = figma.createComponent();
  submitReportDone.name = 'State=Submitted';
  submitReportDone.layoutMode = 'VERTICAL';
  submitReportDone.primaryAxisSizingMode = 'AUTO';
  submitReportDone.counterAxisSizingMode = 'FIXED';
  submitReportDone.resize(350, 76);
  submitReportDone.itemSpacing = 6;
  submitReportDone.paddingTop = 14;
  submitReportDone.paddingBottom = 14;
  submitReportDone.paddingLeft = 14;
  submitReportDone.paddingRight = 14;
  submitReportDone.cornerRadius = 14;
  submitReportDone.fills = [boundPaint('#E7F6EF', colors['bg/successSoft'])];
  submitReportDone.strokes = [solid('#63C39A')];
  const srDoneHdr = autoLayout('HORIZONTAL', { gap: 8, counterAlign: 'CENTER' });
  srDoneHdr.appendChild(makeIcon('shieldCheck', '#137A55', 16));
  srDoneHdr.appendChild(makeText('Report submitted (Simulated)', fonts.bold, 13, '#137A55', { colorVar: colors['text/success'] }));
  submitReportDone.appendChild(srDoneHdr);
  submitReportDone.appendChild(
    makeText('Thank you for keeping KURIVA safe. Tap to reset state.', fonts.regular, 11, '#14122B', {
      lineHeight: 16,
      wrapWidth: 322,
    })
  );

  const submitReportSet = figma.combineAsVariants([submitReportReady, submitReportDone], page);
  submitReportSet.name = 'Action / Submit Report';
  submitReportReady.x = 16;
  submitReportReady.y = 16;
  submitReportDone.x = 16;
  submitReportDone.y = 88;
  submitReportSet.resizeWithoutConstraints(382, 188);
  await submitReportReady.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: submitReportDone.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.25 },
        },
      ],
    },
  ]);
  await submitReportDone.setReactionsAsync([
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: submitReportReady.id,
          navigation: 'CHANGE_TO' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.2 },
        },
      ],
    },
  ]);

  placeSection('Interactive Flows — Save Row, Publish & Report', [saveRowSet, publishSet, submitReportSet]);

  return {
    logoFull,
    logoMark,
    primaryBtn,
    secondaryBtn,
    reportIconBtn,
    likeDefault,
    likeActive,
    saveRowUnselected,
    saveRowSelected,
    publishReady,
    publishDone,
    submitReportReady,
    submitReportDone,
    searchBar,
    verifiedBadge,
    disclosureCompact,
    disclosureFull,
    interestUnselected,
    interestSelected,
    bottomNavHome,
    bottomNavExplore,
    bottomNavDefault,
    productCard,
    categoryCard,
    creatorHeader,
    businessHeader,
    saveSheet,
    reportMenu,
  };
}

function makeStatusBar(fonts: FontMap, colors: ColorVarMap): FrameNode {
  const sb = autoLayout('HORIZONTAL', {
    name: 'Status Bar',
    padding: [12, 24, 8, 24],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
  });
  sb.resize(390, 40);
  sb.primaryAxisSizingMode = 'FIXED';
  sb.counterAxisSizingMode = 'FIXED';
  sb.appendChild(makeText('9:41', fonts.semiBold, 14, '#14122B', { colorVar: colors['text/primary'] }));
  sb.appendChild(makeText('5G · 100%', fonts.medium, 11, '#52506E', { colorVar: colors['text/secondary'] }));
  return sb;
}

function buildSocialPostNode(
  post: FeedPost,
  fonts: FontMap,
  colors: ColorVarMap,
  lib: ComponentLibrary,
  opts: { largePhotoHeight?: number } = {}
): { frame: FrameNode; productChip?: FrameNode; bookmarkBtn: FrameNode; mediaFrame: FrameNode } {
  const card = autoLayout('VERTICAL', {
    name: `Post / ${post.category} (${post.isShopping ? 'Shopping' : 'Editorial'})`,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    strokeWeight: 1,
  });
  card.resize(390, 100);
  card.counterAxisSizingMode = 'FIXED';
  card.strokeTopWeight = 0;
  card.strokeLeftWeight = 0;
  card.strokeRightWeight = 0;
  card.strokeBottomWeight = 1;

  // Post Header (Instagram single-column style)
  const head = autoLayout('HORIZONTAL', {
    name: 'Post Header',
    padding: [12, 16, 12, 16],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
  });
  const who = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  const av = autoLayout('HORIZONTAL', {
    align: 'CENTER',
    counterAlign: 'CENTER',
    radius: 999,
    fill: [gradPaint(post.gradFrom, post.gradTo)],
  });
  av.resize(36, 36);
  av.primaryAxisSizingMode = 'FIXED';
  av.counterAxisSizingMode = 'FIXED';
  av.appendChild(makeText(post.authorInitials, fonts.bold, 12, '#FFFFFF'));
  who.appendChild(av);

  const meta = autoLayout('VERTICAL', { gap: 2 });
  const nameRow = autoLayout('HORIZONTAL', { gap: 6, counterAlign: 'CENTER' });
  nameRow.appendChild(makeText(post.authorName, fonts.semiBold, 14, '#14122B', { colorVar: colors['text/primary'] }));
  if (post.verified) {
    nameRow.appendChild(makeIcon('shieldCheck', '#137A55', 14));
  }
  meta.appendChild(nameRow);
  meta.appendChild(
    makeText(`${post.authorHandle} · ${post.category} · ${post.time}`, fonts.medium, 11, '#7E7B99', {
      colorVar: colors['text/tertiary'],
    })
  );
  who.appendChild(meta);
  head.appendChild(who);
  head.appendChild(makeIcon('more', '#7E7B99', 18));
  card.appendChild(head);
  head.layoutSizingHorizontal = 'FILL';

  // Large Photo Area (Instagram-style full-width 390px visual)
  const photoH = opts.largePhotoHeight ?? 312;
  const media = autoLayout('VERTICAL', {
    name: 'Post Photo',
    padding: 16,
    align: 'SPACE_BETWEEN',
    fill: [gradPaint(post.gradFrom, post.gradTo)],
    clips: true,
  });
  media.resize(390, photoH);
  media.primaryAxisSizingMode = 'FIXED';
  media.counterAxisSizingMode = 'FIXED';

  const catPill = autoLayout('HORIZONTAL', {
    padding: [4, 10, 4, 10],
    radius: 999,
    fill: [solid('#14122B', 0.42)],
  });
  catPill.appendChild(makeText(`${post.category} · ${post.authorType}`, fonts.semiBold, 11, '#F8F8FC'));
  media.appendChild(catPill);

  media.appendChild(makeText(post.photoLabel, fonts.semiBold, 13, '#F8F8FC', { wrapWidth: 358 }));
  card.appendChild(media);
  media.layoutSizingHorizontal = 'FILL';

  // Action Bar (Likes, Comments, Share, Bookmark)
  const actions = autoLayout('HORIZONTAL', {
    name: 'Post Actions',
    padding: [12, 16, 8, 16],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
  });
  const leftActs = autoLayout('HORIZONTAL', { gap: 16, counterAlign: 'CENTER' });
  const likeInst = lib.likeDefault.createInstance();
  const lProps = likeInst.componentProperties;
  const lKey = Object.keys(lProps).find((k) => k.startsWith('Count'));
  if (lKey) likeInst.setProperties({ [lKey]: post.likes });
  leftActs.appendChild(likeInst);

  const commItem = autoLayout('HORIZONTAL', { gap: 5, counterAlign: 'CENTER' });
  commItem.appendChild(makeIcon('comment', '#14122B', 20));
  commItem.appendChild(makeText(post.comments, fonts.semiBold, 12, '#14122B', { colorVar: colors['text/primary'] }));
  leftActs.appendChild(commItem);

  leftActs.appendChild(makeIcon('share', '#14122B', 20));
  actions.appendChild(leftActs);
  const bookmarkBtn = autoLayout('HORIZONTAL', { name: 'Post Bookmark', padding: 4, radius: 999 });
  bookmarkBtn.appendChild(makeIcon('bookmark', '#14122B', 20));
  actions.appendChild(bookmarkBtn);
  card.appendChild(actions);
  actions.layoutSizingHorizontal = 'FILL';

  // Caption + Selective Shopping Tag / Affiliate Disclosure
  const body = autoLayout('VERTICAL', { name: 'Caption & Tags', gap: 8, padding: [0, 16, 16, 16] });
  body.appendChild(
    makeText(`${post.authorName}  ${post.caption}`, fonts.regular, 13, '#14122B', {
      colorVar: colors['text/primary'],
      lineHeight: 19,
      wrapWidth: 358,
    })
  );

  let productChip: FrameNode | undefined;
  if (post.isShopping && post.productTitle) {
    productChip = autoLayout('HORIZONTAL', {
      name: 'Product Tag Chip',
      padding: [10, 12, 10, 12],
      radius: 12,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
      fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    const pLeft = autoLayout('HORIZONTAL', { gap: 8, counterAlign: 'CENTER' });
    pLeft.appendChild(makeIcon('bag', '#3A2FD0', 16));
    pLeft.appendChild(
      makeText(`${post.productTitle} · ${post.productPrice} · ${post.partnerName}`, fonts.semiBold, 12, '#14122B', {
        colorVar: colors['text/primary'],
      })
    );
    productChip.appendChild(pLeft);
    productChip.appendChild(makeIcon('arrowUpRight', '#3A2FD0', 15));
    body.appendChild(productChip);
    productChip.layoutSizingHorizontal = 'FILL';

    const trustBadges = autoLayout('HORIZONTAL', { name: 'Affiliate & Demo Badges', gap: 6 });
    trustBadges.layoutWrap = 'WRAP';
    trustBadges.appendChild(lib.disclosureCompact.createInstance());
    trustBadges.appendChild(lib.verifiedBadge.createInstance());
    body.appendChild(trustBadges);
    trustBadges.layoutSizingHorizontal = 'FILL';
  }

  card.appendChild(body);
  body.layoutSizingHorizontal = 'FILL';

  return { frame: card, productChip, bookmarkBtn, mediaFrame: media };
}

async function buildScreensPage(
  page: PageNode,
  fonts: FontMap,
  colors: ColorVarMap,
  lib: ComponentLibrary
): Promise<{ linksSummary: Array<[string, string, string, string]> }> {
  clearGeneratedFrames(page);
  const screenW = 390;
  const screenH = 844;
  const gap = 48;

  const makeScreenFrame = (name: string, idx: number, fillHex = '#F8F8FC', colorVar = colors['bg/canvas']) => {
    const f = figma.createFrame();
    f.name = name;
    f.resize(screenW, screenH);
    f.x = 40 + idx * (screenW + gap);
    f.y = 80;
    f.clipsContent = true;
    f.fills = [boundPaint(fillHex, colorVar)];
    page.appendChild(f);
    return f;
  };

  const makeScrollArea = (parent: FrameNode, height: number) => {
    const sc = autoLayout('VERTICAL', { name: 'Scroll Content', gap: 0 });
    sc.resize(screenW, height);
    sc.primaryAxisSizingMode = 'FIXED';
    sc.counterAxisSizingMode = 'FIXED';
    sc.clipsContent = true;
    sc.overflowDirection = 'VERTICAL';
    sc.x = 0;
    sc.y = 0;
    parent.appendChild(sc);
    return sc;
  };

  const attachNav = (parent: FrameNode, variant: ComponentNode) => {
    const nav = variant.createInstance();
    nav.x = 0;
    nav.y = screenH - 88;
    parent.appendChild(nav);
    return nav;
  };

  // ===========================================================================
  // SCREEN 01 — ONBOARDING (390 × 844)
  // ===========================================================================
  const s01 = makeScreenFrame('01 — Onboarding', 0);
  const s01Col = autoLayout('VERTICAL', {
    name: 'Onboarding Content',
    gap: 24,
    padding: [0, 24, 32, 24],
    align: 'SPACE_BETWEEN',
  });
  s01Col.resize(screenW, screenH);
  s01Col.primaryAxisSizingMode = 'FIXED';
  s01Col.counterAxisSizingMode = 'FIXED';
  s01.appendChild(s01Col);

  const s01Top = autoLayout('VERTICAL', { gap: 24 });
  s01Top.appendChild(makeStatusBar(fonts, colors));

  const brandBlock = autoLayout('VERTICAL', { gap: 12, padding: [16, 0, 0, 0] });
  const logoInst = lib.logoFull.createInstance();
  logoInst.resize(138, 37);
  brandBlock.appendChild(logoInst);
  brandBlock.appendChild(makeText(BRAND.tagline, fonts.semiBold, 15, '#FF6B4A', { colorVar: colors['text/coral'] }));
  brandBlock.appendChild(
    makeText('Welcome to KURIVA', fonts.bold, 28, '#14122B', { colorVar: colors['text/primary'], lineHeight: 34 })
  );
  brandBlock.appendChild(
    makeText(BRAND.intro, fonts.regular, 15, '#52506E', {
      colorVar: colors['text/secondary'],
      lineHeight: 22,
      wrapWidth: 342,
    })
  );
  s01Top.appendChild(brandBlock);

  const interestsBlock = autoLayout('VERTICAL', { name: 'Interests Selection', gap: 12 });
  const intHdr = autoLayout('HORIZONTAL', { align: 'SPACE_BETWEEN', counterAlign: 'CENTER' });
  intHdr.appendChild(makeText('Select 3–5 interests', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  intHdr.appendChild(makeText('3 selected', fonts.semiBold, 12, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  interestsBlock.appendChild(intHdr);
  intHdr.layoutSizingHorizontal = 'FILL';

  const chipsWrap = autoLayout('HORIZONTAL', { name: 'Interest Chips', gap: 10 });
  chipsWrap.layoutWrap = 'WRAP';
  for (const cat of CATEGORIES_5) {
    const chip = (cat.selectedDefault ? lib.interestSelected : lib.interestUnselected).createInstance();
    const def = chip.componentProperties;
    const labelKey = Object.keys(def).find((k) => k.startsWith('Label'));
    if (labelKey) chip.setProperties({ [labelKey]: cat.name });
    chipsWrap.appendChild(chip);
  }
  interestsBlock.appendChild(chipsWrap);
  chipsWrap.layoutSizingHorizontal = 'FILL';
  s01Top.appendChild(interestsBlock);
  interestsBlock.layoutSizingHorizontal = 'FILL';
  s01Col.appendChild(s01Top);
  s01Top.layoutSizingHorizontal = 'FILL';

  const s01Footer = autoLayout('VERTICAL', { gap: 12, counterAlign: 'CENTER' });
  const continueBtn = lib.primaryBtn.createInstance();
  const cBtnKey = Object.keys(continueBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (cBtnKey) continueBtn.setProperties({ [cBtnKey]: 'Continue' });
  s01Footer.appendChild(continueBtn);
  continueBtn.layoutSizingHorizontal = 'FILL';
  s01Footer.appendChild(
    makeText('All 5 categories remain accessible anytime in Explore.', fonts.regular, 12, '#7E7B99', {
      colorVar: colors['text/tertiary'],
    })
  );
  s01Col.appendChild(s01Footer);
  s01Footer.layoutSizingHorizontal = 'FILL';

  // ===========================================================================
  // SCREEN 02 — HOME (Instagram-style single-column vertical social feed)
  // ===========================================================================
  const s02 = makeScreenFrame('02 — Home', 1);
  const s02Scroll = makeScrollArea(s02, screenH - 88);
  s02Scroll.appendChild(makeStatusBar(fonts, colors));

  const homeHeader = autoLayout('HORIZONTAL', {
    name: 'Home Top Bar',
    padding: [8, 16, 12, 16],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  homeHeader.strokeTopWeight = 0;
  homeHeader.strokeLeftWeight = 0;
  homeHeader.strokeRightWeight = 0;
  homeHeader.strokeBottomWeight = 1;
  const homeLogo = lib.logoFull.createInstance();
  homeLogo.resize(108, 29);
  homeHeader.appendChild(homeLogo);

  const notifWrap = autoLayout('HORIZONTAL', { name: 'Notifications', gap: 4, counterAlign: 'CENTER', padding: 6 });
  notifWrap.appendChild(makeIcon('bell', '#14122B', 22));
  const notifDot = figma.createEllipse();
  notifDot.resize(8, 8);
  notifDot.fills = [solid('#FF6B4A')];
  notifWrap.appendChild(notifDot);
  homeHeader.appendChild(notifWrap);
  s02Scroll.appendChild(homeHeader);
  homeHeader.layoutSizingHorizontal = 'FILL';

  let homeShoppingPostTarget: FrameNode | undefined;
  const homeProductChips: FrameNode[] = [];
  const homeBookmarks: FrameNode[] = [];
  for (const post of HOME_FEED_POSTS) {
    const built = buildSocialPostNode(post, fonts, colors, lib, { largePhotoHeight: 288 });
    s02Scroll.appendChild(built.frame);
    if (post.id === 'f-01') {
      homeShoppingPostTarget = built.frame;
    }
    if (built.productChip) homeProductChips.push(built.productChip);
    homeBookmarks.push(built.bookmarkBtn);
  }
  const s02Nav = attachNav(s02, lib.bottomNavHome);

  // ===========================================================================
  // SCREEN 03 — POST DETAIL (390 × 844)
  // ===========================================================================
  const s03 = makeScreenFrame('03 — Post Detail', 2);
  const s03Scroll = makeScrollArea(s03, screenH - 88);
  s03Scroll.appendChild(makeStatusBar(fonts, colors));

  const pdTopBar = autoLayout('HORIZONTAL', {
    name: 'Post Detail Header',
    padding: [8, 16, 12, 16],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  pdTopBar.strokeTopWeight = 0;
  pdTopBar.strokeLeftWeight = 0;
  pdTopBar.strokeRightWeight = 0;
  pdTopBar.strokeBottomWeight = 1;
  const pdBack = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  pdBack.appendChild(makeIcon('arrowLeft', '#14122B', 20));
  pdBack.appendChild(makeText('Post', fonts.bold, 17, '#14122B', { colorVar: colors['text/primary'] }));
  pdTopBar.appendChild(pdBack);
  pdTopBar.appendChild(makeIcon('more', '#52506E', 20));
  s03Scroll.appendChild(pdTopBar);
  pdTopBar.layoutSizingHorizontal = 'FILL';

  const detailPost = HOME_FEED_POSTS[1]; // Fashion shopping post with product tag + disclosure
  const pdMedia = autoLayout('VERTICAL', {
    name: 'Large Post Image',
    padding: 16,
    align: 'MAX',
    fill: [gradPaint(detailPost.gradFrom, detailPost.gradTo)],
  });
  pdMedia.resize(390, 320);
  pdMedia.primaryAxisSizingMode = 'FIXED';
  pdMedia.counterAxisSizingMode = 'FIXED';
  pdMedia.appendChild(makeText(detailPost.photoLabel, fonts.semiBold, 13, '#F8F8FC', { wrapWidth: 358 }));
  s03Scroll.appendChild(pdMedia);
  pdMedia.layoutSizingHorizontal = 'FILL';

  const pdBody = autoLayout('VERTICAL', {
    name: 'Post Detail Body',
    gap: 14,
    padding: 16,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
  });

  // Creator Info Row
  const pdCreator = autoLayout('HORIZONTAL', { align: 'SPACE_BETWEEN', counterAlign: 'CENTER' });
  const pdWho = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  const pdAv = autoLayout('HORIZONTAL', { align: 'CENTER', counterAlign: 'CENTER', radius: 999, fill: [solid('#3A2FD0')] });
  pdAv.resize(40, 40);
  pdAv.primaryAxisSizingMode = 'FIXED';
  pdAv.counterAxisSizingMode = 'FIXED';
  pdAv.appendChild(makeText(detailPost.authorInitials, fonts.bold, 13, '#FFFFFF'));
  pdWho.appendChild(pdAv);
  const pdWhoText = autoLayout('VERTICAL', { gap: 2 });
  pdWhoText.appendChild(makeText(detailPost.authorName, fonts.bold, 15, '#14122B', { colorVar: colors['text/primary'] }));
  pdWhoText.appendChild(
    makeText(`${detailPost.authorHandle} · ${detailPost.category} · ${detailPost.time}`, fonts.medium, 12, '#7E7B99', {
      colorVar: colors['text/tertiary'],
    })
  );
  pdWho.appendChild(pdWhoText);
  pdCreator.appendChild(pdWho);
  const followMini = lib.secondaryBtn.createInstance();
  followMini.resize(92, 34);
  pdCreator.appendChild(followMini);
  pdBody.appendChild(pdCreator);
  pdCreator.layoutSizingHorizontal = 'FILL';

  // Caption
  pdBody.appendChild(
    makeText(detailPost.caption, fonts.regular, 14, '#14122B', {
      colorVar: colors['text/primary'],
      lineHeight: 20,
      wrapWidth: 358,
    })
  );

  // Likes, Comments, Save & Share row
  const pdActions = autoLayout('HORIZONTAL', { align: 'SPACE_BETWEEN', counterAlign: 'CENTER', padding: [4, 0, 4, 0] });
  const pdLeft = autoLayout('HORIZONTAL', { gap: 18, counterAlign: 'CENTER' });
  const pdLikeInst = lib.likeDefault.createInstance();
  const pdLikeKey = Object.keys(pdLikeInst.componentProperties).find((k) => k.startsWith('Count'));
  if (pdLikeKey) pdLikeInst.setProperties({ [pdLikeKey]: '1,840 likes' });
  pdLeft.appendChild(pdLikeInst);
  const pdComm = autoLayout('HORIZONTAL', { gap: 6, counterAlign: 'CENTER' });
  pdComm.appendChild(makeIcon('comment', '#14122B', 20));
  pdComm.appendChild(makeText('64 comments', fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
  pdLeft.appendChild(pdComm);
  pdActions.appendChild(pdLeft);

  const pdRight = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  pdRight.appendChild(makeIcon('share', '#14122B', 20));
  const pdBookmarkBtn = autoLayout('HORIZONTAL', {
    name: 'Post Detail Save',
    gap: 4,
    padding: [4, 8, 4, 8],
    radius: 999,
    counterAlign: 'CENTER',
    fill: [boundPaint('#ECEAFF', colors['bg/indigoSoft'])],
  });
  pdBookmarkBtn.appendChild(makeIcon('bookmarkFilled', '#3A2FD0', 16));
  pdBookmarkBtn.appendChild(makeText('Save', fonts.semiBold, 11, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  pdRight.appendChild(pdBookmarkBtn);
  pdActions.appendChild(pdRight);
  pdBody.appendChild(pdActions);
  pdActions.layoutSizingHorizontal = 'FILL';

  // Product Tag Chip
  const pdTagChip = autoLayout('HORIZONTAL', {
    name: 'Product Tag Chip',
    padding: 12,
    radius: 12,
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    stroke: [boundPaint('#CECCE0', colors['border/strong'])],
  });
  const tagL = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  tagL.appendChild(makeIcon('bag', '#3A2FD0', 18));
  const tagCol = autoLayout('VERTICAL', { gap: 2 });
  tagCol.appendChild(makeText('Washed Linen Trench Coat · ₹4,850', fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
  tagCol.appendChild(makeText('Atelier Veda · Demo partner badge', fonts.medium, 11, '#137A55', { colorVar: colors['text/success'] }));
  tagL.appendChild(tagCol);
  pdTagChip.appendChild(tagL);
  pdTagChip.appendChild(makeIcon('arrowUpRight', '#3A2FD0', 18));
  pdBody.appendChild(pdTagChip);
  pdTagChip.layoutSizingHorizontal = 'FILL';

  // Full Affiliate Disclosure + Demo Partner Verification Badge
  const pdTrustRow = autoLayout('VERTICAL', { name: 'Trust Badges', gap: 6 });
  pdTrustRow.appendChild(lib.disclosureFull.createInstance());
  pdTrustRow.appendChild(lib.verifiedBadge.createInstance());
  pdBody.appendChild(pdTrustRow);

  // Comment Preview
  const cmtBox = autoLayout('VERTICAL', {
    name: 'Comments Preview',
    gap: 6,
    padding: 12,
    radius: 12,
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
  });
  cmtBox.appendChild(makeText('Comments (64)', fonts.semiBold, 12, '#52506E', { colorVar: colors['text/secondary'] }));
  cmtBox.appendChild(
    makeText('Maya Kapoor: The drape on this linen weave looks effortless for warm evenings!', fonts.regular, 12, '#14122B', {
      colorVar: colors['text/primary'],
      wrapWidth: 334,
    })
  );
  pdBody.appendChild(cmtBox);
  cmtBox.layoutSizingHorizontal = 'FILL';

  s03Scroll.appendChild(pdBody);
  pdBody.layoutSizingHorizontal = 'FILL';
  const s03Nav = attachNav(s03, lib.bottomNavDefault);

  // ===========================================================================
  // SCREEN 04 — EXPLORE (390 × 844)
  // ===========================================================================
  const s04 = makeScreenFrame('04 — Explore', 3);
  const s04Scroll = makeScrollArea(s04, screenH - 88);
  s04Scroll.appendChild(makeStatusBar(fonts, colors));

  const expPad = autoLayout('VERTICAL', { name: 'Explore Container', gap: 16, padding: [12, 24, 24, 24] });
  expPad.appendChild(makeText('Explore', fonts.bold, 24, '#14122B', { colorVar: colors['text/primary'] }));
  const expSearch = lib.searchBar.createInstance();
  expPad.appendChild(expSearch);
  expSearch.layoutSizingHorizontal = 'FILL';

  // Trending Searches
  const trendSec = autoLayout('VERTICAL', { name: 'Trending Searches', gap: 8 });
  trendSec.appendChild(makeText('Trending searches', fonts.semiBold, 13, '#52506E', { colorVar: colors['text/secondary'] }));
  const trendRow = autoLayout('HORIZONTAL', { gap: 8 });
  trendRow.layoutWrap = 'WRAP';
  for (const term of ['Linen coats', 'Munnar trails', 'Pour-over', 'Calm desks', 'Fold ANC']) {
    const pill = autoLayout('HORIZONTAL', {
      padding: [6, 12, 6, 12],
      radius: 999,
      fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    pill.appendChild(makeText(term, fonts.medium, 12, '#14122B', { colorVar: colors['text/primary'] }));
    trendRow.appendChild(pill);
  }
  trendSec.appendChild(trendRow);
  trendRow.layoutSizingHorizontal = 'FILL';
  expPad.appendChild(trendSec);
  trendSec.layoutSizingHorizontal = 'FILL';

  // 3-Column Image Category Grid (all 5 categories equally represented)
  const catGridSec = autoLayout('VERTICAL', { name: 'Categories 3-Column Grid', gap: 10 });
  catGridSec.appendChild(makeText('Categories', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  const catGrid = autoLayout('HORIZONTAL', { name: '3-Col Grid', gap: 9 });
  catGrid.layoutWrap = 'WRAP';

  const allCatCards: InstanceNode[] = [];
  for (const cat of CATEGORIES_5) {
    const card = lib.categoryCard.createInstance();
    card.fills = [gradPaint(cat.gradFrom, cat.gradTo)];
    const props = card.componentProperties;
    const tKey = Object.keys(props).find((k) => k.startsWith('Title'));
    const cKey = Object.keys(props).find((k) => k.startsWith('Count'));
    if (tKey && cKey) card.setProperties({ [tKey]: cat.name, [cKey]: cat.count });
    catGrid.appendChild(card);
    allCatCards.push(card);
  }
  // Balanced 6th tile linking to All Categories / Verified Partners
  const allTile = autoLayout('VERTICAL', {
    name: 'All Categories Tile',
    padding: 10,
    align: 'SPACE_BETWEEN',
    radius: 16,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#CECCE0', colors['border/strong'])],
  });
  allTile.resize(108, 128);
  allTile.primaryAxisSizingMode = 'FIXED';
  allTile.counterAxisSizingMode = 'FIXED';
  allTile.appendChild(makeIcon('sparkle', '#3A2FD0', 18));
  allTile.appendChild(makeText('All 5 Categories', fonts.bold, 13, '#14122B', { colorVar: colors['text/primary'], wrapWidth: 88 }));
  catGrid.appendChild(allTile);

  catGridSec.appendChild(catGrid);
  catGrid.layoutSizingHorizontal = 'FILL';
  expPad.appendChild(catGridSec);
  catGridSec.layoutSizingHorizontal = 'FILL';

  // Trending Discoveries Below the Grid
  const discSec = autoLayout('VERTICAL', { name: 'Trending Discoveries', gap: 10 });
  discSec.appendChild(makeText('Trending discoveries', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  const discoveries: Array<[string, string, string, string, string]> = [
    ['Travel', 'Dawn viewpoints in Munnar', 'Kabir Sen · Editorial', '#14122B', '#3A2FD0'],
    ['Food', 'Chikmagalur pour-over notes', 'Roast & Hearth · Verified', '#FF6B4A', '#FF9E87'],
    ['Technology', 'Compact fold-flat ANC test', 'Arjun Mehta · Affiliate link', '#1C1842', '#4B3FE0'],
    ['Lifestyle', 'Quiet Sunday reading corners', 'Maya Kapoor · Editorial', '#4B3FE0', '#A19BFF'],
  ];
  for (const [cat, title, sub, fHex, tHex] of discoveries) {
    const row = autoLayout('HORIZONTAL', {
      gap: 12,
      padding: 10,
      radius: 14,
      counterAlign: 'CENTER',
      fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    const thumb = figma.createRectangle();
    thumb.resize(56, 56);
    thumb.cornerRadius = 10;
    thumb.fills = [gradPaint(fHex, tHex)];
    row.appendChild(thumb);
    const col = autoLayout('VERTICAL', { gap: 3 });
    col.appendChild(makeText(cat, fonts.semiBold, 10, '#3A2FD0', { colorVar: colors['text/indigo'] }));
    col.appendChild(makeText(title, fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
    col.appendChild(makeText(sub, fonts.regular, 11, '#52506E', { colorVar: colors['text/secondary'] }));
    row.appendChild(col);
    discSec.appendChild(row);
    row.layoutSizingHorizontal = 'FILL';
  }
  expPad.appendChild(discSec);
  discSec.layoutSizingHorizontal = 'FILL';

  s04Scroll.appendChild(expPad);
  expPad.layoutSizingHorizontal = 'FILL';
  const s04Nav = attachNav(s04, lib.bottomNavExplore);

  // ===========================================================================
  // SCREEN 05 — CATEGORY FEED (Fashion — Reusable 5-Category Template)
  // ===========================================================================
  const s05 = makeScreenFrame('05 — Category Feed (Fashion)', 4);
  const s05Scroll = makeScrollArea(s05, screenH - 88);
  s05Scroll.appendChild(makeStatusBar(fonts, colors));

  const cfTop = autoLayout('VERTICAL', {
    name: 'Category Header',
    gap: 10,
    padding: [8, 24, 14, 24],
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  cfTop.strokeTopWeight = 0;
  cfTop.strokeLeftWeight = 0;
  cfTop.strokeRightWeight = 0;
  cfTop.strokeBottomWeight = 1;

  const cfTitleRow = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  cfTitleRow.appendChild(makeIcon('arrowLeft', '#14122B', 20));
  cfTitleRow.appendChild(makeText('Fashion', fonts.bold, 22, '#14122B', { colorVar: colors['text/primary'] }));
  const reuseNote = autoLayout('HORIZONTAL', {
    padding: [3, 8, 3, 8],
    radius: 999,
    fill: [boundPaint('#ECEAFF', colors['bg/indigoSoft'])],
  });
  reuseNote.appendChild(makeText('142 finds · Category template', fonts.semiBold, 10, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  cfTitleRow.appendChild(reuseNote);
  cfTop.appendChild(cfTitleRow);

  const filterRow = autoLayout('HORIZONTAL', { gap: 8 });
  for (const [idx, chipLabel] of ['All', 'Creators', 'Businesses', 'Shopping', 'Inspiration'].entries()) {
    const active = idx === 0;
    const ch = autoLayout('HORIZONTAL', {
      padding: [6, 12, 6, 12],
      radius: 999,
      fill: [boundPaint(active ? '#3A2FD0' : '#F8F8FC', active ? colors['primary/default'] : colors['bg/canvas'])],
      stroke: active ? undefined : [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    ch.appendChild(
      makeText(chipLabel, fonts.semiBold, 11, active ? '#FFFFFF' : '#52506E', {
        colorVar: active ? colors['text/onPrimary'] : colors['text/secondary'],
      })
    );
    filterRow.appendChild(ch);
  }
  cfTop.appendChild(filterRow);
  s05Scroll.appendChild(cfTop);
  cfTop.layoutSizingHorizontal = 'FILL';

  // Ordinary non-shopping creator post first (from canonical 40-post library)
  const fashionOrdinary = toFeedPost(SAMPLE_POSTS.find((p) => p.id === 'f-02')!);
  const s05OrdinaryPost = buildSocialPostNode(fashionOrdinary, fonts, colors, lib, { largePhotoHeight: 200 });
  s05Scroll.appendChild(s05OrdinaryPost.frame);

  // Reusable 2-Column Product Cards (Verified Fashion Businesses)
  const prodWrap = autoLayout('VERTICAL', { name: 'Verified Business Product Cards', gap: 10, padding: [16, 24, 16, 24] });
  prodWrap.appendChild(makeText('Featured Fashion Finds', fonts.bold, 15, '#14122B', { colorVar: colors['text/primary'] }));
  const prodRow = autoLayout('HORIZONTAL', { gap: 12 });
  let firstFashionProductCard: InstanceNode | undefined;
  for (const [idx, fp] of FASHION_PRODUCTS.entries()) {
    const pc = lib.productCard.createInstance();
    const props = pc.componentProperties;
    const tKey = Object.keys(props).find((k) => k.startsWith('Title'));
    const pKey = Object.keys(props).find((k) => k.startsWith('Partner'));
    const prKey = Object.keys(props).find((k) => k.startsWith('Price'));
    const patch: Record<string, string> = {};
    if (tKey) patch[tKey] = fp.title;
    if (pKey) patch[pKey] = fp.partner;
    if (prKey) patch[prKey] = fp.price;
    pc.setProperties(patch);
    prodRow.appendChild(pc);
    if (idx === 0) firstFashionProductCard = pc;
  }
  prodWrap.appendChild(prodRow);
  s05Scroll.appendChild(prodWrap);
  prodWrap.layoutSizingHorizontal = 'FILL';

  // Shopping-related Creator Post (same category)
  const s05ShoppingPost = buildSocialPostNode(HOME_FEED_POSTS[1], fonts, colors, lib, { largePhotoHeight: 200 });
  s05Scroll.appendChild(s05ShoppingPost.frame);
  const s05Nav = attachNav(s05, lib.bottomNavExplore);

  // ===========================================================================
  // SCREEN 06 — PRODUCT CARD / DETAILS (390 × 844)
  // ===========================================================================
  const s06 = makeScreenFrame('06 — Product Card / Details', 5);
  const s06Scroll = makeScrollArea(s06, screenH - 88);
  s06Scroll.appendChild(makeStatusBar(fonts, colors));

  const s06Top = autoLayout('HORIZONTAL', {
    name: 'Product Header',
    padding: [8, 16, 12, 16],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  s06Top.strokeTopWeight = 0;
  s06Top.strokeLeftWeight = 0;
  s06Top.strokeRightWeight = 0;
  s06Top.strokeBottomWeight = 1;
  const s06Back = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  s06Back.appendChild(makeIcon('arrowLeft', '#14122B', 20));
  s06Back.appendChild(makeText('Product Details', fonts.bold, 17, '#14122B', { colorVar: colors['text/primary'] }));
  s06Top.appendChild(s06Back);

  const s06TopActions = autoLayout('HORIZONTAL', { gap: 12, counterAlign: 'CENTER' });
  const s06ReportIconBtn = lib.reportIconBtn.createInstance();
  s06ReportIconBtn.name = 'Report Listing Icon';
  s06TopActions.appendChild(s06ReportIconBtn);

  const s06TopSaveBtn = autoLayout('HORIZONTAL', {
    name: 'Save Product Icon',
    padding: 6,
    radius: 999,
    fill: [boundPaint('#ECEAFF', colors['bg/indigoSoft'])],
  });
  s06TopSaveBtn.appendChild(makeIcon('bookmark', '#3A2FD0', 16));
  s06TopActions.appendChild(s06TopSaveBtn);
  s06Top.appendChild(s06TopActions);
  s06Scroll.appendChild(s06Top);
  s06Top.layoutSizingHorizontal = 'FILL';

  // Product Image
  const prod = FEATURED_PRODUCT_DETAIL;
  const s06Media = autoLayout('VERTICAL', {
    name: 'Product Image',
    padding: 16,
    align: 'SPACE_BETWEEN',
    fill: [gradPaint(prod.gradFrom, prod.gradTo)],
  });
  s06Media.resize(390, 240);
  s06Media.primaryAxisSizingMode = 'FIXED';
  s06Media.counterAxisSizingMode = 'FIXED';
  const s06CatPill = autoLayout('HORIZONTAL', {
    padding: [4, 10, 4, 10],
    radius: 999,
    fill: [solid('#14122B', 0.45)],
  });
  s06CatPill.appendChild(makeText(`${prod.category} · External Partner Listing`, fonts.semiBold, 11, '#F8F8FC'));
  s06Media.appendChild(s06CatPill);
  s06Media.appendChild(makeText('Product Image · Washed Linen Trench Coat', fonts.semiBold, 13, '#F8F8FC', { wrapWidth: 358 }));
  s06Scroll.appendChild(s06Media);
  s06Media.layoutSizingHorizontal = 'FILL';

  const s06Body = autoLayout('VERTICAL', {
    name: 'Product Details Body',
    gap: 12,
    padding: [16, 20, 24, 20],
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
  });

  // Name & Price
  s06Body.appendChild(makeText(prod.title, fonts.bold, 22, '#14122B', { colorVar: colors['text/primary'], lineHeight: 28, wrapWidth: 350 }));
  const priceRow = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  priceRow.appendChild(makeText(prod.price, fonts.bold, 20, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  priceRow.appendChild(makeText('Sample INR price · Purchased on partner site', fonts.medium, 11, '#7E7B99', { colorVar: colors['text/tertiary'] }));
  s06Body.appendChild(priceRow);

  // Fictional Partner Card with Demo Verification Tick (explicitly prototype-only)
  const partnerBox = autoLayout('HORIZONTAL', {
    name: 'Partner Card',
    padding: 12,
    radius: 12,
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  const pLeft = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  const pMonogram = autoLayout('HORIZONTAL', {
    align: 'CENTER',
    counterAlign: 'CENTER',
    radius: 10,
    fill: [solid('#14122B')],
  });
  pMonogram.resize(36, 36);
  pMonogram.primaryAxisSizingMode = 'FIXED';
  pMonogram.counterAxisSizingMode = 'FIXED';
  pMonogram.appendChild(makeText(prod.partnerMonogram, fonts.bold, 13, '#F8F8FC'));
  pLeft.appendChild(pMonogram);
  const pMeta = autoLayout('VERTICAL', { gap: 2 });
  const pNameLine = autoLayout('HORIZONTAL', { gap: 6, counterAlign: 'CENTER' });
  pNameLine.appendChild(makeText(prod.partnerName, fonts.bold, 14, '#14122B', { colorVar: colors['text/primary'] }));
  pNameLine.appendChild(makeIcon('shieldCheck', '#137A55', 14));
  pMeta.appendChild(pNameLine);
  pMeta.appendChild(makeText(`${prod.demoVerificationLabel} · ${prod.partnerDomain}`, fonts.medium, 11, '#137A55', { colorVar: colors['text/success'] }));
  pLeft.appendChild(pMeta);
  partnerBox.appendChild(pLeft);
  s06Body.appendChild(partnerBox);
  partnerBox.layoutSizingHorizontal = 'FILL';

  // Description
  s06Body.appendChild(
    makeText(prod.description, fonts.regular, 13, '#52506E', {
      colorVar: colors['text/secondary'],
      lineHeight: 19,
      wrapWidth: 350,
    })
  );

  // Affiliate Link Disclosure BEFORE External Action (Trust Requirement)
  const s06DiscBox = autoLayout('HORIZONTAL', {
    name: 'Affiliate Disclosure Notice',
    gap: 8,
    padding: 12,
    radius: 12,
    counterAlign: 'MIN',
    fill: [boundPaint('#FFF0EC', colors['bg/coralSoft'])],
    stroke: [solid('#FFC7B7')],
  });
  s06DiscBox.appendChild(makeIcon('info', '#D84727', 16));
  s06DiscBox.appendChild(
    makeText(prod.affiliateDisclosure, fonts.semiBold, 11, '#D84727', {
      colorVar: colors['text/coral'],
      lineHeight: 16,
      wrapWidth: 300,
    })
  );
  s06Body.appendChild(s06DiscBox);
  s06DiscBox.layoutSizingHorizontal = 'FILL';

  // Primary External Action ("View at Atelier Veda")
  const viewAtPartnerBtn = lib.primaryBtn.createInstance();
  const vKey = Object.keys(viewAtPartnerBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (vKey) viewAtPartnerBtn.setProperties({ [vKey]: `View at ${prod.partnerName}` });
  s06Body.appendChild(viewAtPartnerBtn);
  viewAtPartnerBtn.layoutSizingHorizontal = 'FILL';

  // Save Product + Accessible Report Actions
  const s06SecRow = autoLayout('HORIZONTAL', { name: 'Secondary Actions', gap: 10 });
  const saveProductBtn = lib.secondaryBtn.createInstance();
  const spKey = Object.keys(saveProductBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (spKey) saveProductBtn.setProperties({ [spKey]: 'Save product' });
  s06SecRow.appendChild(saveProductBtn);
  saveProductBtn.layoutSizingHorizontal = 'FILL';

  const reportTextBtn = autoLayout('HORIZONTAL', {
    name: 'Report Listing Button',
    gap: 6,
    padding: [10, 14, 10, 14],
    radius: 12,
    align: 'CENTER',
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  reportTextBtn.resize(132, 44);
  reportTextBtn.primaryAxisSizingMode = 'FIXED';
  reportTextBtn.counterAxisSizingMode = 'FIXED';
  reportTextBtn.appendChild(makeIcon('flag', '#D84727', 15));
  reportTextBtn.appendChild(makeText('Report listing', fonts.semiBold, 12, '#D84727', { colorVar: colors['text/coral'] }));
  s06SecRow.appendChild(reportTextBtn);
  s06Body.appendChild(s06SecRow);
  s06SecRow.layoutSizingHorizontal = 'FILL';

  s06Scroll.appendChild(s06Body);
  s06Body.layoutSizingHorizontal = 'FILL';
  const s06Nav = attachNav(s06, lib.bottomNavDefault);

  // ===========================================================================
  // SCREEN 07 — LEAVING KURIVA (390 × 844)
  // ===========================================================================
  const s07 = makeScreenFrame('07 — Leaving KURIVA', 6, '#14122B', colors['brand/navy']);
  const s07Bg = autoLayout('VERTICAL', {
    name: 'Dimmed Backdrop',
    padding: 24,
    align: 'CENTER',
    counterAlign: 'CENTER',
    fill: [solid('#14122B', 0.92)],
  });
  s07Bg.resize(screenW, screenH);
  s07Bg.primaryAxisSizingMode = 'FIXED';
  s07Bg.counterAxisSizingMode = 'FIXED';
  s07.appendChild(s07Bg);

  const s07Modal = autoLayout('VERTICAL', {
    name: 'Leaving Confirmation Modal',
    gap: 16,
    padding: 24,
    radius: 24,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  s07Modal.resize(342, 100);
  s07Modal.counterAxisSizingMode = 'FIXED';

  const s07TopRow = autoLayout('HORIZONTAL', { align: 'SPACE_BETWEEN', counterAlign: 'CENTER' });
  const s07Badge = autoLayout('HORIZONTAL', {
    gap: 6,
    padding: [6, 12, 6, 12],
    radius: 999,
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFF0EC', colors['bg/coralSoft'])],
  });
  s07Badge.appendChild(makeIcon('arrowUpRight', '#D84727', 14));
  s07Badge.appendChild(makeText('Leaving KURIVA', fonts.semiBold, 12, '#D84727', { colorVar: colors['text/coral'] }));
  s07TopRow.appendChild(s07Badge);
  const s07ReportIconBtn = lib.reportIconBtn.createInstance();
  s07ReportIconBtn.name = 'Report Listing Icon';
  s07TopRow.appendChild(s07ReportIconBtn);
  s07Modal.appendChild(s07TopRow);
  s07TopRow.layoutSizingHorizontal = 'FILL';

  s07Modal.appendChild(
    makeText(`You're going to ${prod.partnerName}'s website.`, fonts.bold, 20, '#14122B', {
      colorVar: colors['text/primary'],
      lineHeight: 26,
      wrapWidth: 294,
    })
  );
  s07Modal.appendChild(
    makeText(
      "Your purchase will be completed on the partner's website. KURIVA may earn a commission from qualifying purchases.",
      fonts.regular,
      14,
      '#52506E',
      { colorVar: colors['text/secondary'], lineHeight: 20, wrapWidth: 294 }
    )
  );

  // Explicit Destination Card
  const destCard = autoLayout('VERTICAL', {
    name: 'External Destination',
    gap: 4,
    padding: 12,
    radius: 12,
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  destCard.appendChild(makeText('Destination partner website', fonts.semiBold, 11, '#7E7B99', { colorVar: colors['text/tertiary'] }));
  destCard.appendChild(makeText(prod.destinationUrl, fonts.semiBold, 12, '#3A2FD0', { colorVar: colors['text/indigo'], wrapWidth: 270 }));
  destCard.appendChild(makeText(`${prod.partnerName} · ${prod.demoVerificationLabel}`, fonts.medium, 11, '#137A55', { colorVar: colors['text/success'] }));
  s07Modal.appendChild(destCard);
  destCard.layoutSizingHorizontal = 'FILL';

  const s07ContinueBtn = lib.primaryBtn.createInstance();
  const c7Key = Object.keys(s07ContinueBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (c7Key) s07ContinueBtn.setProperties({ [c7Key]: 'Continue' });
  s07Modal.appendChild(s07ContinueBtn);
  s07ContinueBtn.layoutSizingHorizontal = 'FILL';

  const s07CancelBtn = lib.secondaryBtn.createInstance();
  const x7Key = Object.keys(s07CancelBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (x7Key) s07CancelBtn.setProperties({ [x7Key]: 'Cancel' });
  s07Modal.appendChild(s07CancelBtn);
  s07CancelBtn.layoutSizingHorizontal = 'FILL';

  s07Bg.appendChild(s07Modal);

  // ===========================================================================
  // SCREEN 08 — MOCK PARTNER PAGE (390 × 844)
  // ===========================================================================
  const s08 = makeScreenFrame('08 — Mock Partner Page', 7, '#FFFFFF', colors['bg/surface']);
  const s08Col = autoLayout('VERTICAL', { name: 'Mock Partner Site', gap: 0 });
  s08Col.resize(screenW, screenH);
  s08Col.primaryAxisSizingMode = 'FIXED';
  s08Col.counterAxisSizingMode = 'FIXED';
  s08.appendChild(s08Col);

  s08Col.appendChild(makeStatusBar(fonts, colors));

  // Unmistakable MOCK PARTNER SITE Banner
  const mockBanner = autoLayout('HORIZONTAL', {
    name: 'MOCK PARTNER SITE Banner',
    padding: [10, 16, 10, 16],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [solid('#14122B')],
  });
  const mbLeft = autoLayout('VERTICAL', { gap: 2 });
  mbLeft.appendChild(makeText('MOCK PARTNER SITE', fonts.bold, 11, '#FF6B4A'));
  mbLeft.appendChild(makeText('Fictional external store · Demo only (no real checkout)', fonts.regular, 10, '#F8F8FC'));
  mockBanner.appendChild(mbLeft);

  const mbRight = autoLayout('HORIZONTAL', { gap: 8, counterAlign: 'CENTER' });
  const s08ReportIconBtn = lib.reportIconBtn.createInstance();
  s08ReportIconBtn.name = 'Report Listing Icon';
  mbRight.appendChild(s08ReportIconBtn);

  const backToKurivaPill = autoLayout('HORIZONTAL', {
    name: 'Back to KURIVA',
    padding: [6, 10, 6, 10],
    radius: 999,
    fill: [solid('#3A2FD0')],
  });
  backToKurivaPill.appendChild(makeText('← KURIVA', fonts.semiBold, 11, '#FFFFFF'));
  mbRight.appendChild(backToKurivaPill);
  mockBanner.appendChild(mbRight);
  s08Col.appendChild(mockBanner);
  mockBanner.layoutSizingHorizontal = 'FILL';

  // Fictional Retailer Header & Logo
  const retailerHdr = autoLayout('HORIZONTAL', {
    name: 'Fictional Retailer Header',
    padding: [12, 20, 12, 20],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [solid('#F8F8FC')],
    stroke: [solid('#E4E3F0')],
  });
  retailerHdr.strokeTopWeight = 0;
  retailerHdr.strokeLeftWeight = 0;
  retailerHdr.strokeRightWeight = 0;
  retailerHdr.strokeBottomWeight = 1;
  const rLogoRow = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  const rLogoMark = autoLayout('HORIZONTAL', {
    align: 'CENTER',
    counterAlign: 'CENTER',
    radius: 8,
    fill: [solid('#14122B')],
  });
  rLogoMark.resize(32, 32);
  rLogoMark.primaryAxisSizingMode = 'FIXED';
  rLogoMark.counterAxisSizingMode = 'FIXED';
  rLogoMark.appendChild(makeText('AV', fonts.bold, 12, '#FF6B4A'));
  rLogoRow.appendChild(rLogoMark);
  const rText = autoLayout('VERTICAL', { gap: 1 });
  rText.appendChild(makeText('ATELIER VEDA', fonts.bold, 14, '#14122B'));
  rText.appendChild(makeText('atelierveda.example (Fictional Storefront)', fonts.regular, 10, '#7E7B99'));
  rLogoRow.appendChild(rText);
  retailerHdr.appendChild(rLogoRow);
  retailerHdr.appendChild(makeIcon('bag', '#14122B', 18));
  s08Col.appendChild(retailerHdr);
  retailerHdr.layoutSizingHorizontal = 'FILL';

  // Mock Partner Product Content
  const mockBody = autoLayout('VERTICAL', { gap: 14, padding: 20 });
  const mockPhoto = autoLayout('VERTICAL', {
    name: 'Mock Partner Product Photo',
    padding: 16,
    align: 'SPACE_BETWEEN',
    radius: 16,
    fill: [gradPaint(prod.gradFrom, prod.gradTo)],
  });
  mockPhoto.resize(350, 224);
  mockPhoto.primaryAxisSizingMode = 'FIXED';
  mockPhoto.counterAxisSizingMode = 'FIXED';
  const mockBadge = autoLayout('HORIZONTAL', { padding: [4, 10, 4, 10], radius: 999, fill: [solid('#14122B', 0.5)] });
  mockBadge.appendChild(makeText('Demo Product Photo · Fictional Retailer', fonts.semiBold, 10, '#FFFFFF'));
  mockPhoto.appendChild(mockBadge);
  mockPhoto.appendChild(makeText('Washed Linen Trench Coat — Atelier Veda', fonts.semiBold, 13, '#FFFFFF', { wrapWidth: 318 }));
  mockBody.appendChild(mockPhoto);
  mockPhoto.layoutSizingHorizontal = 'FILL';

  mockBody.appendChild(makeText(prod.title, fonts.bold, 20, '#14122B', { wrapWidth: 350 }));
  mockBody.appendChild(makeText(`${prod.price} · Sample Demo Price`, fonts.bold, 17, '#3A2FD0'));
  mockBody.appendChild(
    makeText(
      'Fictional product listing on Atelier Veda. Tailored washed linen outer layer with corozo buttons and relaxed drop shoulders. No real shopping or payment flow exists in Prototype 1.',
      fonts.regular,
      13,
      '#52506E',
      { lineHeight: 19, wrapWidth: 350 }
    )
  );

  // Non-functional Demo Shopping Button
  const demoShopBtn = autoLayout('HORIZONTAL', {
    name: 'Demo Shopping Button',
    padding: 14,
    radius: 14,
    align: 'CENTER',
    counterAlign: 'CENTER',
    gap: 8,
    fill: [solid('#14122B')],
  });
  demoShopBtn.resize(350, 52);
  demoShopBtn.primaryAxisSizingMode = 'FIXED';
  demoShopBtn.counterAxisSizingMode = 'FIXED';
  demoShopBtn.appendChild(makeIcon('bag', '#FFFFFF', 18));
  demoShopBtn.appendChild(makeText('Demo Shopping Button (No Checkout)', fonts.semiBold, 14, '#FFFFFF'));
  mockBody.appendChild(demoShopBtn);
  demoShopBtn.layoutSizingHorizontal = 'FILL';

  mockBody.appendChild(
    makeText('Prototype simulation only — external website handoff confirmed. No cart, checkout, or payment is implemented.', fonts.medium, 11, '#7E7B99', {
      align: 'CENTER',
      wrapWidth: 350,
    })
  );

  s08Col.appendChild(mockBody);
  mockBody.layoutSizingHorizontal = 'FILL';

  // ===========================================================================
  // SCREEN 09 — SAVE SHEET (390 × 844 Bottom Sheet Overlay)
  // ===========================================================================
  const s09 = makeScreenFrame('09 — Save Sheet', 8, '#14122B', colors['brand/navy']);
  const s09Wrap = autoLayout('VERTICAL', {
    name: 'Save Sheet Backdrop',
    align: 'MAX',
    fill: [solid('#14122B', 0.72)],
  });
  s09Wrap.resize(screenW, screenH);
  s09Wrap.primaryAxisSizingMode = 'FIXED';
  s09Wrap.counterAxisSizingMode = 'FIXED';
  s09.appendChild(s09Wrap);

  const s09TopContext = autoLayout('VERTICAL', { padding: [48, 24, 16, 24], gap: 4 });
  s09TopContext.appendChild(makeText('Dimmed Product Details behind sheet', fonts.medium, 12, '#BCB9D8'));
  s09Wrap.appendChild(s09TopContext);
  s09TopContext.layoutSizingHorizontal = 'FILL';
  s09TopContext.layoutSizingVertical = 'FILL';

  const s09Sheet = autoLayout('VERTICAL', {
    name: 'Save Bottom Sheet',
    gap: 14,
    padding: [12, 24, 28, 24],
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
  });
  s09Sheet.resize(screenW, 100);
  s09Sheet.counterAxisSizingMode = 'FIXED';
  s09Sheet.topLeftRadius = 24;
  s09Sheet.topRightRadius = 24;

  const handleRow = autoLayout('HORIZONTAL', { align: 'CENTER' });
  const handle = figma.createRectangle();
  handle.resize(40, 4);
  handle.cornerRadius = 999;
  handle.fills = [solid('#CECCE0')];
  handleRow.appendChild(handle);
  s09Sheet.appendChild(handleRow);
  handleRow.layoutSizingHorizontal = 'FILL';

  const sheetHdr = autoLayout('HORIZONTAL', { align: 'SPACE_BETWEEN', counterAlign: 'CENTER' });
  sheetHdr.appendChild(makeText('Save to existing collection', fonts.bold, 18, '#14122B', { colorVar: colors['text/primary'] }));
  const s09CloseBtn = autoLayout('HORIZONTAL', { padding: 6, radius: 999, fill: [boundPaint('#EFEFF7', colors['bg/muted'])] });
  s09CloseBtn.appendChild(makeIcon('close', '#14122B', 16));
  sheetHdr.appendChild(s09CloseBtn);
  s09Sheet.appendChild(sheetHdr);
  sheetHdr.layoutSizingHorizontal = 'FILL';

  // Item preview strip
  const itemStrip = autoLayout('HORIZONTAL', {
    gap: 10,
    padding: 10,
    radius: 12,
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
  });
  const miniThumb = figma.createRectangle();
  miniThumb.resize(40, 40);
  miniThumb.cornerRadius = 8;
  miniThumb.fills = [gradPaint(prod.gradFrom, prod.gradTo)];
  itemStrip.appendChild(miniThumb);
  const stripText = autoLayout('VERTICAL', { gap: 2 });
  stripText.appendChild(makeText(prod.title, fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
  stripText.appendChild(makeText(`${prod.price} · ${prod.partnerName}`, fonts.medium, 11, '#52506E', { colorVar: colors['text/secondary'] }));
  itemStrip.appendChild(stripText);
  s09Sheet.appendChild(itemStrip);
  itemStrip.layoutSizingHorizontal = 'FILL';

  // Create a new collection row
  const createColRow = autoLayout('HORIZONTAL', {
    name: 'Create New Collection',
    gap: 10,
    padding: 12,
    radius: 12,
    counterAlign: 'CENTER',
    fill: [boundPaint('#ECEAFF', colors['bg/indigoSoft'])],
  });
  createColRow.appendChild(makeIcon('plus', '#3A2FD0', 18));
  createColRow.appendChild(makeText('Create a new collection', fonts.semiBold, 14, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  s09Sheet.appendChild(createColRow);
  createColRow.layoutSizingHorizontal = 'FILL';

  // Selectable Collections: Fashion Inspiration, Travel Wishlist, Tech Discoveries (interactive CHANGE_TO rows)
  for (const col of SAVE_SHEET_COLLECTIONS) {
    const rowInst = (col.selected ? lib.saveRowSelected : lib.saveRowUnselected).createInstance();
    rowInst.name = `Collection / ${col.name}`;
    const props = rowInst.componentProperties;
    const tKey = Object.keys(props).find((k) => k.startsWith('Title'));
    const mKey = Object.keys(props).find((k) => k.startsWith('Meta'));
    const patch: Record<string, string> = {};
    if (tKey) patch[tKey] = col.name;
    if (mKey) patch[mKey] = `${col.category} · ${col.count}`;
    rowInst.setProperties(patch);
    s09Sheet.appendChild(rowInst);
    rowInst.layoutSizingHorizontal = 'FILL';
  }

  const s09SaveBtn = lib.primaryBtn.createInstance();
  const s9Key = Object.keys(s09SaveBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (s9Key) s09SaveBtn.setProperties({ [s9Key]: 'Save to Fashion Inspiration' });
  s09Sheet.appendChild(s09SaveBtn);
  s09SaveBtn.layoutSizingHorizontal = 'FILL';

  const s09ViewProfileLink = autoLayout('HORIZONTAL', {
    name: 'View Saved Collections Link',
    gap: 6,
    padding: [8, 12, 8, 12],
    radius: 12,
    align: 'CENTER',
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
  });
  s09ViewProfileLink.appendChild(makeText('Open Saved Collections on Profile', fonts.semiBold, 12, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  s09ViewProfileLink.appendChild(makeIcon('arrowUpRight', '#3A2FD0', 14));
  s09Sheet.appendChild(s09ViewProfileLink);
  s09ViewProfileLink.layoutSizingHorizontal = 'FILL';

  s09Wrap.appendChild(s09Sheet);
  s09Sheet.layoutSizingHorizontal = 'FILL';

  // ===========================================================================
  // Prototype Reactions (Figma Prototype Links across Screens 01–09)
  // ===========================================================================
  const navTo = (
    destId: string,
    transition: Transition = { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.25 }
  ): Reaction[] => [
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: destId,
          navigation: 'NAVIGATE' as const,
          transition,
          preserveScrollPosition: false,
        },
      ],
    },
  ];

  const backReaction: Reaction[] = [{ trigger: { type: 'ON_CLICK' as const }, actions: [{ type: 'BACK' as const }] }];
  const moveInBottom: Transition = {
    type: 'MOVE_IN' as const,
    direction: 'BOTTOM' as const,
    matchLayers: false,
    easing: { type: 'EASE_OUT' as const },
    duration: 0.25,
  };

  const safeReact = async (node: SceneNode | null | undefined, destId: string, transition?: Transition) => {
    if (!node || !('setReactionsAsync' in node)) return;
    try {
      await node.setReactionsAsync(navTo(destId, transition));
    } catch {
      // Fallback if node does not accept reactions
    }
  };
  const safeBack = async (node: SceneNode | null | undefined) => {
    if (!node || !('setReactionsAsync' in node)) return;
    try {
      await node.setReactionsAsync(backReaction);
    } catch {
      // Ignore
    }
  };

  // Journey A + Explore / Category / Back
  await safeReact(continueBtn, s02.id);
  await safeReact(homeShoppingPostTarget, s03.id);
  for (const chip of homeProductChips) {
    await safeReact(chip, s06.id);
  }
  await safeBack(pdBack);
  for (const catCard of allCatCards) {
    await safeReact(catCard, s05.id);
  }
  await safeBack(cfTitleRow);

  // Journey A & B: 03 / 05 -> 06 -> 07 (Leaving KURIVA, Move In) -> 08 & Save -> 09
  await safeReact(pdTagChip, s06.id);
  await safeReact(firstFashionProductCard, s06.id);
  await safeReact(s05ShoppingPost.productChip, s06.id);
  await safeBack(s06Back);
  await safeReact(viewAtPartnerBtn, s07.id, moveInBottom);
  for (const bm of homeBookmarks) {
    await safeReact(bm, s09.id, moveInBottom);
  }
  await safeReact(pdBookmarkBtn, s09.id, moveInBottom);
  await safeReact(s05OrdinaryPost.bookmarkBtn, s09.id, moveInBottom);
  await safeReact(s05ShoppingPost.bookmarkBtn, s09.id, moveInBottom);
  await safeReact(saveProductBtn, s09.id, moveInBottom);
  await safeReact(s06TopSaveBtn, s09.id, moveInBottom);
  await safeReact(s07ContinueBtn, s08.id);
  await safeBack(s07CancelBtn);
  await safeReact(backToKurivaPill, s06.id);
  await safeBack(s09CloseBtn);
  await safeBack(s09SaveBtn);

  return {
    linksSummary: [
      ['01 — Onboarding', 'Continue button', 'Tap', '02 — Home'],
      ['02 — Home', 'Fashion shopping post', 'Tap', '03 — Post Detail'],
      ['03 — Post Detail', 'Product tag chip', 'Tap', '06 — Product Card / Details'],
      ['04 — Explore', 'Category card · Fashion', 'Tap', '05 — Category Feed (Fashion)'],
      ['05 — Category Feed', 'Product card / Shopping tag', 'Tap', '06 — Product Card / Details'],
      ['06 — Product Details', 'View at Atelier Veda (after affiliate label)', 'Tap', '07 — Leaving KURIVA'],
      ['06 — Product Details', 'Save product / Bookmark icon', 'Tap', '09 — Save Sheet'],
      ['07 — Leaving KURIVA', 'Continue', 'Tap', '08 — Mock Partner Page'],
      ['07 — Leaving KURIVA', 'Cancel', 'Tap', '06 — Product Card / Details'],
      ['08 — Mock Partner Page', '← KURIVA', 'Tap', '06 — Product Card / Details'],
      ['09 — Save Sheet', 'Save / Close', 'Tap', '06 — Product Card / Details'],
    ],
  };
}

async function ensureComponents(page: PageNode, fonts: FontMap, colors: ColorVarMap): Promise<ComponentLibrary> {
  const existing = page.findAllWithCriteria({ types: ['COMPONENT'] });
  const findComp = (exactName: string, parentSetName?: string): ComponentNode | undefined => {
    if (parentSetName) {
      return existing.find(
        (c) => c.name === exactName && c.parent?.type === 'COMPONENT_SET' && c.parent.name === parentSetName
      );
    }
    return existing.find((c) => c.name === exactName);
  };

  const maybeAll: Partial<ComponentLibrary> = {
    logoFull: findComp('Logo / Full'),
    logoMark: findComp('Logo / Mark'),
    primaryBtn: findComp('Button / Primary'),
    secondaryBtn: findComp('Button / Secondary'),
    reportIconBtn: findComp('Button / Report Icon'),
    likeDefault: findComp('Liked=False', 'Button / Like Toggle'),
    likeActive: findComp('Liked=True', 'Button / Like Toggle'),
    saveRowUnselected: findComp('Selected=False', 'Row / Save Collection'),
    saveRowSelected: findComp('Selected=True', 'Row / Save Collection'),
    publishReady: findComp('State=Ready', 'Action / Publish Discovery'),
    publishDone: findComp('State=Published', 'Action / Publish Discovery'),
    submitReportReady: findComp('State=Ready', 'Action / Submit Report'),
    submitReportDone: findComp('State=Submitted', 'Action / Submit Report'),
    searchBar: findComp('Input / Search Bar'),
    verifiedBadge: findComp('Badge / Verified Partner'),
    disclosureCompact: findComp('Variant=Compact', 'Badge / Affiliate Disclosure'),
    disclosureFull: findComp('Variant=Full', 'Badge / Affiliate Disclosure'),
    interestUnselected: findComp('Selected=False', 'Chip / Interest'),
    interestSelected: findComp('Selected=True', 'Chip / Interest'),
    bottomNavHome: findComp('Active=Home', 'Nav / Bottom 5-Tab'),
    bottomNavExplore: findComp('Active=Explore', 'Nav / Bottom 5-Tab'),
    bottomNavDefault: findComp('Active=None', 'Nav / Bottom 5-Tab'),
    productCard: findComp('Card / Product'),
    categoryCard: findComp('Card / Category'),
    creatorHeader: findComp('Header / Creator Profile'),
    businessHeader: findComp('Header / Business Profile'),
    saveSheet: findComp('Sheet / Save Collection'),
    reportMenu: findComp('Menu / Report Listing'),
  };

  if (Object.values(maybeAll).every(Boolean)) {
    const lib = maybeAll as ComponentLibrary;
    if (lib.interestUnselected.reactions.length === 0) {
      await lib.interestUnselected.setReactionsAsync([
        {
          trigger: { type: 'ON_CLICK' as const },
          actions: [
            {
              type: 'NODE' as const,
              destinationId: lib.interestSelected.id,
              navigation: 'CHANGE_TO' as const,
              transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.15 },
            },
          ],
        },
      ]);
      await lib.interestSelected.setReactionsAsync([
        {
          trigger: { type: 'ON_CLICK' as const },
          actions: [
            {
              type: 'NODE' as const,
              destinationId: lib.interestUnselected.id,
              navigation: 'CHANGE_TO' as const,
              transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.15 },
            },
          ],
        },
      ]);
    }
    return lib;
  }

  if (page.children.length === 0) {
    return await buildComponentsPage(page, fonts, colors);
  }

  const scratchPage = figma.createPage();
  const fresh = await buildComponentsPage(scratchPage, fonts, colors);
  const result: Partial<ComponentLibrary> = {};
  let maxY = 40;
  for (const ch of page.children) maxY = Math.max(maxY, ch.y + ch.height);

  for (const key of Object.keys(fresh) as Array<keyof ComponentLibrary>) {
    const existingItem = maybeAll[key];
    if (existingItem) {
      result[key] = existingItem;
    } else {
      const created = fresh[key];
      const topNode = created.parent?.type === 'COMPONENT_SET' ? created.parent : created;
      if (topNode.parent !== page) {
        page.appendChild(topNode);
        topNode.x = 40;
        topNode.y = maxY + 32;
        maxY = topNode.y + topNode.height;
      }
      result[key] = created;
    }
  }
  scratchPage.remove();
  return result as ComponentLibrary;
}

function buildPrototypeLinksPage(
  linksPage: PageNode,
  fonts: FontMap,
  colors: ColorVarMap,
  links: Array<[string, string, string, string]>
) {
  clearGeneratedFrames(linksPage);
  const lf = autoLayout('VERTICAL', {
    name: '04 — Prototype Links Matrix',
    gap: 16,
    padding: 40,
    radius: 20,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  lf.resize(980, 100);
  lf.counterAxisSizingMode = 'FIXED';
  lf.appendChild(makeText('04 — Prototype Links (Screens 01–13)', fonts.bold, 24, '#14122B', { colorVar: colors['text/primary'] }));
  lf.appendChild(
    makeText('All primary flows are wired with Smart Animate (250ms) inside 03 — Screens. Reels tab is intentionally disabled and labelled Coming Soon.', fonts.regular, 13, '#52506E', {
      colorVar: colors['text/secondary'],
      wrapWidth: 900,
    })
  );
  for (const [from, el, trig, to] of links) {
    const row = autoLayout('HORIZONTAL', {
      padding: 12,
      radius: 10,
      gap: 16,
      fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    });
    row.appendChild(makeText(`${from}  →  ${el}  (${trig})  →  ${to}`, fonts.medium, 13, '#14122B', { colorVar: colors['text/primary'] }));
    lf.appendChild(row);
    row.layoutSizingHorizontal = 'FILL';
  }
  linksPage.appendChild(lf);
}

function buildTestNotesPage(
  notesPage: PageNode,
  fonts: FontMap,
  colors: ColorVarMap,
  screenAudit: string[]
) {
  clearGeneratedFrames(notesPage);
  const nf = autoLayout('VERTICAL', {
    name: '05 — Test Notes & Quality Review Report',
    gap: 20,
    padding: 40,
    radius: 20,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  nf.resize(1040, 100);
  nf.counterAxisSizingMode = 'FIXED';

  nf.appendChild(
    makeText(
      '05 — Test Notes & Prototype 1 Quality Review (Screens 01–13)',
      fonts.bold,
      24,
      '#14122B',
      { colorVar: colors['text/primary'], lineHeight: 32, wrapWidth: 960 }
    )
  );
  nf.appendChild(
    makeText(
      'Specification audit covering Screen, Brand, Category, Trust, Scope, and Prototype checks. Live Figma Present-mode playback was NOT executed in this session due to Figma Starter MCP limits and Node v20.18.0 blocking Chrome DevTools MCP.',
      fonts.regular,
      13,
      '#4B486B',
      { lineHeight: 20, wrapWidth: 960 }
    )
  );

  const sections: Array<{ title: string; items: string[] }> = [
    {
      title: '1. Completed Screens & Spec Checks (13 / 13)',
      items: [
        `• Screen check (${screenAudit.length}/13 generated on 03 — Screens at 390 × 844): ${screenAudit.join(', ')}.`,
        '• Brand check: Primary Indigo #3A2FD0, Accent Coral #FF6B4A, Dark Navy #14122B, Cool White #F8F8FC; Inter typography; official KURIVA SVG logo/mark preserved.',
        '• Category check: Fashion, Travel, Food, Lifestyle, Technology represented equally — 40 sample posts (8/category: 8 non-shopping + 32 tagged), 10 creators (2/category), 20 products (4/category), 6 demo partners (Partners A–F with .example domains). Home is a single-column mixed social feed; Explore uses a 3-column visual category grid.',
        '• Trust check: Affiliate Link disclosure appears before external View at Atelier Veda button on Screen 06 and in Screen 12 preview; Demo partner (prototype) badges clearly mark fictional partners; Screen 07 (Leaving KURIVA) precedes Screen 08 (Mock Partner Page); Report entry points on 06, 07, and 08 link to Screen 13.',
        '• Scope check: No real login/auth, database, partner checkout, cart, payments, orders/delivery, Reels/video publishing, seller dashboard, or AI recommendations included.',
      ],
    },
    {
      title: '2. Completed Interactions (Authored in Plugin)',
      items: [
        '• Journey A (Discover & Tap Through): 02 Home -> 03 Post Detail -> 06 Product Card / Details -> 07 Leaving KURIVA -> 08 Mock Partner Page (+ Cancel/Back controls).',
        '• Journey B (Save for Later): Discovery post (02 / 03 / 06) -> 09 Save Sheet (Row / Save Collection CHANGE_TO variant toggles for Fashion Inspiration, Travel Wishlist, Tech Discoveries) -> 10 Profile Saved Collections.',
        '• Journey C (Create a Discovery): Global Nav Create -> 11 Create -> 12 Create Discovery -> Action / Publish Discovery (CHANGE_TO variant toggles Draft/Preview to Publishing-Success confirmation).',
        '• Global 5-tab navigation: Transparent hotspots route Home, Create, Explore, Profile across nav screens; Reels tab remains disabled with Coming Soon label.',
        '• Additional wired interactions: Interactive CHANGE_TO ComponentSets (Button / Like Toggle, Chip / Interest, Row / Save Collection, Action / Publish Discovery, Action / Submit Report), Report links (06/07/08 -> 13), BACK navigation controls, and 4 flowStartingPoints on 03 — Screens.',
      ],
    },
    {
      title: '3. Incomplete Interactions',
      items: [
        '• Live Present-mode verification: Click-through testing inside Figma Present mode has NOT been run yet; all authored reactions require live verification in Figma Desktop.',
        '• 11 — Create -> 1. Post: Option is static/unlinked because Prototype 1 only builds 12 — Create Discovery (no separate normal-post composer screen).',
        '• 10 — Profile -> Settings: Settings header button and card are static/unlinked.',
        '• 12 — Create Discovery -> Top header Publish pill: Unlinked; only the bottom Action / Publish Discovery interactive component instance triggers the published state.',
        '• 04 — Explore -> Travel, Food, Lifestyle, Technology cards: All 5 category cards route to the single reusable 05 — Category Feed (Fashion) template frame.',
        '• 12 — Create Discovery form fields: Photo upload, title/caption input, category picker, and catalogue search are static pre-populated demonstration states.',
      ],
    },
    {
      title: '4. Visual Inconsistencies',
      items: [
        '• Top header horizontal padding varies: 16px on Screens 03, 06, 12, 13 vs 20px on Screen 10 vs 24px on Screen 05.',
        '• Modal backdrop scrim opacity varies: #14122B at 0.72 opacity on Screens 09 and 11 vs 0.92 opacity on Screen 07.',
        '• Profile header reuse: Screen 10 builds its Profile Identity hero block inline instead of instancing the Header / Creator Profile component.',
        '• Dark mode screen coverage: Light and Dark color tokens exist on 01 — Foundations, but 03 — Screens renders only Light frames (01–13); Dark screen frames are absent.',
        '• Trust-label ordering on feed vs product detail: Screen 06 strictly shows Affiliate Link disclosure before the external View at Atelier Veda button, whereas feed/Post Detail cards place the internal Product Tag Chip above the Affiliate link + Demo partner (prototype) badges.',
      ],
    },
    {
      title: '5. Missing Assets',
      items: [
        '• Real/licensed photography: Neutral vector/gradient placeholders are used instead of photographic imagery across the 40 posts, 20 products, and 10 creator avatars.',
        '• Secondary font family: Inter is applied consistently, while optional Outfit typography is not loaded or used.',
      ],
    },
    {
      title: '6. Known Limitations',
      items: [
        '• Figma Starter MCP tool-call limit blocked direct remote use_figma/metadata calls on file 7WGnJpmJGB3DJrQGwD6q9E; all edits are delivered via local Figma Desktop plugin KURIVA_Figma_Plugin.',
        '• Browser automation check blocked: chrome-devtools-mcp requires Node >= 20.19.0 LTS while the local environment runs Node v20.18.0.',
        '• Figma Starter plan 1-mode collection limit: Dark color variables live in a separate "Color — Dark" collection rather than a second mode inside "Color".',
        '• Static Figma prototyping constraints: Cannot type free-form text, dynamically filter the 20-product catalogue, or persist newly created discoveries/collections onto Screen 10 Profile.',
        '• Local vs GitHub sync: Screens 10–13, the 40-post content library, interactive prototype flows, and this QA report exist in KURIVA_Figma_Plugin/ and have not yet been synced to the KURIVA Git repo.',
      ],
    },
    {
      title: '7. Readiness for User Testing',
      items: [
        '• Verdict: CONDITIONAL GO — Ready for moderated prototype testing once the plugin is run in Figma Desktop and live Present mode is smoke-tested.',
        '• Required pre-test action: Import/re-run KURIVA_Figma_Plugin/manifest.json in Figma Desktop on 7WGnJpmJGB3DJrQGwD6q9E and walk Journey A, Journey B, Journey C, Global Nav, and Back controls in Present mode.',
        '• Moderator guidance: Instruct testers to select "2. Discovery" (not "1. Post") on Screen 11, tap the bottom Publish action on Screen 12, and treat Screen 05 (Fashion) as the shared Category Feed template.',
      ],
    },
  ];

  for (const sec of sections) {
    const card = autoLayout('VERTICAL', {
      name: sec.title,
      gap: 8,
      padding: 20,
      radius: 12,
      fill: [boundPaint('#F8F8FC', colors['bg/surface'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    card.resize(960, 40);
    card.counterAxisSizingMode = 'FIXED';
    card.appendChild(
      makeText(sec.title, fonts.bold, 16, '#3A2FD0', { lineHeight: 22, wrapWidth: 920 })
    );
    for (const item of sec.items) {
      card.appendChild(
        makeText(item, fonts.regular, 13, '#14122B', {
          colorVar: colors['text/primary'],
          lineHeight: 20,
          wrapWidth: 920,
        })
      );
    }
    nf.appendChild(card);
  }

  notesPage.appendChild(nf);
}

async function buildScreens10To13(
  page: PageNode,
  fonts: FontMap,
  colors: ColorVarMap,
  lib: ComponentLibrary
): Promise<{ linksSummary: Array<[string, string, string, string]>; screenAudit: string[] }> {
  const screenW = 390;
  const screenH = 844;
  const gap = 48;

  // Remove ONLY existing 10–13 frames so Screens 01–09 stay completely untouched
  for (const child of [...page.children]) {
    if (/^(10|11|12|13)\s*[—-]/.test(child.name)) {
      child.remove();
    }
  }

  const existingScreens = page.children.filter((n): n is FrameNode => n.type === 'FRAME');
  const startX =
    existingScreens.length > 0
      ? Math.max(...existingScreens.map((f) => f.x + f.width)) + gap
      : 40 + 9 * (screenW + gap);
  const baseY = existingScreens.length > 0 ? existingScreens[0].y : 80;

  const makeScreenFrame = (name: string, offsetIdx: number, fillHex = '#F8F8FC', colorVar = colors['bg/canvas']) => {
    const f = figma.createFrame();
    f.name = name;
    f.resize(screenW, screenH);
    f.x = startX + offsetIdx * (screenW + gap);
    f.y = baseY;
    f.clipsContent = true;
    f.fills = [boundPaint(fillHex, colorVar)];
    page.appendChild(f);
    return f;
  };

  const makeScrollArea = (parent: FrameNode, height: number) => {
    const sc = autoLayout('VERTICAL', { name: 'Scroll Content', gap: 0 });
    sc.resize(screenW, height);
    sc.primaryAxisSizingMode = 'FIXED';
    sc.counterAxisSizingMode = 'FIXED';
    sc.clipsContent = true;
    sc.overflowDirection = 'VERTICAL';
    sc.x = 0;
    sc.y = 0;
    parent.appendChild(sc);
    return sc;
  };

  // ===========================================================================
  // SCREEN 10 — PROFILE (390 × 844)
  // ===========================================================================
  const s10 = makeScreenFrame('10 — Profile', 0);
  const s10Scroll = makeScrollArea(s10, screenH - 88);
  s10Scroll.appendChild(makeStatusBar(fonts, colors));

  const s10Top = autoLayout('HORIZONTAL', {
    name: 'Profile Top Bar',
    padding: [8, 20, 12, 20],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  s10Top.strokeTopWeight = 0;
  s10Top.strokeLeftWeight = 0;
  s10Top.strokeRightWeight = 0;
  s10Top.strokeBottomWeight = 1;
  s10Top.appendChild(makeText(PROFILE_DATA.username, fonts.bold, 17, '#14122B', { colorVar: colors['text/primary'] }));
  const settingsBtn = autoLayout('HORIZONTAL', {
    name: 'Settings Button',
    gap: 6,
    padding: [6, 12, 6, 10],
    radius: 999,
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  settingsBtn.appendChild(makeIcon('settings', '#14122B', 15));
  settingsBtn.appendChild(makeText('Settings', fonts.semiBold, 12, '#14122B', { colorVar: colors['text/primary'] }));
  s10Top.appendChild(settingsBtn);
  s10Scroll.appendChild(s10Top);
  s10Top.layoutSizingHorizontal = 'FILL';

  // Profile Header (Image, Username, Bio, Posts / Followers / Following)
  const pHero = autoLayout('VERTICAL', {
    name: 'Profile Identity',
    gap: 14,
    padding: 20,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  pHero.strokeTopWeight = 0;
  pHero.strokeLeftWeight = 0;
  pHero.strokeRightWeight = 0;
  pHero.strokeBottomWeight = 1;

  const pRow = autoLayout('HORIZONTAL', { gap: 14, counterAlign: 'CENTER' });
  const pAvatar = autoLayout('HORIZONTAL', {
    name: 'Profile Image',
    align: 'CENTER',
    counterAlign: 'CENTER',
    radius: 999,
    fill: [gradPaint('#3A2FD0', '#FF6B4A')],
  });
  pAvatar.resize(64, 64);
  pAvatar.primaryAxisSizingMode = 'FIXED';
  pAvatar.counterAxisSizingMode = 'FIXED';
  pAvatar.appendChild(makeText(PROFILE_DATA.initials, fonts.bold, 20, '#FFFFFF'));
  pRow.appendChild(pAvatar);

  const pStats = autoLayout('HORIZONTAL', { name: 'Profile Stats', gap: 16, counterAlign: 'CENTER' });
  for (const [val, lbl] of [
    [PROFILE_DATA.stats.posts, 'Posts'],
    [PROFILE_DATA.stats.followers, 'Followers'],
    [PROFILE_DATA.stats.following, 'Following'],
  ] as const) {
    const st = autoLayout('VERTICAL', { gap: 2, counterAlign: 'CENTER' });
    st.appendChild(makeText(val, fonts.bold, 17, '#14122B', { colorVar: colors['text/primary'] }));
    st.appendChild(makeText(lbl, fonts.medium, 11, '#52506E', { colorVar: colors['text/secondary'] }));
    pStats.appendChild(st);
  }
  pRow.appendChild(pStats);
  pHero.appendChild(pRow);

  const pBioCol = autoLayout('VERTICAL', { gap: 4 });
  pBioCol.appendChild(makeText(PROFILE_DATA.displayName, fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));
  pBioCol.appendChild(
    makeText(PROFILE_DATA.bio, fonts.regular, 13, '#52506E', {
      colorVar: colors['text/secondary'],
      lineHeight: 19,
      wrapWidth: 350,
    })
  );
  pHero.appendChild(pBioCol);

  // Selected Interests
  const intSec = autoLayout('VERTICAL', { name: 'Selected Interests', gap: 6 });
  intSec.appendChild(makeText('Selected interests', fonts.semiBold, 12, '#7E7B99', { colorVar: colors['text/tertiary'] }));
  const intRow = autoLayout('HORIZONTAL', { gap: 8 });
  intRow.layoutWrap = 'WRAP';
  for (const interest of PROFILE_DATA.interests) {
    const ch = autoLayout('HORIZONTAL', {
      padding: [5, 12, 5, 12],
      radius: 999,
      fill: [boundPaint('#ECEAFF', colors['bg/indigoSoft'])],
    });
    ch.appendChild(makeText(interest, fonts.semiBold, 11, '#3A2FD0', { colorVar: colors['text/indigo'] }));
    intRow.appendChild(ch);
  }
  intSec.appendChild(intRow);
  intRow.layoutSizingHorizontal = 'FILL';
  pHero.appendChild(intSec);
  intSec.layoutSizingHorizontal = 'FILL';

  s10Scroll.appendChild(pHero);
  pHero.layoutSizingHorizontal = 'FILL';

  // Followed Creators
  const fcSec = autoLayout('VERTICAL', { name: 'Followed Creators', gap: 10, padding: [16, 20, 12, 20] });
  fcSec.appendChild(makeText('Followed creators', fonts.bold, 15, '#14122B', { colorVar: colors['text/primary'] }));
  const fcRow = autoLayout('HORIZONTAL', { gap: 10 });
  for (const cr of PROFILE_DATA.followedCreators) {
    const crCard = autoLayout('VERTICAL', {
      gap: 4,
      padding: 10,
      radius: 12,
      counterAlign: 'CENTER',
      fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    crCard.resize(80, 96);
    crCard.primaryAxisSizingMode = 'FIXED';
    crCard.counterAxisSizingMode = 'FIXED';
    const av = autoLayout('HORIZONTAL', {
      align: 'CENTER',
      counterAlign: 'CENTER',
      radius: 999,
      fill: [gradPaint(cr.gradFrom, cr.gradTo)],
    });
    av.resize(36, 36);
    av.primaryAxisSizingMode = 'FIXED';
    av.counterAxisSizingMode = 'FIXED';
    av.appendChild(makeText(cr.initials, fonts.bold, 12, '#FFFFFF'));
    crCard.appendChild(av);
    crCard.appendChild(makeText(cr.name.split(' ')[0], fonts.semiBold, 11, '#14122B', { colorVar: colors['text/primary'] }));
    crCard.appendChild(makeText(cr.category, fonts.regular, 10, '#7E7B99', { colorVar: colors['text/tertiary'] }));
    fcRow.appendChild(crCard);
  }
  fcSec.appendChild(fcRow);
  s10Scroll.appendChild(fcSec);
  fcSec.layoutSizingHorizontal = 'FILL';

  // Saved Collections inside Profile (Fashion Inspiration, Travel Wishlist, Tech Discoveries)
  const scSec = autoLayout('VERTICAL', { name: 'Saved Collections', gap: 10, padding: [8, 20, 16, 20] });
  scSec.appendChild(makeText('Saved Collections', fonts.bold, 15, '#14122B', { colorVar: colors['text/primary'] }));
  for (const col of SAVE_SHEET_COLLECTIONS) {
    const cCard = autoLayout('HORIZONTAL', {
      name: `Saved Collection / ${col.name}`,
      padding: 12,
      radius: 14,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
      fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    const left = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
    const iconBox = autoLayout('HORIZONTAL', {
      align: 'CENTER',
      counterAlign: 'CENTER',
      radius: 10,
      fill: [boundPaint('#ECEAFF', colors['bg/indigoSoft'])],
    });
    iconBox.resize(36, 36);
    iconBox.primaryAxisSizingMode = 'FIXED';
    iconBox.counterAxisSizingMode = 'FIXED';
    iconBox.appendChild(makeIcon('bookmarkFilled', '#3A2FD0', 16));
    left.appendChild(iconBox);
    const meta = autoLayout('VERTICAL', { gap: 2 });
    meta.appendChild(makeText(col.name, fonts.semiBold, 14, '#14122B', { colorVar: colors['text/primary'] }));
    const savedDetail =
      col.id === 'fashion-inspiration'
        ? `${col.category} · ${col.count} · Includes Washed Linen Trench Coat`
        : `${col.category} · ${col.count}`;
    meta.appendChild(makeText(savedDetail, fonts.regular, 11, '#52506E', { colorVar: colors['text/secondary'], wrapWidth: 230 }));
    left.appendChild(meta);
    cCard.appendChild(left);
    cCard.appendChild(makeIcon('arrowUpRight', '#7E7B99', 16));
    scSec.appendChild(cCard);
    cCard.layoutSizingHorizontal = 'FILL';
  }
  s10Scroll.appendChild(scSec);
  scSec.layoutSizingHorizontal = 'FILL';

  // Posts & Settings Preview
  const postsSec = autoLayout('VERTICAL', { name: 'Recent Posts & Settings', gap: 8, padding: [0, 20, 20, 20] });
  postsSec.appendChild(makeText('Posts (24)', fonts.bold, 15, '#14122B', { colorVar: colors['text/primary'] }));
  for (const p of PROFILE_DATA.posts) {
    const pRowItem = autoLayout('HORIZONTAL', {
      padding: 12,
      radius: 12,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
      fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    const pInfo = autoLayout('VERTICAL', { gap: 2 });
    pInfo.appendChild(makeText(p.title, fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
    pInfo.appendChild(makeText(`${p.category} · ${p.tag}`, fonts.regular, 11, '#52506E', { colorVar: colors['text/secondary'] }));
    pRowItem.appendChild(pInfo);
    postsSec.appendChild(pRowItem);
    pRowItem.layoutSizingHorizontal = 'FILL';
  }
  s10Scroll.appendChild(postsSec);
  postsSec.layoutSizingHorizontal = 'FILL';

  // Settings Section
  const settingsSec = autoLayout('VERTICAL', { name: 'Settings Section', gap: 8, padding: [0, 20, 24, 20] });
  const settingsCard = autoLayout('HORIZONTAL', {
    name: 'Settings Row',
    padding: 12,
    radius: 12,
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  const stLeft = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  stLeft.appendChild(makeIcon('settings', '#3A2FD0', 18));
  const stText = autoLayout('VERTICAL', { gap: 2 });
  stText.appendChild(makeText('Settings', fonts.semiBold, 14, '#14122B', { colorVar: colors['text/primary'] }));
  stText.appendChild(makeText('Interests, notifications, privacy & affiliate disclosures', fonts.regular, 11, '#52506E', { colorVar: colors['text/secondary'] }));
  stLeft.appendChild(stText);
  settingsCard.appendChild(stLeft);
  settingsCard.appendChild(makeIcon('arrowUpRight', '#7E7B99', 15));
  settingsSec.appendChild(settingsCard);
  settingsCard.layoutSizingHorizontal = 'FILL';
  s10Scroll.appendChild(settingsSec);
  settingsSec.layoutSizingHorizontal = 'FILL';

  // Pinned 5-tab bottom navigation with Profile highlighted
  const s10Nav = lib.bottomNavDefault.createInstance();
  s10Nav.x = 0;
  s10Nav.y = screenH - 88;
  s10.appendChild(s10Nav);
  const profileTabNode = s10Nav.findOne((n) => n.name === 'Tab / Profile');
  const profileTabText =
    profileTabNode && 'findOne' in profileTabNode
      ? (profileTabNode.findOne((c: SceneNode) => c.type === 'TEXT') as TextNode | null)
      : null;
  if (profileTabText) {
    profileTabText.fills = [boundPaint('#3A2FD0', colors['text/indigo'])];
  }

  // ===========================================================================
  // SCREEN 11 — CREATE (390 × 844 Bottom Sheet: Post & Discovery ONLY)
  // ===========================================================================
  const s11 = makeScreenFrame('11 — Create', 1, '#14122B', colors['brand/navy']);
  const s11Wrap = autoLayout('VERTICAL', {
    name: 'Create Sheet Backdrop',
    align: 'MAX',
    fill: [solid('#14122B', 0.72)],
  });
  s11Wrap.resize(screenW, screenH);
  s11Wrap.primaryAxisSizingMode = 'FIXED';
  s11Wrap.counterAxisSizingMode = 'FIXED';
  s11.appendChild(s11Wrap);

  const s11DimLabel = autoLayout('VERTICAL', { padding: [48, 24, 16, 24] });
  s11DimLabel.appendChild(makeText('Dimmed Home feed behind Create sheet', fonts.medium, 12, '#BCB9D8'));
  s11Wrap.appendChild(s11DimLabel);
  s11DimLabel.layoutSizingHorizontal = 'FILL';
  s11DimLabel.layoutSizingVertical = 'FILL';

  const s11Sheet = autoLayout('VERTICAL', {
    name: 'Create Bottom Sheet',
    gap: 14,
    padding: [12, 24, 32, 24],
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
  });
  s11Sheet.resize(screenW, 100);
  s11Sheet.counterAxisSizingMode = 'FIXED';
  s11Sheet.topLeftRadius = 24;
  s11Sheet.topRightRadius = 24;

  const s11HandleRow = autoLayout('HORIZONTAL', { align: 'CENTER' });
  const s11Handle = figma.createRectangle();
  s11Handle.resize(40, 4);
  s11Handle.cornerRadius = 999;
  s11Handle.fills = [solid('#CECCE0')];
  s11HandleRow.appendChild(s11Handle);
  s11Sheet.appendChild(s11HandleRow);
  s11HandleRow.layoutSizingHorizontal = 'FILL';

  const s11Hdr = autoLayout('HORIZONTAL', { align: 'SPACE_BETWEEN', counterAlign: 'CENTER' });
  s11Hdr.appendChild(makeText('Create', fonts.bold, 20, '#14122B', { colorVar: colors['text/primary'] }));
  const s11CloseBtn = autoLayout('HORIZONTAL', { padding: 6, radius: 999, fill: [boundPaint('#EFEFF7', colors['bg/muted'])] });
  s11CloseBtn.appendChild(makeIcon('close', '#14122B', 16));
  s11Hdr.appendChild(s11CloseBtn);
  s11Sheet.appendChild(s11Hdr);
  s11Hdr.layoutSizingHorizontal = 'FILL';

  // Option 1: Post (Social content only)
  const postOpt = autoLayout('HORIZONTAL', {
    name: 'Create Option / Post',
    gap: 12,
    padding: 16,
    radius: 16,
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  const poLeft = autoLayout('HORIZONTAL', { gap: 12, counterAlign: 'CENTER' });
  const poIcon = autoLayout('HORIZONTAL', {
    align: 'CENTER',
    counterAlign: 'CENTER',
    radius: 12,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  poIcon.resize(44, 44);
  poIcon.primaryAxisSizingMode = 'FIXED';
  poIcon.counterAxisSizingMode = 'FIXED';
  poIcon.appendChild(makeIcon('image', '#14122B', 20));
  poLeft.appendChild(poIcon);
  const poText = autoLayout('VERTICAL', { gap: 3 });
  poText.appendChild(makeText('1. Post', fonts.bold, 15, '#14122B', { colorVar: colors['text/primary'] }));
  poText.appendChild(
    makeText('Share everyday social content, photos, or ideas without product tags.', fonts.regular, 12, '#52506E', {
      colorVar: colors['text/secondary'],
      lineHeight: 17,
      wrapWidth: 214,
    })
  );
  poLeft.appendChild(poText);
  postOpt.appendChild(poLeft);
  postOpt.appendChild(makeIcon('arrowUpRight', '#7E7B99', 16));
  s11Sheet.appendChild(postOpt);
  postOpt.layoutSizingHorizontal = 'FILL';

  // Option 2: Discovery (Recommend a product, place, business or service)
  const discoveryOpt = autoLayout('HORIZONTAL', {
    name: 'Create Option / Discovery',
    gap: 12,
    padding: 16,
    radius: 16,
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#ECEAFF', colors['bg/indigoSoft'])],
    stroke: [boundPaint('#3A2FD0', colors['primary/default'])],
    strokeWeight: 1.5,
  });
  const doLeft = autoLayout('HORIZONTAL', { gap: 12, counterAlign: 'CENTER' });
  const doIcon = autoLayout('HORIZONTAL', {
    align: 'CENTER',
    counterAlign: 'CENTER',
    radius: 12,
    fill: [solid('#3A2FD0')],
  });
  doIcon.resize(44, 44);
  doIcon.primaryAxisSizingMode = 'FIXED';
  doIcon.counterAxisSizingMode = 'FIXED';
  doIcon.appendChild(makeIcon('sparkle', '#FFFFFF', 20));
  doLeft.appendChild(doIcon);
  const doText = autoLayout('VERTICAL', { gap: 3 });
  doText.appendChild(makeText('2. Discovery', fonts.bold, 15, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  doText.appendChild(
    makeText('Recommend a product, place, business or service with approved tags & disclosure.', fonts.regular, 12, '#14122B', {
      colorVar: colors['text/primary'],
      lineHeight: 17,
      wrapWidth: 214,
    })
  );
  doLeft.appendChild(doText);
  discoveryOpt.appendChild(doLeft);
  discoveryOpt.appendChild(makeIcon('arrowUpRight', '#3A2FD0', 18));
  s11Sheet.appendChild(discoveryOpt);
  discoveryOpt.layoutSizingHorizontal = 'FILL';

  s11Sheet.appendChild(
    makeText('Reels publishing is intentionally omitted in Prototype 1 (Coming Soon).', fonts.medium, 11, '#7E7B99', {
      align: 'CENTER',
      colorVar: colors['text/tertiary'],
      wrapWidth: 342,
    })
  );

  s11Wrap.appendChild(s11Sheet);
  s11Sheet.layoutSizingHorizontal = 'FILL';

  // ===========================================================================
  // SCREEN 12 — CREATE DISCOVERY (390 × 844 Simulated Publishing Flow)
  // ===========================================================================
  const s12 = makeScreenFrame('12 — Create Discovery', 2);
  const s12Scroll = makeScrollArea(s12, screenH);
  s12Scroll.appendChild(makeStatusBar(fonts, colors));

  const s12Top = autoLayout('HORIZONTAL', {
    name: 'Create Discovery Header',
    padding: [8, 16, 12, 16],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  s12Top.strokeTopWeight = 0;
  s12Top.strokeLeftWeight = 0;
  s12Top.strokeRightWeight = 0;
  s12Top.strokeBottomWeight = 1;
  const s12Back = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  s12Back.appendChild(makeIcon('arrowLeft', '#14122B', 20));
  s12Back.appendChild(makeText('Create Discovery', fonts.bold, 17, '#14122B', { colorVar: colors['text/primary'] }));
  s12Top.appendChild(s12Back);
  const topPubPill = autoLayout('HORIZONTAL', {
    padding: [6, 12, 6, 12],
    radius: 999,
    fill: [boundPaint('#3A2FD0', colors['primary/default'])],
  });
  topPubPill.appendChild(makeText('Publish', fonts.semiBold, 12, '#FFFFFF'));
  s12Top.appendChild(topPubPill);
  s12Scroll.appendChild(s12Top);
  s12Top.layoutSizingHorizontal = 'FILL';

  const s12Body = autoLayout('VERTICAL', { name: 'Create Discovery Form', gap: 14, padding: 20 });

  // 1. Upload photo
  const uploadBox = autoLayout('HORIZONTAL', {
    name: 'Upload Photo',
    padding: 12,
    radius: 14,
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  const upLeft = autoLayout('HORIZONTAL', { gap: 12, counterAlign: 'CENTER' });
  const upThumb = figma.createRectangle();
  upThumb.resize(52, 52);
  upThumb.cornerRadius = 10;
  upThumb.fills = [gradPaint('#3A2FD0', '#6C63FF')];
  upLeft.appendChild(upThumb);
  const upMeta = autoLayout('VERTICAL', { gap: 2 });
  upMeta.appendChild(makeText('Upload photo · Selected', fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
  upMeta.appendChild(makeText('linen-trench-evening.jpg', fonts.regular, 11, '#52506E', { colorVar: colors['text/secondary'] }));
  upLeft.appendChild(upMeta);
  uploadBox.appendChild(upLeft);
  uploadBox.appendChild(makeText('Change', fonts.semiBold, 12, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  s12Body.appendChild(uploadBox);
  uploadBox.layoutSizingHorizontal = 'FILL';

  // 2. Title & Caption
  for (const [label, value] of [
    ['Title', 'Breathable washed linen for warm evenings'],
    ['Caption', 'Worn all week — easy drape and lightweight weave from Atelier Veda. Tagged below.'],
  ] as const) {
    const field = autoLayout('VERTICAL', {
      gap: 4,
      padding: 12,
      radius: 12,
      fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
      stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    field.appendChild(makeText(label, fonts.semiBold, 11, '#7E7B99', { colorVar: colors['text/tertiary'] }));
    field.appendChild(makeText(value, fonts.regular, 13, '#14122B', { colorVar: colors['text/primary'], lineHeight: 18, wrapWidth: 326 }));
    s12Body.appendChild(field);
    field.layoutSizingHorizontal = 'FILL';
  }

  // 3. Select Category (all 5 categories equally represented)
  const catPick = autoLayout('VERTICAL', { gap: 8 });
  catPick.appendChild(makeText('Select category', fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
  const catRow12 = autoLayout('HORIZONTAL', { gap: 8 });
  catRow12.layoutWrap = 'WRAP';
  for (const cat of CATEGORIES_5) {
    const sel = cat.id === 'fashion';
    const cPill = autoLayout('HORIZONTAL', {
      padding: [6, 12, 6, 12],
      radius: 999,
      fill: [boundPaint(sel ? '#3A2FD0' : '#FFFFFF', sel ? colors['primary/default'] : colors['bg/surface'])],
      stroke: sel ? undefined : [boundPaint('#E4E3F0', colors['border/subtle'])],
    });
    cPill.appendChild(
      makeText(cat.name, fonts.semiBold, 11, sel ? '#FFFFFF' : '#52506E', {
        colorVar: sel ? colors['text/onPrimary'] : colors['text/secondary'],
      })
    );
    catRow12.appendChild(cPill);
  }
  catPick.appendChild(catRow12);
  catRow12.layoutSizingHorizontal = 'FILL';
  s12Body.appendChild(catPick);
  catPick.layoutSizingHorizontal = 'FILL';

  // 4. Search & Select Approved Business Product Catalogue (5 categories equally)
  const catSearchSec = autoLayout('VERTICAL', { name: 'Approved Product Catalogue', gap: 8 });
  catSearchSec.appendChild(
    makeText('Search sample product catalogue (Approved businesses)', fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] })
  );
  const catSearchBar = lib.searchBar.createInstance();
  const csbKey = Object.keys(catSearchBar.componentProperties).find((k) => k.startsWith('Placeholder'));
  if (csbKey) catSearchBar.setProperties({ [csbKey]: 'Search approved partner listings...' });
  catSearchSec.appendChild(catSearchBar);
  catSearchBar.layoutSizingHorizontal = 'FILL';

  for (const item of APPROVED_PRODUCT_CATALOGUE) {
    const isSel = !!item.selected;
    const itemRow = autoLayout('HORIZONTAL', {
      padding: 10,
      radius: 12,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
      fill: [boundPaint(isSel ? '#ECEAFF' : '#FFFFFF', isSel ? colors['bg/indigoSoft'] : colors['bg/surface'])],
      stroke: [boundPaint(isSel ? '#3A2FD0' : '#E4E3F0', isSel ? colors['primary/default'] : colors['border/subtle'])],
      strokeWeight: isSel ? 1.5 : 1,
    });
    const iLeft = autoLayout('VERTICAL', { gap: 2 });
    iLeft.appendChild(makeText(`${item.title} · ${item.price}`, fonts.semiBold, 12, '#14122B', { colorVar: colors['text/primary'] }));
    iLeft.appendChild(
      makeText(`${item.category} · ${item.partnerName} (${item.partnerDomain}, demo partner)`, fonts.regular, 10, '#52506E', {
        colorVar: colors['text/secondary'],
      })
    );
    itemRow.appendChild(iLeft);
    const tagBadge = autoLayout('HORIZONTAL', {
      padding: [4, 8, 4, 8],
      radius: 999,
      fill: [solid(isSel ? '#3A2FD0' : '#EFEFF7')],
    });
    tagBadge.appendChild(makeText(isSel ? 'Tagged' : 'Select', fonts.semiBold, 10, isSel ? '#FFFFFF' : '#52506E'));
    itemRow.appendChild(tagBadge);
    catSearchSec.appendChild(itemRow);
    itemRow.layoutSizingHorizontal = 'FILL';
  }
  s12Body.appendChild(catSearchSec);
  catSearchSec.layoutSizingHorizontal = 'FILL';

  // 5. Add Affiliate Disclosure Toggle
  const discToggle = autoLayout('HORIZONTAL', {
    name: 'Affiliate Disclosure Toggle',
    padding: 12,
    radius: 12,
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFF0EC', colors['bg/coralSoft'])],
    stroke: [solid('#FFC7B7')],
  });
  const dtLeft = autoLayout('VERTICAL', { gap: 2 });
  dtLeft.appendChild(makeText('Add affiliate disclosure (applied)', fonts.bold, 12, '#D84727', { colorVar: colors['text/coral'] }));
  dtLeft.appendChild(makeText('Shown automatically when a tagged product earns commission', fonts.regular, 10, '#52506E', { wrapWidth: 250 }));
  discToggle.appendChild(dtLeft);
  const toggleOn = autoLayout('HORIZONTAL', {
    padding: [4, 10, 4, 10],
    radius: 999,
    fill: [solid('#FF6B4A')],
  });
  toggleOn.appendChild(makeText('ON', fonts.bold, 10, '#FFFFFF'));
  discToggle.appendChild(toggleOn);
  s12Body.appendChild(discToggle);
  discToggle.layoutSizingHorizontal = 'FILL';

  // 6. Preview (showing disclosure inside post preview!)
  const prevBox = autoLayout('VERTICAL', {
    name: 'Post Preview',
    gap: 8,
    padding: 14,
    radius: 16,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#CECCE0', colors['border/strong'])],
  });
  prevBox.appendChild(makeText('Preview', fonts.bold, 13, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  prevBox.appendChild(makeText('Breathable washed linen for warm evenings', fonts.semiBold, 14, '#14122B', { colorVar: colors['text/primary'] }));
  prevBox.appendChild(
    makeText('Worn all week — easy drape and lightweight weave from Atelier Veda. Tagged below.', fonts.regular, 12, '#52506E', {
      colorVar: colors['text/secondary'],
      wrapWidth: 322,
    })
  );
  const prevTag = autoLayout('HORIZONTAL', {
    padding: [8, 10, 8, 10],
    radius: 10,
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
  });
  prevTag.appendChild(makeText('Washed Linen Trench Coat · ₹4,850 · Atelier Veda', fonts.semiBold, 11, '#14122B', { colorVar: colors['text/primary'] }));
  prevTag.appendChild(makeIcon('arrowUpRight', '#3A2FD0', 14));
  prevBox.appendChild(prevTag);
  prevTag.layoutSizingHorizontal = 'FILL';
  prevBox.appendChild(lib.disclosureFull.createInstance());
  prevBox.appendChild(lib.verifiedBadge.createInstance());
  s12Body.appendChild(prevBox);
  prevBox.layoutSizingHorizontal = 'FILL';

  // 7. Interactive Publish Button -> Publishing-Success Confirmation (CHANGE_TO)
  const s12PublishInst = lib.publishReady.createInstance();
  s12Body.appendChild(s12PublishInst);
  s12PublishInst.layoutSizingHorizontal = 'FILL';

  const s12ViewProfileBtn = autoLayout('HORIZONTAL', {
    name: 'View Published in Profile',
    gap: 6,
    padding: [10, 14, 10, 14],
    radius: 12,
    align: 'CENTER',
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  s12ViewProfileBtn.appendChild(makeText('Done · View in Profile / Home', fonts.semiBold, 12, '#3A2FD0', { colorVar: colors['text/indigo'] }));
  s12Body.appendChild(s12ViewProfileBtn);
  s12ViewProfileBtn.layoutSizingHorizontal = 'FILL';

  s12Scroll.appendChild(s12Body);
  s12Body.layoutSizingHorizontal = 'FILL';

  // ===========================================================================
  // SCREEN 13 — REPORT (390 × 844 Simulated Submission & Confirmation)
  // ===========================================================================
  const s13 = makeScreenFrame('13 — Report', 3);
  const s13Scroll = makeScrollArea(s13, screenH);
  s13Scroll.appendChild(makeStatusBar(fonts, colors));

  const s13Top = autoLayout('HORIZONTAL', {
    name: 'Report Header',
    padding: [8, 16, 12, 16],
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  s13Top.strokeTopWeight = 0;
  s13Top.strokeLeftWeight = 0;
  s13Top.strokeRightWeight = 0;
  s13Top.strokeBottomWeight = 1;
  const s13Back = autoLayout('HORIZONTAL', { gap: 10, counterAlign: 'CENTER' });
  s13Back.appendChild(makeIcon('arrowLeft', '#14122B', 20));
  s13Back.appendChild(makeText('Report', fonts.bold, 17, '#14122B', { colorVar: colors['text/primary'] }));
  s13Top.appendChild(s13Back);
  const s13Close = autoLayout('HORIZONTAL', { padding: 6, radius: 999, fill: [boundPaint('#EFEFF7', colors['bg/muted'])] });
  s13Close.appendChild(makeIcon('close', '#14122B', 16));
  s13Top.appendChild(s13Close);
  s13Scroll.appendChild(s13Top);
  s13Top.layoutSizingHorizontal = 'FILL';

  const s13Body = autoLayout('VERTICAL', { name: 'Report Body', gap: 12, padding: 20 });

  const repCtx = autoLayout('HORIZONTAL', {
    gap: 10,
    padding: 12,
    radius: 12,
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFF0EC', colors['bg/coralSoft'])],
  });
  repCtx.appendChild(makeIcon('flag', '#D84727', 16));
  repCtx.appendChild(
    makeText('Reporting: Washed Linen Trench Coat · Atelier Veda (Demo listing)', fonts.semiBold, 12, '#D84727', {
      colorVar: colors['text/coral'],
      wrapWidth: 298,
    })
  );
  s13Body.appendChild(repCtx);
  repCtx.layoutSizingHorizontal = 'FILL';

  s13Body.appendChild(makeText('Why are you reporting this?', fonts.bold, 16, '#14122B', { colorVar: colors['text/primary'] }));

  for (const opt of REPORT_OPTIONS) {
    const rRow = autoLayout('HORIZONTAL', {
      name: `Report Option / ${opt.label}`,
      padding: 12,
      radius: 12,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
      fill: [boundPaint(opt.selected ? '#ECEAFF' : '#FFFFFF', opt.selected ? colors['bg/indigoSoft'] : colors['bg/surface'])],
      stroke: [boundPaint(opt.selected ? '#3A2FD0' : '#E4E3F0', opt.selected ? colors['primary/default'] : colors['border/subtle'])],
      strokeWeight: opt.selected ? 1.5 : 1,
    });
    rRow.appendChild(makeText(opt.label, fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
    const radio = autoLayout('HORIZONTAL', {
      align: 'CENTER',
      counterAlign: 'CENTER',
      radius: 999,
      fill: opt.selected ? [solid('#3A2FD0')] : [],
      stroke: opt.selected ? undefined : [solid('#CECCE0')],
    });
    radio.resize(20, 20);
    radio.primaryAxisSizingMode = 'FIXED';
    radio.counterAxisSizingMode = 'FIXED';
    if (opt.selected) radio.appendChild(makeIcon('check', '#FFFFFF', 12));
    rRow.appendChild(radio);
    s13Body.appendChild(rRow);
    rRow.layoutSizingHorizontal = 'FILL';
  }

  // Interactive Submit Report -> Confirmation (CHANGE_TO)
  const s13SubmitInst = lib.submitReportReady.createInstance();
  s13Body.appendChild(s13SubmitInst);
  s13SubmitInst.layoutSizingHorizontal = 'FILL';

  const s13CancelBtn = lib.secondaryBtn.createInstance();
  const c13Key = Object.keys(s13CancelBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (c13Key) s13CancelBtn.setProperties({ [c13Key]: 'Cancel' });
  s13Body.appendChild(s13CancelBtn);
  s13CancelBtn.layoutSizingHorizontal = 'FILL';

  s13Scroll.appendChild(s13Body);
  s13Body.layoutSizingHorizontal = 'FILL';

  // ===========================================================================
  // Prototype Links: Report, Global Nav Direct Hotspots, Journeys B & C, Flow Starts
  // ===========================================================================
  const navTo = (
    destId: string,
    transition: Transition = { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.25 }
  ): Reaction[] => [
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: destId,
          navigation: 'NAVIGATE' as const,
          transition,
          preserveScrollPosition: false,
        },
      ],
    },
  ];
  const backAct: Reaction[] = [{ trigger: { type: 'ON_CLICK' as const }, actions: [{ type: 'BACK' as const }] }];
  const moveBottom: Transition = {
    type: 'MOVE_IN' as const,
    direction: 'BOTTOM' as const,
    matchLayers: false,
    easing: { type: 'EASE_OUT' as const },
    duration: 0.25,
  };
  const tabDissolve: Transition = { type: 'DISSOLVE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.2 };

  const safeReact = async (node: SceneNode | null | undefined, destId: string, transition?: Transition) => {
    if (!node || !('setReactionsAsync' in node)) return;
    try {
      await node.setReactionsAsync(navTo(destId, transition));
    } catch {
      // Ignore if node type rejects reaction
    }
  };
  const safeBack = async (node: SceneNode | null | undefined) => {
    if (!node || !('setReactionsAsync' in node)) return;
    try {
      await node.setReactionsAsync(backAct);
    } catch {
      // Ignore
    }
  };

  const findScreenByPrefix = (prefix: string): FrameNode | undefined =>
    page.children.find((n): n is FrameNode => n.type === 'FRAME' && n.name.startsWith(prefix));

  const s01 = findScreenByPrefix('01');
  const s02 = findScreenByPrefix('02');
  const s03 = findScreenByPrefix('03');
  const s04 = findScreenByPrefix('04');
  const s05 = findScreenByPrefix('05');
  const s06 = findScreenByPrefix('06');
  const s07 = findScreenByPrefix('07');
  const s08 = findScreenByPrefix('08');
  const s09 = findScreenByPrefix('09');

  // Link Report entry points from 06, 07, and 08 -> Screen 13 (Move In from bottom)
  for (const scr of [s06, s07, s08]) {
    if (!scr) continue;
    const reportNodes = scr.findAll(
      (n) =>
        n.name === 'Report Listing Icon' ||
        n.name === 'Report Listing Button' ||
        n.name === 'Button / Report Icon'
    );
    for (const rn of reportNodes) {
      await safeReact(rn, s13.id, moveBottom);
    }
  }

  // Direct screen-level transparent hotspots over Bottom Nav tabs (Home, Create, Explore, Profile)
  // Reels (x=84..154) intentionally receives NO hotspot (disabled + Coming Soon).
  for (const scr of [s02, s03, s04, s05, s06, s10]) {
    if (!scr) continue;
    for (const oldHotspot of scr.children.filter((n) => n.name.startsWith('Hotspot / Tab'))) {
      oldHotspot.remove();
    }
    const navSlots: Array<{ name: string; x: number; dest?: FrameNode; transition: Transition }> = [
      { name: 'Hotspot / Tab Home', x: 8, dest: s02, transition: tabDissolve },
      { name: 'Hotspot / Tab Create', x: 160, dest: s11, transition: moveBottom },
      { name: 'Hotspot / Tab Explore', x: 236, dest: s04, transition: tabDissolve },
      { name: 'Hotspot / Tab Profile', x: 312, dest: s10, transition: tabDissolve },
    ];
    for (const slot of navSlots) {
      if (!slot.dest) continue;
      const hs = figma.createFrame();
      hs.name = slot.name;
      hs.fills = [];
      hs.resize(70, 56);
      hs.x = slot.x;
      hs.y = screenH - 80;
      scr.appendChild(hs);
      await safeReact(hs, slot.dest.id, slot.transition);
    }
  }

  // Journey B: Save Sheet -> Open Saved Collections on Profile, and Profile Saved Collection -> 06
  if (s09) {
    const viewColsLink = s09.findOne((n) => n.name === 'View Saved Collections Link');
    await safeReact(viewColsLink, s10.id);
  }
  const fashionSavedRow = s10.findOne((n) => n.name === 'Saved Collection / Fashion Inspiration');
  if (s06) await safeReact(fashionSavedRow, s06.id);

  // Journey C: Create -> Discovery -> Preview / Publish -> Profile
  await safeReact(discoveryOpt, s12.id);
  await safeBack(s12Back);
  await safeReact(s12ViewProfileBtn, s10.id);
  await safeBack(s11CloseBtn);
  await safeBack(s13Back);
  await safeBack(s13Close);
  await safeBack(s13CancelBtn);

  // Set clear Prototype Flow Starting Points on 03 — Screens
  const flows: Array<{ nodeId: string; name: string }> = [];
  if (s01) flows.push({ nodeId: s01.id, name: 'KURIVA Prototype 1 (Start)' });
  if (s02) flows.push({ nodeId: s02.id, name: 'Journey A · Discover & Tap Through' });
  if (s03) flows.push({ nodeId: s03.id, name: 'Journey B · Save for Later' });
  flows.push({ nodeId: s11.id, name: 'Journey C · Create a Discovery' });
  page.flowStartingPoints = flows;

  const allScreenFrames = page.children
    .filter((n): n is FrameNode => n.type === 'FRAME' && /^\d{2}\s*[—-]/.test(n.name))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((f) => f.name);

  return {
    screenAudit: allScreenFrames,
    linksSummary: [
      ['01 — Onboarding', 'Interest chips / Continue', 'Tap', 'Toggle (Change to) / 02 — Home'],
      ['02 — Home', 'Like / Bookmark / Post / Product chip', 'Tap', 'Like toggle / 09 Save Sheet / 03 / 06'],
      ['03 — Post Detail', 'Like / Save / Tag chip / Back', 'Tap', 'Like toggle / 09 Save Sheet / 06 / Back'],
      ['04 — Explore', 'All 5 Category cards', 'Tap', '05 — Category Feed (Fashion template)'],
      ['05 — Category Feed', 'Product card / Shopping tag / Back', 'Tap', '06 — Product Card / Details / Back'],
      ['06 — Product Details', 'View at Atelier Veda (after affiliate label)', 'Tap', '07 — Leaving KURIVA (Move in)'],
      ['06 — Product Details', 'Save product / Bookmark / Back', 'Tap', '09 — Save Sheet / Back'],
      ['07 — Leaving KURIVA', 'Continue / Cancel', 'Tap', '08 — Mock Partner Page / Back'],
      ['08 — Mock Partner Page', '← KURIVA', 'Tap', '06 — Product Card / Details'],
      ['09 — Save Sheet', 'Collection rows / Save / Open Profile', 'Tap', 'Toggle (Change to) / Back / 10 — Profile'],
      ['06 / 07 / 08', 'Report flag icon / button', 'Tap', '13 — Report (Move in)'],
      ['13 — Report', 'Submit report / Cancel / Back', 'Tap', 'Submitted state (Change to) / Back'],
      ['Global Bottom Nav', 'Home / Explore / Profile (Reels disabled)', 'Tap', '02 / 04 / 10 (Dissolve)'],
      ['Global Bottom Nav', 'Create tab', 'Tap', '11 — Create (Move in)'],
      ['11 — Create', '2. Discovery', 'Tap', '12 — Create Discovery'],
      ['12 — Create Discovery', 'Publish Discovery / Done', 'Tap', 'Published state (Change to) / 10 — Profile'],
    ],
  };
}

async function main() {
  const fonts = await resolveInterFonts();
  const pages = await ensurePages();
  const { colors, multiModeSupported } = await ensureTokens();
  await ensureStyles(fonts);

  if (pages['00 — Cover'].children.length === 0) {
    await figma.setCurrentPageAsync(pages['00 — Cover']);
    buildCoverPage(pages['00 — Cover'], fonts, colors);
  }

  if (pages['01 — Foundations'].children.length === 0) {
    await figma.setCurrentPageAsync(pages['01 — Foundations']);
    buildFoundationsPage(pages['01 — Foundations'], fonts, colors, multiModeSupported);
  }
  await figma.setCurrentPageAsync(pages['01 — Foundations']);
  buildContentLibraryReferenceFrame(pages['01 — Foundations'], fonts, colors);

  await figma.setCurrentPageAsync(pages['02 — Components']);
  const lib = await ensureComponents(pages['02 — Components'], fonts, colors);

  await figma.setCurrentPageAsync(pages['03 — Screens']);
  await buildScreensPage(pages['03 — Screens'], fonts, colors, lib);
  const { linksSummary, screenAudit } = await buildScreens10To13(pages['03 — Screens'], fonts, colors, lib);

  await figma.setCurrentPageAsync(pages['04 — Prototype Links']);
  buildPrototypeLinksPage(pages['04 — Prototype Links'], fonts, colors, linksSummary);

  await figma.setCurrentPageAsync(pages['05 — Test Notes']);
  buildTestNotesPage(pages['05 — Test Notes'], fonts, colors, screenAudit);

  await figma.setCurrentPageAsync(pages['03 — Screens']);
  figma.viewport.scrollAndZoomIntoView(pages['03 — Screens'].children);
  figma.notify(`KURIVA Prototype 1 ready! ${screenAudit.length}/13 screens & 4 flow starting points wired.`);
  figma.closePlugin();
}

main().catch((err) => {
  figma.notify(`KURIVA Plugin Error: ${err?.message ?? String(err)}`, { error: true, timeout: 8000 });
  figma.closePlugin();
});
