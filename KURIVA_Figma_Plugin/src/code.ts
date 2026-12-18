import {
  BRAND,
  CATEGORIES_5,
  COLOR_PALETTE,
  FASHION_PRODUCTS,
  FEATURED_PRODUCT_DETAIL,
  HOME_FEED_POSTS,
  OFFICIAL_COLORS,
  SAVE_SHEET_COLLECTIONS,
  SPACING_TOKENS,
  buildLogoSvg,
  iconSvg,
  ICONS,
  FeedPost,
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

interface DarkContext {
  multiModeSupported: boolean;
  colorCollection: VariableCollection;
  darkModeId: string | null;
  darkColors: ColorVarMap;
  /** Maps a light colour-variable id to its semantic token name. */
  tokenByVarId: Record<string, string>;
}

async function ensureTokens(): Promise<{
  colors: ColorVarMap;
  darkColors: ColorVarMap;
  spacing: FloatVarMap;
  multiModeSupported: boolean;
  darkContext: DarkContext;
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

  const tokenByVarId: Record<string, string> = {};
  for (const [name, v] of Object.entries(colors)) tokenByVarId[v.id] = name;

  const darkContext: DarkContext = {
    multiModeSupported,
    colorCollection: colorCol,
    darkModeId: darkModeId ?? null,
    darkColors,
    tokenByVarId,
  };

  return { colors, darkColors, spacing, multiModeSupported, darkContext };
}

/* ------------------------------------------------------------------ */
/* Dark-theme variants (cloned from light frames + token remapping)     */
/* ------------------------------------------------------------------ */

const DARK_ICON_MAP: Record<string, string> = {
  '#14122B': '#F8F8FC',
  '#000000': '#F8F8FC',
  '#52506E': '#BCB9D8',
  '#7E7B99': '#8A87AA',
  '#3A2FD0': '#A69FFF',
  '#D84727': '#FF9880',
  '#137A55': '#5EE0AF',
  '#FF6B4A': '#FF8E73',
};

const DARK_SHAPE_MAP: Record<string, string> = {
  '#3A2FD0': '#5A50EE',
  '#CECCE0': '#3E396E',
  '#E4E3F0': '#2B274F',
};

const DARK_TEXT_MAP: Record<string, string> = {
  '#14122B': '#F8F8FC',
  '#52506E': '#BCB9D8',
  '#7E7B99': '#8A87AA',
  '#3A2FD0': '#A69FFF',
};

function rgbToHex(c: RGB): string {
  const h = (v: number) =>
    Math.round(Math.max(0, Math.min(1, v)) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return `#${h(c.r)}${h(c.g)}${h(c.b)}`;
}

function remapUnboundSolid(paint: SolidPaint, map: Record<string, string>): SolidPaint | null {
  const to = map[rgbToHex(paint.color)];
  if (!to) return null;
  return { ...paint, color: hexToRgb(to) };
}

/**
 * Applies dark-theme colours to a cloned light frame.
 * - Multi-mode collections: explicit "Dark" variable mode makes every bound paint flip automatically.
 * - Starter fallback (1 mode per collection): bound paints are re-pointed to the "Color — Dark" variables.
 * - Unbound solids (icon strokes/fills, legacy hex values) are remapped with the tables above.
 */
function applyDarkToClone(clone: FrameNode, ctx: DarkContext) {
  if (ctx.multiModeSupported && ctx.darkModeId) {
    try {
      clone.setExplicitVariableModeForCollection(ctx.colorCollection, ctx.darkModeId);
    } catch {
      // Older Figma builds: continue with paint remapping only
    }
  }

  const nodes: SceneNode[] = [clone, ...clone.findAll()];
  for (const node of nodes) {
    const isVectorLike =
      node.type === 'VECTOR' ||
      node.type === 'ELLIPSE' ||
      node.type === 'LINE' ||
      node.type === 'STAR' ||
      node.type === 'POLYGON' ||
      node.type === 'BOOLEAN_OPERATION';
    const map = isVectorLike ? DARK_ICON_MAP : node.type === 'TEXT' ? DARK_TEXT_MAP : DARK_SHAPE_MAP;

    for (const key of ['fills', 'strokes'] as const) {
      let paints: readonly Paint[] | null = null;
      try {
        const raw = (node as unknown as Record<string, unknown>)[key];
        if (Array.isArray(raw)) paints = raw as readonly Paint[];
      } catch {
        paints = null;
      }
      if (!paints || paints.length === 0) continue;

      let changed = false;
      const next: Paint[] = [];
      for (const p of paints) {
        if (p.type !== 'SOLID') {
          next.push(p);
          continue;
        }
        const alias = p.boundVariables?.color as VariableAlias | undefined;
        if (alias) {
          if (!ctx.multiModeSupported) {
            const token = ctx.tokenByVarId[alias.id];
            const palette = COLOR_PALETTE as Record<string, { light: string; dark: string } | undefined>;
            const spec = token ? palette[token] : undefined;
            const darkVar = token ? ctx.darkColors[token] : undefined;
            if (spec && darkVar) {
              next.push({
                ...p,
                color: hexToRgb(spec.dark),
                boundVariables: { ...p.boundVariables, color: { type: 'VARIABLE_ALIAS', id: darkVar.id } },
              });
              changed = true;
              continue;
            }
          }
          next.push(p);
          continue;
        }
        const swapped = remapUnboundSolid(p, map);
        if (swapped) {
          next.push(swapped);
          changed = true;
        } else {
          next.push(p);
        }
      }

      if (changed) {
        try {
          (node as unknown as Record<string, unknown>)[key] = next;
        } catch {
          // Instance children cannot always be overridden on Starter plans; skip silently.
        }
      }
    }
  }
}

/**
 * Mirrors prototype reactions from a light source frame onto its dark clone.
 * Clone trees have the same node order as their source, so nodes are paired by
 * traversal index. Every destination that has a dark counterpart is re-pointed
 * to the dark frame; destinations without one stay on the light frame.
 */
async function mirrorReactions(
  source: BaseNode & ChildrenMixin,
  clone: BaseNode & ChildrenMixin,
  destByLightId: Record<string, string>
) {
  const srcNodes: SceneNode[] = [source as unknown as SceneNode, ...source.findAll()];
  const cloneNodes: SceneNode[] = [clone as unknown as SceneNode, ...clone.findAll()];
  const count = Math.min(srcNodes.length, cloneNodes.length);

  for (let i = 0; i < count; i++) {
    const src = srcNodes[i];
    const dst = cloneNodes[i];
    let reactions: readonly Reaction[] | null = null;
    try {
      const raw = (src as unknown as Record<string, unknown>).reactions;
      if (Array.isArray(raw) && raw.length > 0) reactions = raw as readonly Reaction[];
    } catch {
      reactions = null;
    }
    if (!reactions) continue;

    const next: Reaction[] = reactions.map((r) => ({
      ...r,
      actions: (r.actions ?? []).map((a) => {
        if (a.type === 'NODE' && a.destinationId && destByLightId[a.destinationId]) {
          return { ...a, destinationId: destByLightId[a.destinationId] as string };
        }
        return a;
      }),
    }));
    try {
      const target = dst as unknown as { setReactionsAsync?: (r: readonly Reaction[]) => Promise<void> };
      if (target.setReactionsAsync) await target.setReactionsAsync(next);
    } catch {
      // Fallback: leave whatever reactions (if any) the clone inherited.
    }
  }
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
  badge.appendChild(makeText('Prototype 1 · v1.1', fonts.semiBold, 13, '#FFFFFF'));
  topRow.appendChild(badge);
  cover.appendChild(topRow);
  topRow.layoutSizingHorizontal = 'FILL';

  const mid = autoLayout('VERTICAL', { name: 'Title Block', gap: 16 });
  mid.appendChild(makeText('KURIVA — Prototype 1 — Discovery & Affiliate Links', fonts.bold, 40, '#F8F8FC', { lineHeight: 48, wrapWidth: 1000 }));
  mid.appendChild(makeText(BRAND.tagline, fonts.semiBold, 20, '#FF6B4A', { lineHeight: 28 }));
  mid.appendChild(
    makeText(
      'Mobile UI System (390 × 844) · Light Screens 01–11 + Dark Theme variants D01–D08 · Reusable components, Inter typography, Light & Dark tokens and 8px spacing.',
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

interface ComponentLibrary {
  logoFull: ComponentNode;
  logoMark: ComponentNode;
  primaryBtn: ComponentNode;
  secondaryBtn: ComponentNode;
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
  socialPostCard: ComponentNode;
  categoryCard: ComponentNode;
  creatorHeader: ComponentNode;
  businessHeader: ComponentNode;
  saveSheet: ComponentNode;
  reportMenu: ComponentNode;
}

function buildComponentsPage(page: PageNode, fonts: FontMap, colors: ColorVarMap): ComponentLibrary {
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

  placeSection('Buttons', [primaryBtn, secondaryBtn]);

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

  // 5b. Social Post Card (reusable single-column feed post component)
  const socialPostCard = figma.createComponent();
  socialPostCard.name = 'Card / Social Post';
  socialPostCard.layoutMode = 'VERTICAL';
  socialPostCard.primaryAxisSizingMode = 'AUTO';
  socialPostCard.counterAxisSizingMode = 'FIXED';
  socialPostCard.resize(390, 100);
  socialPostCard.fills = [boundPaint('#FFFFFF', colors['bg/surface'])];
  socialPostCard.strokes = [boundPaint('#E4E3F0', colors['border/subtle'])];
  socialPostCard.strokeWeight = 1;
  socialPostCard.strokeTopWeight = 0;
  socialPostCard.strokeLeftWeight = 0;
  socialPostCard.strokeRightWeight = 0;
  socialPostCard.strokeBottomWeight = 1;
  const socialPostSample = buildSocialPostNode(
    HOME_FEED_POSTS[1],
    fonts,
    colors,
    { disclosureCompact } as ComponentLibrary,
    { largePhotoHeight: 240 }
  );
  for (const child of [...socialPostSample.frame.children]) {
    socialPostCard.appendChild(child);
  }
  socialPostSample.frame.remove();
  placeSection('Social Post Card', [socialPostCard]);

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

  return {
    logoFull,
    logoMark,
    primaryBtn,
    secondaryBtn,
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
    socialPostCard,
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
): { frame: FrameNode; productChip?: FrameNode; mediaFrame: FrameNode } {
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
  const likeItem = autoLayout('HORIZONTAL', { gap: 5, counterAlign: 'CENTER' });
  likeItem.appendChild(makeIcon('heart', '#14122B', 20));
  likeItem.appendChild(makeText(post.likes, fonts.semiBold, 12, '#14122B', { colorVar: colors['text/primary'] }));
  leftActs.appendChild(likeItem);

  const commItem = autoLayout('HORIZONTAL', { gap: 5, counterAlign: 'CENTER' });
  commItem.appendChild(makeIcon('comment', '#14122B', 20));
  commItem.appendChild(makeText(post.comments, fonts.semiBold, 12, '#14122B', { colorVar: colors['text/primary'] }));
  leftActs.appendChild(commItem);

  leftActs.appendChild(makeIcon('share', '#14122B', 20));
  actions.appendChild(leftActs);
  actions.appendChild(makeIcon('bookmark', '#14122B', 20));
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

    body.appendChild(lib.disclosureCompact.createInstance());
  }

  card.appendChild(body);
  body.layoutSizingHorizontal = 'FILL';

  return { frame: card, productChip, mediaFrame: media };
}

async function buildScreensPage(
  page: PageNode,
  fonts: FontMap,
  colors: ColorVarMap,
  lib: ComponentLibrary,
  darkCtx: DarkContext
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
  for (const post of HOME_FEED_POSTS) {
    const built = buildSocialPostNode(post, fonts, colors, lib, { largePhotoHeight: 288 });
    s02Scroll.appendChild(built.frame);
    if (post.id === 'post-fashion-shopping') {
      homeShoppingPostTarget = built.frame;
    }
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
  const pdLike = autoLayout('HORIZONTAL', { gap: 6, counterAlign: 'CENTER' });
  pdLike.appendChild(makeIcon('heartFilled', '#FF6B4A', 20));
  pdLike.appendChild(makeText('1,840 likes', fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
  pdLeft.appendChild(pdLike);
  const pdComm = autoLayout('HORIZONTAL', { gap: 6, counterAlign: 'CENTER' });
  pdComm.appendChild(makeIcon('comment', '#14122B', 20));
  pdComm.appendChild(makeText('64 comments', fonts.semiBold, 13, '#14122B', { colorVar: colors['text/primary'] }));
  pdLeft.appendChild(pdComm);
  pdActions.appendChild(pdLeft);

  const pdRight = autoLayout('HORIZONTAL', { gap: 14, counterAlign: 'CENTER' });
  pdRight.appendChild(makeIcon('share', '#14122B', 20));
  pdRight.appendChild(makeIcon('bookmarkFilled', '#3A2FD0', 20));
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

  // Full Affiliate Disclosure
  pdBody.appendChild(lib.disclosureFull.createInstance());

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

  let fashionCatCardInst: InstanceNode | undefined;
  for (const cat of CATEGORIES_5) {
    const card = lib.categoryCard.createInstance();
    card.fills = [gradPaint(cat.gradFrom, cat.gradTo)];
    const props = card.componentProperties;
    const tKey = Object.keys(props).find((k) => k.startsWith('Title'));
    const cKey = Object.keys(props).find((k) => k.startsWith('Count'));
    if (tKey && cKey) card.setProperties({ [tKey]: cat.name, [cKey]: cat.count });
    catGrid.appendChild(card);
    if (cat.id === 'fashion') fashionCatCardInst = card;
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

  // Ordinary non-shopping creator post first
  const fashionOrdinary: FeedPost = {
    id: 'fashion-ordinary',
    authorName: 'Rahul Verma',
    authorHandle: '@rahulwears',
    authorInitials: 'RV',
    authorType: 'Creator',
    verified: false,
    category: 'Fashion',
    time: '4h',
    caption:
      'Three ways to layer an unbleached cotton overshirt for humid evenings — using pieces already in your wardrobe, zero links.',
    likes: '742',
    comments: '29',
    photoLabel: 'Non-Shopping Creator Post · Everyday Styling Notes',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
    isShopping: false,
  };
  s05Scroll.appendChild(buildSocialPostNode(fashionOrdinary, fonts, colors, lib, { largePhotoHeight: 200 }).frame);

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
  const s06ReportIconBtn = autoLayout('HORIZONTAL', {
    name: 'Report Listing Icon',
    padding: 6,
    radius: 999,
    fill: [boundPaint('#FFF0EC', colors['bg/coralSoft'])],
  });
  s06ReportIconBtn.appendChild(makeIcon('flag', '#D84727', 16));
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

  const s07Badge = autoLayout('HORIZONTAL', {
    gap: 6,
    padding: [6, 12, 6, 12],
    radius: 999,
    counterAlign: 'CENTER',
    fill: [boundPaint('#FFF0EC', colors['bg/coralSoft'])],
  });
  s07Badge.appendChild(makeIcon('arrowUpRight', '#D84727', 14));
  s07Badge.appendChild(makeText('Leaving KURIVA', fonts.semiBold, 12, '#D84727', { colorVar: colors['text/coral'] }));
  s07Modal.appendChild(s07Badge);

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

  const backToKurivaPill = autoLayout('HORIZONTAL', {
    name: 'Back to KURIVA',
    padding: [6, 10, 6, 10],
    radius: 999,
    fill: [solid('#3A2FD0')],
  });
  backToKurivaPill.appendChild(makeText('← KURIVA', fonts.semiBold, 11, '#FFFFFF'));
  mockBanner.appendChild(backToKurivaPill);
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

  // Selectable Collections: Fashion Inspiration, Travel Wishlist, Tech Discoveries
  for (const col of SAVE_SHEET_COLLECTIONS) {
    const cRow = autoLayout('HORIZONTAL', {
      name: `Collection / ${col.name}`,
      padding: 12,
      radius: 12,
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
      fill: [boundPaint(col.selected ? '#F8F8FC' : '#FFFFFF', col.selected ? colors['bg/canvas'] : colors['bg/surface'])],
      stroke: [boundPaint(col.selected ? '#3A2FD0' : '#E4E3F0', col.selected ? colors['primary/default'] : colors['border/subtle'])],
      strokeWeight: col.selected ? 1.5 : 1,
    });
    const cLeft = autoLayout('VERTICAL', { gap: 2 });
    cLeft.appendChild(makeText(col.name, fonts.semiBold, 14, '#14122B', { colorVar: colors['text/primary'] }));
    cLeft.appendChild(makeText(`${col.category} · ${col.count}`, fonts.regular, 11, '#7E7B99', { colorVar: colors['text/tertiary'] }));
    cRow.appendChild(cLeft);

    const checkCircle = autoLayout('HORIZONTAL', {
      align: 'CENTER',
      counterAlign: 'CENTER',
      radius: 999,
      fill: col.selected ? [solid('#3A2FD0')] : [],
      stroke: col.selected ? undefined : [solid('#CECCE0')],
    });
    checkCircle.resize(24, 24);
    checkCircle.primaryAxisSizingMode = 'FIXED';
    checkCircle.counterAxisSizingMode = 'FIXED';
    if (col.selected) checkCircle.appendChild(makeIcon('check', '#FFFFFF', 14));
    cRow.appendChild(checkCircle);
    s09Sheet.appendChild(cRow);
    cRow.layoutSizingHorizontal = 'FILL';
  }

  const s09SaveBtn = lib.primaryBtn.createInstance();
  const s9Key = Object.keys(s09SaveBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (s9Key) s09SaveBtn.setProperties({ [s9Key]: 'Save to Fashion Inspiration' });
  s09Sheet.appendChild(s09SaveBtn);
  s09SaveBtn.layoutSizingHorizontal = 'FILL';

  s09Wrap.appendChild(s09Sheet);
  s09Sheet.layoutSizingHorizontal = 'FILL';

  // ===========================================================================
  // SCREEN 10 — REPORT LISTING (390 × 844 Overlay-style Bottom Sheet)
  // ===========================================================================
  const s10 = makeScreenFrame('10 — Report Listing', 9, '#14122B', colors['brand/navy']);
  const s10Wrap = autoLayout('VERTICAL', {
    name: 'Report Sheet Backdrop',
    align: 'MAX',
    fill: [solid('#14122B', 0.72)],
  });
  s10Wrap.resize(screenW, screenH);
  s10Wrap.primaryAxisSizingMode = 'FIXED';
  s10Wrap.counterAxisSizingMode = 'FIXED';
  s10.appendChild(s10Wrap);

  const s10TopContext = autoLayout('VERTICAL', { padding: [48, 24, 16, 24], gap: 6 });
  s10TopContext.appendChild(makeText('Dimmed Product Details behind report menu', fonts.medium, 12, '#BCB9D8'));
  s10TopContext.appendChild(makeText(`${prod.title} · ${prod.partnerName}`, fonts.semiBold, 13, '#F8F8FC'));
  s10Wrap.appendChild(s10TopContext);
  s10TopContext.layoutSizingHorizontal = 'FILL';
  s10TopContext.layoutSizingVertical = 'FILL';

  const s10Sheet = autoLayout('VERTICAL', {
    name: 'Report Bottom Sheet',
    gap: 12,
    padding: [12, 24, 28, 24],
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
  });
  s10Sheet.resize(screenW, 100);
  s10Sheet.counterAxisSizingMode = 'FIXED';
  s10Sheet.topLeftRadius = 24;
  s10Sheet.topRightRadius = 24;

  const s10HandleRow = autoLayout('HORIZONTAL', { align: 'CENTER' });
  const s10Handle = figma.createRectangle();
  s10Handle.name = 'Sheet Handle';
  s10Handle.resize(40, 4);
  s10Handle.cornerRadius = 999;
  s10Handle.fills = [boundPaint('#CECCE0', colors['border/strong'])];
  s10HandleRow.appendChild(s10Handle);
  s10Sheet.appendChild(s10HandleRow);
  s10HandleRow.layoutSizingHorizontal = 'FILL';

  const s10Hdr = autoLayout('HORIZONTAL', { align: 'SPACE_BETWEEN', counterAlign: 'CENTER' });
  s10Hdr.appendChild(makeText('Report this listing', fonts.bold, 18, '#14122B', { colorVar: colors['text/primary'] }));
  const s10CloseBtn = autoLayout('HORIZONTAL', {
    name: 'Report Close',
    padding: 6,
    radius: 999,
    fill: [boundPaint('#EFEFF7', colors['bg/muted'])],
  });
  s10CloseBtn.appendChild(makeIcon('close', '#14122B', 16));
  s10Hdr.appendChild(s10CloseBtn);
  s10Sheet.appendChild(s10Hdr);
  s10Hdr.layoutSizingHorizontal = 'FILL';

  s10Sheet.appendChild(
    makeText('Help us keep KURIVA safe. Choose the reason that best describes the problem with this listing.', fonts.regular, 13, '#52506E', {
      colorVar: colors['text/secondary'],
      lineHeight: 19,
      wrapWidth: 342,
    })
  );

  const s10Context = autoLayout('HORIZONTAL', {
    name: 'Reported Listing Context',
    gap: 10,
    padding: 10,
    radius: 12,
    counterAlign: 'CENTER',
    fill: [boundPaint('#F8F8FC', colors['bg/canvas'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  s10Context.appendChild(makeIcon('flag', '#D84727', 16));
  const s10ContextTxt = makeText(`${prod.title} · ${prod.partnerName}`, fonts.semiBold, 12, '#14122B', {
    colorVar: colors['text/primary'],
  });
  s10ContextTxt.layoutSizingHorizontal = 'FILL';
  s10Context.appendChild(s10ContextTxt);
  s10Sheet.appendChild(s10Context);
  s10Context.layoutSizingHorizontal = 'FILL';

  const reportReasons = [
    'Misleading or inaccurate listing',
    'Spam or repetitive content',
    'Undisclosed affiliate link',
    'Unsafe or counterfeit product',
    'Something else',
  ];
  for (const [idx, reason] of reportReasons.entries()) {
    const selected = idx === 0;
    const row = autoLayout('HORIZONTAL', {
      name: `Reason / ${reason}`,
      gap: 10,
      padding: [10, 12, 10, 12],
      radius: 12,
      counterAlign: 'CENTER',
      fill: [selected ? boundPaint('#ECEAFF', colors['bg/indigoSoft']) : boundPaint('#FFFFFF', colors['bg/surface'])],
      stroke: [selected ? boundPaint('#3A2FD0', colors['primary/default']) : boundPaint('#E4E3F0', colors['border/subtle'])],
      strokeWeight: selected ? 1.5 : 1,
    });
    const radio = autoLayout('HORIZONTAL', {
      name: 'Radio',
      align: 'CENTER',
      counterAlign: 'CENTER',
      radius: 999,
      fill: selected ? [boundPaint('#3A2FD0', colors['primary/default'])] : [],
      stroke: selected ? undefined : [boundPaint('#CECCE0', colors['border/strong'])],
    });
    radio.resize(20, 20);
    radio.primaryAxisSizingMode = 'FIXED';
    radio.counterAxisSizingMode = 'FIXED';
    if (selected) radio.appendChild(makeIcon('check', '#FFFFFF', 12));
    row.appendChild(radio);
    row.appendChild(
      makeText(reason, selected ? fonts.semiBold : fonts.medium, 13, '#14122B', { colorVar: colors['text/primary'] })
    );
    s10Sheet.appendChild(row);
    row.layoutSizingHorizontal = 'FILL';
  }

  const s10SubmitBtn = lib.primaryBtn.createInstance();
  s10SubmitBtn.name = 'Submit Report Button';
  const s10SubmitKey = Object.keys(s10SubmitBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (s10SubmitKey) s10SubmitBtn.setProperties({ [s10SubmitKey]: 'Submit report' });
  s10Sheet.appendChild(s10SubmitBtn);
  s10SubmitBtn.layoutSizingHorizontal = 'FILL';

  const s10CancelBtn = lib.secondaryBtn.createInstance();
  s10CancelBtn.name = 'Cancel Report Button';
  const s10CancelKey = Object.keys(s10CancelBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (s10CancelKey) s10CancelBtn.setProperties({ [s10CancelKey]: 'Cancel' });
  s10Sheet.appendChild(s10CancelBtn);
  s10CancelBtn.layoutSizingHorizontal = 'FILL';

  s10Wrap.appendChild(s10Sheet);
  s10Sheet.layoutSizingHorizontal = 'FILL';

  // ===========================================================================
  // SCREEN 11 — REPORT RECEIVED (390 × 844 Confirmation)
  // ===========================================================================
  const s11 = makeScreenFrame('11 — Report Received', 10);
  const s11Col = autoLayout('VERTICAL', {
    name: 'Report Received Content',
    gap: 0,
    padding: [0, 24, 32, 24],
    align: 'SPACE_BETWEEN',
  });
  s11Col.resize(screenW, screenH);
  s11Col.primaryAxisSizingMode = 'FIXED';
  s11Col.counterAxisSizingMode = 'FIXED';
  s11.appendChild(s11Col);
  s11Col.appendChild(makeStatusBar(fonts, colors));

  const s11Mid = autoLayout('VERTICAL', {
    name: 'Confirmation Body',
    gap: 16,
    counterAlign: 'CENTER',
    padding: [8, 0, 0, 0],
  });
  const s11Icon = autoLayout('HORIZONTAL', {
    name: 'Success Icon',
    align: 'CENTER',
    counterAlign: 'CENTER',
    radius: 999,
    fill: [boundPaint('#E7F6EF', colors['bg/successSoft'])],
  });
  s11Icon.resize(88, 88);
  s11Icon.primaryAxisSizingMode = 'FIXED';
  s11Icon.counterAxisSizingMode = 'FIXED';
  s11Icon.appendChild(makeIcon('shieldCheck', '#137A55', 38));
  s11Mid.appendChild(s11Icon);
  s11Mid.appendChild(
    makeText('Report received', fonts.bold, 24, '#14122B', { colorVar: colors['text/primary'], lineHeight: 30 })
  );
  s11Mid.appendChild(
    makeText(
      `Thanks for flagging this listing. Our Trust & Safety team will review ${prod.title} and take action if it breaks our guidelines.`,
      fonts.regular,
      14,
      '#52506E',
      { colorVar: colors['text/secondary'], lineHeight: 21, align: 'CENTER', wrapWidth: 310 }
    )
  );

  const s11Card = autoLayout('VERTICAL', {
    name: 'Report Summary',
    gap: 0,
    padding: 16,
    radius: 16,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  s11Card.resize(342, 100);
  s11Card.counterAxisSizingMode = 'FIXED';
  const reportSummaryRows: Array<[string, string]> = [
    ['Reported listing', prod.title],
    ['Partner', prod.partnerName],
    ['Reason', reportReasons[0]],
    ['Reference', 'KRV-4821'],
  ];
  for (const [idx, [rowKey, rowVal]] of reportSummaryRows.entries()) {
    if (idx > 0) {
      const divider = figma.createRectangle();
      divider.name = 'Divider';
      divider.resize(310, 1);
      divider.fills = [boundPaint('#E4E3F0', colors['border/subtle'])];
      s11Card.appendChild(divider);
      divider.layoutSizingHorizontal = 'FILL';
    }
    const row = autoLayout('HORIZONTAL', {
      padding: [10, 0, 10, 0],
      align: 'SPACE_BETWEEN',
      counterAlign: 'CENTER',
    });
    row.appendChild(makeText(rowKey, fonts.regular, 12, '#52506E', { colorVar: colors['text/secondary'] }));
    row.appendChild(makeText(rowVal, fonts.semiBold, 12, '#14122B', { colorVar: colors['text/primary'] }));
    s11Card.appendChild(row);
    row.layoutSizingHorizontal = 'FILL';
  }
  s11Mid.appendChild(s11Card);
  s11Card.layoutSizingHorizontal = 'FILL';

  s11Mid.appendChild(
    makeText('We usually respond within 2 business days. Your report stays private.', fonts.regular, 11, '#7E7B99', {
      colorVar: colors['text/tertiary'],
      lineHeight: 16,
      align: 'CENTER',
      wrapWidth: 300,
    })
  );
  s11Col.appendChild(s11Mid);
  s11Mid.layoutSizingHorizontal = 'FILL';

  const s11Footer = autoLayout('VERTICAL', { name: 'Confirmation Actions', gap: 10 });
  const s11BackBtn = lib.primaryBtn.createInstance();
  s11BackBtn.name = 'Back to Listing Button';
  const s11BackKey = Object.keys(s11BackBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (s11BackKey) s11BackBtn.setProperties({ [s11BackKey]: 'Back to listing' });
  s11Footer.appendChild(s11BackBtn);
  s11BackBtn.layoutSizingHorizontal = 'FILL';

  const s11HomeBtn = lib.secondaryBtn.createInstance();
  s11HomeBtn.name = 'Return Home Button';
  const s11HomeKey = Object.keys(s11HomeBtn.componentProperties).find((k) => k.startsWith('Label'));
  if (s11HomeKey) s11HomeBtn.setProperties({ [s11HomeKey]: 'Return to Home' });
  s11Footer.appendChild(s11HomeBtn);
  s11HomeBtn.layoutSizingHorizontal = 'FILL';

  s11Col.appendChild(s11Footer);
  s11Footer.layoutSizingHorizontal = 'FILL';

  // ===========================================================================
  // Prototype Reactions (light screens 01–11; dark variants mirror them below)
  // ===========================================================================
  const navTo = (destId: string): Reaction[] => [
    {
      trigger: { type: 'ON_CLICK' as const },
      actions: [
        {
          type: 'NODE' as const,
          destinationId: destId,
          navigation: 'NAVIGATE' as const,
          transition: { type: 'SMART_ANIMATE' as const, easing: { type: 'EASE_OUT' as const }, duration: 0.25 },
          preserveScrollPosition: false,
        },
      ],
    },
  ];

  const safeReact = async (node: SceneNode | null | undefined, destId: string) => {
    if (!node || !('setReactionsAsync' in node)) return;
    try {
      await node.setReactionsAsync(navTo(destId));
    } catch {
      // Fallback if node does not accept reactions
    }
  };

  // Flows 01 -> 05
  await safeReact(continueBtn, s02.id);
  await safeReact(homeShoppingPostTarget, s03.id);
  await safeReact(pdBack, s02.id);
  await safeReact(fashionCatCardInst, s05.id);
  await safeReact(cfTitleRow, s04.id);

  // Flows 03 / 05 -> 06 -> 07 -> 08 & 06 <-> 09
  await safeReact(pdTagChip, s06.id);
  await safeReact(firstFashionProductCard, s06.id);
  await safeReact(s05ShoppingPost.productChip, s06.id);
  await safeReact(s06Back, s05.id);
  await safeReact(viewAtPartnerBtn, s07.id);
  await safeReact(saveProductBtn, s09.id);
  await safeReact(s06TopSaveBtn, s09.id);
  await safeReact(s07ContinueBtn, s08.id);
  await safeReact(s07CancelBtn, s06.id);
  await safeReact(backToKurivaPill, s06.id);
  await safeReact(s09CloseBtn, s06.id);
  await safeReact(s09SaveBtn, s06.id);

  // Report flow: Screen 06 → 10 (Report Listing overlay) → 11 (Report Received)
  await safeReact(s06ReportIconBtn, s10.id);
  await safeReact(reportTextBtn, s10.id);
  await safeReact(s10CloseBtn, s06.id);
  await safeReact(s10CancelBtn, s06.id);
  await safeReact(s10SubmitBtn, s11.id);
  await safeReact(s11BackBtn, s06.id);
  await safeReact(s11HomeBtn, s02.id);

  // Wire bottom nav Explore & Home tabs on Screens 02–06
  for (const nav of [s02Nav, s03Nav, s04Nav, s05Nav, s06Nav]) {
    const homeTab = nav.findOne((n) => n.name === 'Tab / Home');
    const expTab = nav.findOne((n) => n.name === 'Tab / Explore');
    await safeReact(homeTab, s02.id);
    await safeReact(expTab, s04.id);
  }

  // ===========================================================================
  // Dark Theme Variants — D01–D08
  // Cloned AFTER reactions are wired so each clone inherits the light links;
  // reactions are then re-pointed to dark destinations where one exists.
  // ===========================================================================
  const darkRowY = 80 + screenH + 180;
  const darkSpecs: Array<{ name: string; source: FrameNode }> = [
    { name: 'D01 — Home · Dark', source: s02 },
    { name: 'D02 — Explore · Dark', source: s04 },
    { name: 'D03 — Category Feed · Dark', source: s05 },
    { name: 'D04 — Product Details · Dark', source: s06 },
    { name: 'D05 — Leaving KURIVA · Dark', source: s07 },
    { name: 'D06 — Save Sheet · Dark', source: s09 },
    { name: 'D07 — Report Listing · Dark', source: s10 },
    { name: 'D08 — Report Received · Dark', source: s11 },
  ];
  const darkClones = darkSpecs.map((spec, i) => {
    let clone: FrameNode;
    try {
      clone = spec.source.clone();
    } catch {
      clone = spec.source; // extremely defensive: never leave a dangling reference
    }
    clone.name = spec.name;
    page.appendChild(clone);
    clone.x = 40 + i * (screenW + gap);
    clone.y = darkRowY;
    if (clone !== spec.source) applyDarkToClone(clone, darkCtx);
    return { source: spec.source, clone };
  });
  const darkDestByLightId: Record<string, string> = {};
  for (const { source, clone } of darkClones) darkDestByLightId[source.id] = clone.id;
  for (const { clone, source } of darkClones) {
    if (clone !== source) await mirrorReactions(source, clone, darkDestByLightId);
  }

  const lightRowLabel = makeText('Light theme · Screens 01–11', fonts.bold, 18, '#14122B', {
    colorVar: colors['text/primary'],
  });
  lightRowLabel.x = 40;
  lightRowLabel.y = 28;
  page.appendChild(lightRowLabel);
  const darkRowLabel = makeText('Dark theme · D01–D08 · dark tokens applied, prototype links mirrored', fonts.bold, 18, '#14122B', {
    colorVar: colors['text/primary'],
  });
  darkRowLabel.x = 40;
  darkRowLabel.y = darkRowY - 44;
  page.appendChild(darkRowLabel);

  return {
    linksSummary: [
      ['01 — Onboarding', 'Continue button', 'Tap', '02 — Home'],
      ['02 — Home', 'Fashion shopping post', 'Tap', '03 — Post Detail'],
      ['03 — Post Detail', 'Back arrow / Post header', 'Tap', '02 — Home'],
      ['03 — Post Detail', 'Product tag chip', 'Tap', '06 — Product Card / Details'],
      ['04 — Explore', 'Category card · Fashion', 'Tap', '05 — Category Feed (Fashion)'],
      ['05 — Category Feed', 'Back arrow', 'Tap', '04 — Explore'],
      ['05 — Category Feed', 'Product card / Shopping tag', 'Tap', '06 — Product Card / Details'],
      ['06 — Product Details', 'View at Atelier Veda (after affiliate label)', 'Tap', '07 — Leaving KURIVA'],
      ['06 — Product Details', 'Save product / Bookmark icon', 'Tap', '09 — Save Sheet'],
      ['06 — Product Details', 'Flag icon / Report listing button', 'Tap', '10 — Report Listing'],
      ['07 — Leaving KURIVA', 'Continue', 'Tap', '08 — Mock Partner Page'],
      ['07 — Leaving KURIVA', 'Cancel', 'Tap', '06 — Product Card / Details'],
      ['08 — Mock Partner Page', '← KURIVA', 'Tap', '06 — Product Card / Details'],
      ['09 — Save Sheet', 'Save / Close', 'Tap', '06 — Product Card / Details'],
      ['10 — Report Listing', 'Submit report', 'Tap', '11 — Report Received'],
      ['10 — Report Listing', 'Cancel / Close', 'Tap', '06 — Product Card / Details'],
      ['11 — Report Received', 'Back to listing', 'Tap', '06 — Product Card / Details'],
      ['11 — Report Received', 'Return to Home', 'Tap', '02 — Home'],
      ['02–06 (bottom nav)', 'Home / Explore tabs', 'Tap', '02 — Home / 04 — Explore (Reels, Create, Profile inactive)'],
      ['D01–D08 (dark variants)', 'Same controls as their light screens', 'Tap', 'Mirrored dark destinations (or light where no dark variant exists)'],
    ],
  };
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
  lf.appendChild(makeText('04 — Prototype Links (Screens 01–11 + Dark D01–D08)', fonts.bold, 24, '#14122B', { colorVar: colors['text/primary'] }));
  lf.appendChild(
    makeText(
      'All primary flows are wired with Smart Animate (250ms) inside 03 — Screens. Dark variants D01–D08 mirror the same links: destinations with a dark variant point to the dark frame, destinations without one fall back to the light frame. Reels, Create and Profile tabs are intentionally inactive; Reels is labelled Coming Soon (prototype scope).',
      fonts.regular,
      13,
      '#52506E',
      { colorVar: colors['text/secondary'], wrapWidth: 900, lineHeight: 19 }
    )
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

function buildTestNotesPage(notesPage: PageNode, fonts: FontMap, colors: ColorVarMap) {
  clearGeneratedFrames(notesPage);
  const nf = autoLayout('VERTICAL', {
    name: '05 — Test Notes & Consistency Checklist',
    gap: 16,
    padding: 40,
    radius: 20,
    fill: [boundPaint('#FFFFFF', colors['bg/surface'])],
    stroke: [boundPaint('#E4E3F0', colors['border/subtle'])],
  });
  nf.resize(980, 100);
  nf.counterAxisSizingMode = 'FIXED';
  nf.appendChild(makeText('05 — Test Notes & Prototype 1 Rules', fonts.bold, 24, '#14122B', { colorVar: colors['text/primary'] }));
  const notes = [
    '• Equal 5-category representation: Fashion, Travel, Food, Lifestyle, Technology appear equally in Onboarding, Home feed, and Explore grid.',
    '• Home feed authenticity: Single-column Instagram-style feed mixes ordinary inspirational posts and selective shopping posts — never a product catalogue or category grid.',
    '• Affiliate trust rule 1: Affiliate Link disclosure always appears BEFORE the external "View at Atelier Veda" button on Screen 06.',
    '• Affiliate trust rule 2: Demo verification badges explicitly state "Demo partner (prototype)" so they never imply real-world verification.',
    '• Affiliate trust rule 3: Screen 07 (Leaving KURIVA) is always shown before Screen 08 (MOCK PARTNER SITE), with destination URL clearly identified.',
    '• Report & safety: Accessible Report Listing flag icon & button on Screen 06 lead to Screen 10 (Report Listing: reason list, Submit / Cancel) and Screen 11 (Report Received: reference KRV-4821, Back to listing / Return to Home). Screen 08 is clearly marked MOCK PARTNER SITE with no real checkout/payment.',
    '• Consistent 5-tab navigation: Home, Reels (disabled + Coming Soon), Create, Explore, Profile across Screens 02–06. Only Home and Explore are wired in Prototype 1.',
    '• Dark theme: D01–D08 mirror light Screens 02, 04, 05, 06, 07, 09, 10 and 11. Colours use the Dark column of the semantic tokens (real variable mode when the plan supports multiple modes, otherwise a separate "Color — Dark" collection). Links on dark frames are re-pointed to dark destinations where one exists; Post Detail, Mock Partner Page and Onboarding have no dark variant in Prototype 1 and fall back to their light frames.',
    '• Component inventory (02 — Components): Button / Primary, Button / Secondary, Card / Social Post, Card / Product, Header / Creator Profile, Header / Business Profile, Card / Category, Input / Search Bar, Nav / Bottom 5-Tab, Badge / Affiliate Disclosure, Badge / Verified Partner, Sheet / Save Collection, Menu / Report Listing (+ Logo, Chip / Interest and supporting variants).',
    '• Test checklist: (1) 01 Continue → 02 Home. (2) 02 fashion post → 03 Post Detail → product tag → 06 Product Details. (3) 04 Explore → Fashion card → 05 Category Feed → product card → 06. (4) 06 shows affiliate disclosure above "View at Atelier Veda" → 07 Leaving KURIVA → Continue → 08 Mock Partner Page → "← KURIVA" returns to 06. (5) 06 Save product / bookmark → 09 Save Sheet → Save or Close returns to 06. (6) 06 flag icon or Report listing → 10 Report Listing → Submit report → 11 Report Received → Back to listing (06) / Return to Home (02). (7) Bottom nav Home / Explore works on 02–06. (8) Repeat on D01–D08 and confirm dark surfaces, text contrast and mirrored links.',
    '• Out of scope for Prototype 1: Reels/Create/Profile content, real search, real auth, real checkout/payment, real partner handoff, live reporting backend.',
  ];
  for (const n of notes) {
    nf.appendChild(makeText(n, fonts.regular, 14, '#14122B', { colorVar: colors['text/primary'], lineHeight: 20, wrapWidth: 900 }));
  }
  notesPage.appendChild(nf);
}

async function main() {
  const fonts = await resolveInterFonts();
  const pages = await ensurePages();
  const { colors, multiModeSupported, darkContext } = await ensureTokens();
  await ensureStyles(fonts);

  await figma.setCurrentPageAsync(pages['00 — Cover']);
  buildCoverPage(pages['00 — Cover'], fonts, colors);

  await figma.setCurrentPageAsync(pages['01 — Foundations']);
  buildFoundationsPage(pages['01 — Foundations'], fonts, colors, multiModeSupported);

  await figma.setCurrentPageAsync(pages['02 — Components']);
  const lib = buildComponentsPage(pages['02 — Components'], fonts, colors);

  await figma.setCurrentPageAsync(pages['03 — Screens']);
  const { linksSummary } = await buildScreensPage(pages['03 — Screens'], fonts, colors, lib, darkContext);

  await figma.setCurrentPageAsync(pages['04 — Prototype Links']);
  buildPrototypeLinksPage(pages['04 — Prototype Links'], fonts, colors, linksSummary);

  await figma.setCurrentPageAsync(pages['05 — Test Notes']);
  buildTestNotesPage(pages['05 — Test Notes'], fonts, colors);

  await figma.setCurrentPageAsync(pages['03 — Screens']);
  figma.viewport.scrollAndZoomIntoView(pages['03 — Screens'].children);
  figma.notify('KURIVA Prototype 1 created: Foundations, 13+ Components, Screens 01–11 + Dark D01–D08.');
  figma.closePlugin();
}

main().catch((err) => {
  figma.notify(`KURIVA Plugin Error: ${err?.message ?? String(err)}`, { error: true, timeout: 8000 });
  figma.closePlugin();
});
