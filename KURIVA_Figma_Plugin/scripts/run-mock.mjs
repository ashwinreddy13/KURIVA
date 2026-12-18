// Runtime verification for KURIVA_Figma_Plugin/code.js
// Executes the bundled plugin against an in-memory mock of the Figma Plugin API
// (dynamic-page async APIs) and asserts the generated design structure.
//
// Usage: node scripts/run-mock.mjs            (multi-mode tokens)
//        MOCK_SINGLE_MODE=1 node scripts/run-mock.mjs  (Starter fallback path)

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pluginDir = path.resolve(__dirname, '..');
const codePath = path.join(pluginDir, 'code.js');
const singleMode = process.env.MOCK_SINGLE_MODE === '1';

/* ------------------------------------------------------------------ */
/* Mock Figma API                                                      */
/* ------------------------------------------------------------------ */

function createMock() {
  const mock = {
    nextId: 0,
    nextModeId: 0,
    nextPropId: 0,
    notifications: [],
    closed: false,
    loadedFonts: [],
    scrolledNodes: 0,
    collections: [],
    variables: [],
    textStyles: [],
    effectStyles: [],
    currentPage: null,
  };

  const makeId = (prefix) => `${prefix}:${++mock.nextId}`;

  class MockNode {
    constructor(type) {
      this.type = type;
      this.id = makeId(type);
      this.name = type;
      this.children = [];
      this.parent = null;
      this.x = 0;
      this.y = 0;
      this.width = 100;
      this.height = 100;
      this.fills = [];
      this.strokes = [];
      this.effects = [];
      this.opacity = 1;
      this.visible = true;
      this.cornerRadius = 0;
      this.clipsContent = true;
      this.layoutMode = 'NONE';
      this.primaryAxisSizingMode = 'AUTO';
      this.counterAxisSizingMode = 'AUTO';
      this.primaryAxisAlignItems = 'MIN';
      this.counterAxisAlignItems = 'MIN';
      this.itemSpacing = 0;
      this.paddingTop = 0;
      this.paddingRight = 0;
      this.paddingBottom = 0;
      this.paddingLeft = 0;
      this.strokeWeight = 0;
      this.strokeTopWeight = 0;
      this.strokeRightWeight = 0;
      this.strokeBottomWeight = 0;
      this.strokeLeftWeight = 0;
      this.topLeftRadius = 0;
      this.topRightRadius = 0;
      this.bottomLeftRadius = 0;
      this.bottomRightRadius = 0;
      this._reactions = undefined;
      this._variableModeOverrides = undefined;
      this._defs = {};
      this._propValues = {};
      this._defsWithMeta = undefined;
    }

    get reactions() {
      return this._reactions;
    }

    async setReactionsAsync(reactions) {
      if (!Array.isArray(reactions)) throw new Error('setReactionsAsync expects an array');
      this._reactions = reactions.map((r) => ({
        trigger: { ...r.trigger },
        actions: (r.actions ?? []).map((a) => ({ ...a })),
      }));
    }

    setExplicitVariableModeForCollection(collection, modeId) {
      if (singleMode) throw new Error('Mock: explicit variable modes unsupported in single-mode');
      this._variableModeOverrides = { ...(this._variableModeOverrides || {}), [collection.id]: modeId };
    }

    resize(w, h) {
      this.width = w;
      this.height = h;
    }

    resizeWithoutConstraints(w, h) {
      this.resize(w, h);
    }

    appendChild(child) {
      if (!child) throw new Error('appendChild: child is null/undefined');
      if (child.parent) child.parent.removeChild(child);
      child.parent = this;
      this.children.push(child);
    }

    removeChild(child) {
      const i = this.children.indexOf(child);
      if (i >= 0) this.children.splice(i, 1);
      child.parent = null;
    }

    remove() {
      if (this.parent) this.parent.removeChild(this);
    }

    findAll(predicate) {
      const out = [];
      const walk = (n) => {
        for (const c of n.children) {
          if (!predicate || predicate(c)) out.push(c);
          walk(c);
        }
      };
      walk(this);
      return out;
    }

    findOne(predicate) {
      return this.findAll(predicate)[0] ?? null;
    }

    clone() {
      return cloneNode(this);
    }

    // Component property handling (shared by COMPONENT, COMPONENT_SET, INSTANCE)
    addComponentProperty(name, type, defaultValue) {
      const key = `${name}#${++mock.nextPropId}:${mock.nextPropId}`;
      if (!this._defs) this._defs = {};
      this._defs[key] = { name, type };
      if (!this._propValues) this._propValues = {};
      this._propValues[key] = defaultValue;
      return key;
    }

    get componentProperties() {
      const out = {};
      const defs = this._defs || {};
      const values = this._propValues || {};
      for (const key of Object.keys(values)) {
        out[key] = { type: defs[key]?.type ?? 'TEXT', value: values[key], defaultValue: values[key] };
      }
      return out;
    }

    setProperties(patch) {
      if (!this._propValues) this._propValues = {};
      for (const [key, value] of Object.entries(patch)) {
        if (!(key in this._propValues)) {
          throw new Error(`setProperties: unknown property ${key} on ${this.name}`);
        }
        this._propValues[key] = value;
        // Push text values into descendants that reference this property.
        for (const d of this.findAll((n) => n.componentPropertyReferences && n.componentPropertyReferences.characters === key)) {
          d.characters = value;
        }
      }
    }

    createInstance() {
      if (this.type !== 'COMPONENT') throw new Error(`createInstance only valid on COMPONENT, got ${this.type}`);
      const inst = new MockNode('INSTANCE');
      inst.name = this.name;
      inst.width = this.width;
      inst.height = this.height;
      inst.fills = JSON.parse(JSON.stringify(this.fills));
      inst.strokes = JSON.parse(JSON.stringify(this.strokes));
      inst.layoutMode = this.layoutMode;
      inst._mainComponentId = this.id;
      inst._defs = this._defs;
      inst._propValues = { ...this._propValues };
      for (const c of this.children) {
        const cc = cloneNode(c);
        cc.parent = inst;
        inst.children.push(cc);
      }
      return inst;
    }
  }

  function cloneNode(node) {
    const copy = new MockNode(node.type);
    for (const key of Object.keys(node)) {
      if (key === '_mock' || key === 'children' || key === 'parent' || key === 'id' || key === 'type') continue;
      if (key === '_reactions') {
        if (node._reactions) copy._reactions = JSON.parse(JSON.stringify(node._reactions));
        continue;
      }
      if (key === '_variableModeOverrides') {
        if (node._variableModeOverrides) copy._variableModeOverrides = { ...node._variableModeOverrides };
        continue;
      }
      if (key === '_defs') continue; // definitions are shared, never deep-cloned
      const v = node[key];
      copy[key] = v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v;
    }
    if (node._propValues) copy._propValues = { ...node._propValues };
    if (node._defs) copy._defs = node._defs;
    for (const c of node.children) {
      const cc = cloneNode(c);
      cc.parent = copy;
      copy.children.push(cc);
    }
    return copy;
  }

  const root = new MockNode('DOCUMENT');
  root.name = 'Document';

  const page1 = new MockNode('PAGE');
  page1.name = 'Page 1';
  page1.parent = root;
  root.children.push(page1);
  mock.currentPage = page1;

  const attach = (node) => {
    if (mock.currentPage) {
      node.parent = mock.currentPage;
      mock.currentPage.children.push(node);
    }
    return node;
  };

  const register = (node) => {
    mock.created.push(node);
    return node;
  };
  mock.created = [];

  const parseSvgPaint = (svg) => {
    const paint = [];
    const strokeMatch = /stroke="(#[0-9A-Fa-f]{6})"/.exec(svg);
    if (strokeMatch) {
      const hex = strokeMatch[1];
      paint.push({
        type: 'SOLID',
        color: {
          r: parseInt(hex.slice(1, 3), 16) / 255,
          g: parseInt(hex.slice(3, 5), 16) / 255,
          b: parseInt(hex.slice(5, 7), 16) / 255,
        },
        opacity: 1,
      });
    }
    return paint;
  };

  const figma = {
    root,
    get currentPage() {
      return mock.currentPage;
    },
    createPage() {
      const p = new MockNode('PAGE');
      p.name = 'Page';
      p.parent = root;
      root.children.push(p);
      return p;
    },
    async setCurrentPageAsync(page) {
      if (!root.children.includes(page)) throw new Error('setCurrentPageAsync: page not in document');
      mock.currentPage = page;
    },
    createFrame() {
      return register(attach(new MockNode('FRAME')));
    },
    createComponent() {
      const c = new MockNode('COMPONENT');
      c.fills = [];
      return register(attach(c));
    },
    createRectangle() {
      const r = attach(new MockNode('RECTANGLE'));
      if (r.name === 'RECTANGLE') r.name = 'Rectangle';
      return register(r);
    },
    createEllipse() {
      const e = attach(new MockNode('ELLIPSE'));
      if (e.name === 'ELLIPSE') e.name = 'Ellipse';
      return register(e);
    },
    createText() {
      const t = attach(new MockNode('TEXT'));
      t.name = 'Text';
      t.characters = '';
      t.fontName = { family: 'Inter', style: 'Regular' };
      t.fontSize = 12;
      t.lineHeight = { unit: 'AUTO' };
      t.letterSpacing = { unit: 'PERCENT', value: 0 };
      t.textAlignHorizontal = 'LEFT';
      t.textAutoResize = 'NONE';
      return register(t);
    },
    createNodeFromSvg(svg) {
      const f = attach(new MockNode('FRAME'));
      f.name = 'SVG';
      f.fills = [];
      f.clipsContent = false;
      const v = new MockNode('VECTOR');
      v.name = 'vector';
      v.strokes = parseSvgPaint(svg);
      v.fills = [];
      v.parent = f;
      f.children.push(v);
      return register(f);
    },
    combineAsVariants(components, parent) {
      const set = new MockNode('COMPONENT_SET');
      set.name = 'Component Set';
      parent.appendChild(set);
      for (const c of components) {
        parent.removeChild(c);
        set.appendChild(c);
      }
      return set;
    },
    async listAvailableFontsAsync() {
      return ['Regular', 'Medium', 'Semi Bold', 'Bold', 'Light', 'Extra Bold'].map((style) => ({
        fontName: { family: 'Inter', style },
      }));
    },
    async loadFontAsync(font) {
      mock.loadedFonts.push(`${font.family}/${font.style}`);
    },
    async getLocalTextStylesAsync() {
      return mock.textStyles;
    },
    createTextStyle() {
      const s = { name: '', fontName: null, fontSize: 0, lineHeight: null };
      mock.textStyles.push(s);
      return s;
    },
    async getLocalEffectStylesAsync() {
      return mock.effectStyles;
    },
    createEffectStyle() {
      const s = { name: '', effects: [] };
      mock.effectStyles.push(s);
      return s;
    },
    variables: {
      async getLocalVariableCollectionsAsync() {
        return mock.collections;
      },
      async getLocalVariablesAsync() {
        return mock.variables;
      },
      createVariableCollection(name) {
        const col = {
          id: makeId('collection'),
          name,
          modes: [{ modeId: `mode:${++mock.nextModeId}`, name: 'Mode 1' }],
          renameMode(modeId, newName) {
            const m = this.modes.find((x) => x.modeId === modeId);
            if (!m) throw new Error('renameMode: unknown mode ' + modeId);
            m.name = newName;
          },
          addMode(name) {
            if (singleMode) throw new Error('Mock: plan limited to one mode per collection');
            const m = { modeId: `mode:${++mock.nextModeId}`, name };
            this.modes.push(m);
            return m.modeId;
          },
        };
        mock.collections.push(col);
        return col;
      },
      createVariable(name, collection, type) {
        const v = {
          id: makeId('variable'),
          name,
          variableCollectionId: collection.id,
          resolvedType: type,
          valuesByMode: {},
          scopes: [],
          description: '',
          setValueForMode(modeId, value) {
            if (!collection.modes.find((m) => m.modeId === modeId)) {
              throw new Error(`setValueForMode: mode ${modeId} not in collection ${collection.name}`);
            }
            this.valuesByMode[modeId] = value;
          },
        };
        mock.variables.push(v);
        return v;
      },
      setBoundVariableForPaint(paint, field, variable) {
        if (!variable || !variable.id) throw new Error('setBoundVariableForPaint: invalid variable');
        return {
          ...paint,
          boundVariables: { ...(paint.boundVariables || {}), [field]: { type: 'VARIABLE_ALIAS', id: variable.id } },
        };
      },
    },
    viewport: {
      scrollAndZoomIntoView(nodes) {
        mock.scrolledNodes = Array.isArray(nodes) ? nodes.length : 0;
      },
    },
    notify(message, opts) {
      mock.notifications.push({ message, error: !!opts?.error });
    },
    closePlugin() {
      mock.closed = true;
    },
  };

  return { figma, mock };
}

/* ------------------------------------------------------------------ */
/* Execute the plugin                                                  */
/* ------------------------------------------------------------------ */

function runPlugin() {
  const { figma, mock } = createMock();
  const code = fs.readFileSync(codePath, 'utf8');
  const sandbox = {
    figma,
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Promise,
  };
  vm.runInNewContext(code, sandbox, { filename: 'code.js' });

  return new Promise((resolve, reject) => {
    const started = Date.now();
    const timer = setInterval(() => {
      if (mock.closed) {
        clearInterval(timer);
        resolve({ figma, mock });
      } else if (Date.now() - started > 30000) {
        clearInterval(timer);
        reject(new Error('Timed out waiting for plugin to call figma.closePlugin()'));
      }
    }, 10);
  });
}

/* ------------------------------------------------------------------ */
/* Assertions                                                          */
/* ------------------------------------------------------------------ */

function rgbToHex(c) {
  const h = (v) =>
    Math.round(Math.max(0, Math.min(1, v)) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return `#${h(c.r)}${h(c.g)}${h(c.b)}`;
}

function paintHex(p) {
  return p && p.type === 'SOLID' ? rgbToHex(p.color) : p ? p.type : 'none';
}

const failures = [];
const checks = [];
function check(label, condition, detail = '') {
  checks.push({ label, ok: !!condition, detail });
  if (!condition) failures.push(`${label}${detail ? ` — ${detail}` : ''}`);
}

const { mock } = await runPlugin();
const byName = (nodes, name) => nodes.find((n) => n.name === name);

const errorNotices = mock.notifications.filter((n) => n.error);
check('Plugin completes without error notifications', errorNotices.length === 0, JSON.stringify(errorNotices));

const rootPages = mock.currentPage.parent.children;
const pageNames = rootPages.map((p) => p.name);
const expectedPages = ['00 — Cover', '01 — Foundations', '02 — Components', '03 — Screens', '04 — Prototype Links', '05 — Test Notes'];
check('Exactly 6 pages in required order', JSON.stringify(pageNames) === JSON.stringify(expectedPages), JSON.stringify(pageNames));

const pCover = byName(rootPages, '00 — Cover');
const pFound = byName(rootPages, '01 — Foundations');
const pComp = byName(rootPages, '02 — Components');
const pScreens = byName(rootPages, '03 — Screens');
const pLinks = byName(rootPages, '04 — Prototype Links');
const pNotes = byName(rootPages, '05 — Test Notes');

check('00 — Cover has cover frame', pCover.children.some((n) => n.name === 'KURIVA — Cover'));
check('01 — Foundations has foundations frame', pFound.children.some((n) => n.name === 'Foundations — KURIVA Design System'));
check('04 — Prototype Links populated', pLinks.children.length === 1 && pLinks.children[0].children.length > 10);
check('05 — Test Notes populated', pNotes.children.length === 1 && pNotes.children[0].children.length > 5);

// --- Tokens ---
const colorCol = mock.collections.find((c) => c.name === 'Color');
const darkCol = mock.collections.find((c) => c.name === 'Color — Dark');
check('Color collection exists', !!colorCol);
check('Spacing & Radii collection exists', !!mock.collections.find((c) => c.name === 'Spacing & Radii'));
if (singleMode) {
  check('Single-mode fallback creates "Color — Dark" collection', !!darkCol);
  check('Single-mode fallback: Color collection has 1 mode', colorCol.modes.length === 1);
} else {
  check('Multi-mode: Color collection has Light + Dark modes', colorCol.modes.map((m) => m.name).join(',') === 'Light,Dark', colorCol.modes.map((m) => m.name).join(','));
  check('No "Color — Dark" collection needed in multi-mode', !darkCol);
}
const lightSurface = mock.variables.find((v) => v.name === 'bg/surface' && v.variableCollectionId === colorCol.id);
check('bg/surface token exists with 23 color tokens', !!lightSurface && mock.variables.filter((v) => v.variableCollectionId === colorCol.id).length === 23, String(mock.variables.filter((v) => v.variableCollectionId === colorCol.id).length));

// --- Components (13 required) ---
const compNodes = pComp.children.filter((n) => n.type === 'COMPONENT' || n.type === 'COMPONENT_SET');
const compNames = compNodes.map((n) => n.name);
const requiredComponents = [
  ['Primary button', 'Button / Primary'],
  ['Secondary button', 'Button / Secondary'],
  ['Product card', 'Card / Product'],
  ['Social post card', 'Card / Social Post'],
  ['Creator profile header', 'Header / Creator Profile'],
  ['Business profile header', 'Header / Business Profile'],
  ['Category card', 'Card / Category'],
  ['Search bar', 'Input / Search Bar'],
  ['Bottom navigation', 'Nav / Bottom 5-Tab'],
  ['Affiliate disclosure label', 'Badge / Affiliate Disclosure'],
  ['Partner verification indicator', 'Badge / Verified Partner'],
  ['Save collection sheet', 'Sheet / Save Collection'],
  ['Report menu', 'Menu / Report Listing'],
];
for (const [label, name] of requiredComponents) {
  check(`Required component: ${label} (${name})`, compNames.includes(name), `found: ${compNames.join(' | ')}`);
}
check('Component page has all expected components/sets (>= 15)', compNodes.length >= 15, String(compNodes.length));

// --- Screens ---
const screenNodes = pScreens.children.filter((n) => n.type === 'FRAME');
const lightNames = [
  '01 — Onboarding',
  '02 — Home',
  '03 — Post Detail',
  '04 — Explore',
  '05 — Category Feed (Fashion)',
  '06 — Product Card / Details',
  '07 — Leaving KURIVA',
  '08 — Mock Partner Page',
  '09 — Save Sheet',
  '10 — Report Listing',
  '11 — Report Received',
];
const darkNames = [
  'D01 — Home · Dark',
  'D02 — Explore · Dark',
  'D03 — Category Feed · Dark',
  'D04 — Product Details · Dark',
  'D05 — Leaving KURIVA · Dark',
  'D06 — Save Sheet · Dark',
  'D07 — Report Listing · Dark',
  'D08 — Report Received · Dark',
];
for (const name of [...lightNames, ...darkNames]) {
  const f = byName(screenNodes, name);
  check(`Screen exists 390×844: ${name}`, !!f && f.width === 390 && f.height === 844, f ? `${f.width}×${f.height}` : 'missing');
}
check('No duplicate screen names', new Set(screenNodes.map((n) => n.name)).size === screenNodes.length, String(screenNodes.length));

const screen = (name) => byName(screenNodes, name);
const darkPairs = [
  ['D01 — Home · Dark', '02 — Home'],
  ['D02 — Explore · Dark', '04 — Explore'],
  ['D03 — Category Feed · Dark', '05 — Category Feed (Fashion)'],
  ['D04 — Product Details · Dark', '06 — Product Card / Details'],
  ['D05 — Leaving KURIVA · Dark', '07 — Leaving KURIVA'],
  ['D06 — Save Sheet · Dark', '09 — Save Sheet'],
  ['D07 — Report Listing · Dark', '10 — Report Listing'],
  ['D08 — Report Received · Dark', '11 — Report Received'],
];
const darkDest = {};
for (const [dn, ln] of darkPairs) darkDest[screen(ln).id] = screen(dn).id;

// --- Reactions ---
function reactionsOf(rootNode) {
  return rootNode.findAll((n) => Array.isArray(n.reactions) && n.reactions.length > 0).map((n) => ({
    name: n.name,
    destinations: n.reactions.flatMap((r) => (r.actions || []).filter((a) => a.type === 'NODE').map((a) => a.destinationId)),
    transitions: n.reactions.flatMap((r) => (r.actions || []).map((a) => a.transition?.type)),
  }));
}

const allDestinations = new Set();
for (const s of screenNodes) {
  for (const r of reactionsOf(s)) for (const d of r.destinations) allDestinations.add(d);
}
const pageNodeIds = new Set(pScreens.findAll().map((n) => n.id).concat(screenNodes.map((n) => n.id)));
const dangling = [...allDestinations].filter((d) => !pageNodeIds.has(d));
check('All reaction destinations exist on 03 — Screens', dangling.length === 0, dangling.join(','));

for (const lname of lightNames) {
  const reacts = reactionsOf(screen(lname));
  check(`Light screen has prototype links: ${lname}`, reacts.length > 0, `${reacts.length} nodes`);
}
for (const [dn, ln] of darkPairs) {
  const lr = reactionsOf(screen(ln));
  const dr = reactionsOf(screen(dn));
  check(`Dark variant has mirrored links: ${dn}`, dr.length > 0 && dr.length === lr.length, `light=${lr.length} dark=${dr.length}`);
  // No dark reaction should point to a light frame that has a dark counterpart.
  const bad = [];
  for (const r of dr) for (const dest of r.destinations) if (darkDest[dest]) bad.push(`${r.name}→${dest}`);
  check(`Dark variant links target dark destinations where available: ${dn}`, bad.length === 0, bad.join(', '));
}

// Specific link spans
const destOf = (node) => (node.reactions || []).flatMap((r) => (r.actions || []).filter((a) => a.type === 'NODE').map((a) => a.destinationId));
const findReacting = (rootNode, destId) => rootNode.findAll((n) => destOf(n).includes(destId));

const s06 = screen('06 — Product Card / Details');
const s10 = screen('10 — Report Listing');
const s11 = screen('11 — Report Received');
const s02 = screen('02 — Home');
const s07 = screen('07 — Leaving KURIVA');
const s08 = screen('08 — Mock Partner Page');
const s09 = screen('09 — Save Sheet');
const s04 = screen('04 — Explore');
const s05 = screen('05 — Category Feed (Fashion)');
const s03 = screen('03 — Post Detail');

check('06 → 10 Report Listing from flag icon and report button (2 hotspots)', findReacting(s06, s10.id).length === 2, String(findReacting(s06, s10.id).length));
check('10 Submit → 11 Report Received', findReacting(s10, s11.id).length === 1);
check('10 Close/Cancel → 06 (2 hotspots)', findReacting(s10, s06.id).length === 2, String(findReacting(s10, s06.id).length));
check('11 Back to listing → 06', findReacting(s11, s06.id).length === 1);
check('11 Return to Home → 02', findReacting(s11, s02.id).length === 1);
check('06 View at Atelier Veda → 07 Leaving KURIVA', findReacting(s06, s07.id).length === 1);
check('06 Save product / bookmark → 09 Save Sheet (2 hotspots)', findReacting(s06, s09.id).length === 2, String(findReacting(s06, s09.id).length));
check('07 Continue → 08 Mock Partner Page', findReacting(s07, s08.id).length === 1);
check('07 Cancel → 06', findReacting(s07, s06.id).length === 1);
check('08 ← KURIVA → 06', findReacting(s08, s06.id).length === 1);
check('09 Save / Close → 06 (2 hotspots)', findReacting(s09, s06.id).length === 2, String(findReacting(s09, s06.id).length));
check('02 → 03 Post Detail', findReacting(s02, s03.id).length === 1);
check('05 → 06 Product Details (>=2 hotspots)', findReacting(s05, s06.id).length >= 2, String(findReacting(s05, s06.id).length));
check('04 → 05 Category Feed', findReacting(s04, s05.id).length === 1);
const navWired = [s02, s03, s04, s05, s06].every((s) => {
  const homeTab = s.findOne((n) => n.name === 'Tab / Home');
  const exploreTab = s.findOne((n) => n.name === 'Tab / Explore');
  return destOf(homeTab).includes(s02.id) && destOf(exploreTab).includes(s04.id);
});
check('Bottom nav Home/Explore tabs wired on 02–06', navWired);

// Dark specifics
const D04 = screen('D04 — Product Details · Dark');
const D07 = screen('D07 — Report Listing · Dark');
const D08 = screen('D08 — Report Received · Dark');
const D01 = screen('D01 — Home · Dark');
const D02 = screen('D02 — Explore · Dark');
const D05 = screen('D05 — Leaving KURIVA · Dark');
const D06 = screen('D06 — Save Sheet · Dark');
check('D04 → D07 report overlay (2 hotspots)', findReacting(D04, D07.id).length === 2, String(findReacting(D04, D07.id).length));
check('D07 Submit → D08', findReacting(D07, D08.id).length === 1);
check('D08 Back → D04, Home → D01', findReacting(D08, D04.id).length === 1 && findReacting(D08, D01.id).length === 1);
check('D04 View at partner → D05', findReacting(D04, D05.id).length === 1);
check('D04 Save → D06 (2 hotspots)', findReacting(D04, D06.id).length === 2, String(findReacting(D04, D06.id).length));
check('D01 → 03 Post Detail (light fallback, no dark variant)', findReacting(D01, s03.id).length === 1);
check('D01/D02 nav Home/Explore → D01/D02', findReacting(D01, D01.id).length >= 1 && findReacting(D02, D02.id).length >= 1 && findReacting(D02, D01.id).length >= 1);

// --- Labels (component instance text overrides) ---
const texts = (rootNode) => rootNode.findAll((n) => n.type === 'TEXT').map((n) => n.characters);
check('06 external action label set to "View at Atelier Veda"', texts(s06).includes('View at Atelier Veda'));
check('10 submit label set to "Submit report"', texts(s10).includes('Submit report'));
check('09 save label set to "Save to Fashion Inspiration"', texts(s09).includes('Save to Fashion Inspiration'));
check('07 continue label "Continue" present', texts(s07).includes('Continue'));

// --- Dark colour application ---
const colorCollection = colorCol;
const cardSurface = D04.findAll((n) => n.type === 'FRAME' && n.name === 'Product Details Body')[0];
const surfacePaint = cardSurface?.fills?.[0];
if (singleMode) {
  check('D04 has no explicit mode in single-mode fallback', !D04._variableModeOverrides);
  const darkSurfaceVar = mock.variables.find((v) => v.name === 'bg/surface' && v.variableCollectionId === darkCol.id);
  check(
    'D04 body surface re-pointed to dark "Color — Dark" variable',
    surfacePaint?.boundVariables?.color?.id === darkSurfaceVar?.id,
    JSON.stringify(surfacePaint?.boundVariables || null)
  );
  const darkHex = paintHex(surfacePaint);
  check('D04 body surface colour resolved to dark value #14122B', darkHex === '#14122B', darkHex);
} else {
  const darkModeId = colorCollection.modes.find((m) => m.name === 'Dark')?.modeId;
  check('D04 explicitly set to Dark variable mode', D04._variableModeOverrides?.[colorCollection.id] === darkModeId, JSON.stringify(D04._variableModeOverrides || null));
  const surfaceVarId = surfacePaint?.boundVariables?.color?.id;
  const token = mock.variables.find((v) => v.id === surfaceVarId);
  const rawDark = token?.valuesByMode?.[darkModeId];
  const resolved = rawDark ? rgbToHex(rawDark) : 'unbound';
  check('D04 body surface bound to token with dark value #14122B', resolved === '#14122B', `${token?.name} => ${resolved}`);
}
// Unbound icon strokes should be remapped from light navy to cool white in the dark clone.
const d04IconVectors = D04.findAll((n) => n.type === 'VECTOR');
const lightIconVectors = s06.findAll((n) => n.type === 'VECTOR');
const lightHadNavyStroke = lightIconVectors.some((v) => v.strokes.some((p) => paintHex(p) === '#14122B'));
const darkHasCoolWhiteStroke = d04IconVectors.some((v) => v.strokes.some((p) => paintHex(p) === '#F8F8FC'));
check('D04 unbound icon strokes remapped to #F8F8FC', lightHadNavyStroke && darkHasCoolWhiteStroke, `lightNavy=${lightHadNavyStroke} darkCoolWhite=${darkHasCoolWhiteStroke}`);

// --- Report summary ---
const summary = {
  mode: singleMode ? 'single-mode (Starter fallback)' : 'multi-mode (Light + Dark modes)',
  pages: pageNames.map((name) => {
    const p = byName(rootPages, name);
    return { name, topLevelNodes: p.children.length };
  }),
  collections: mock.collections.map((c) => ({ name: c.name, modes: c.modes.map((m) => m.name) })),
  tokens: {
    color: mock.variables.filter((v) => v.variableCollectionId === colorCol.id).length,
    dark: darkCol ? mock.variables.filter((v) => v.variableCollectionId === darkCol.id).length : 0,
    spacing: mock.variables.filter((v) => v.variableCollectionId === mock.collections.find((c) => c.name === 'Spacing & Radii')?.id).length,
  },
  components: compNodes.map((n) => `${n.type === 'COMPONENT_SET' ? 'SET ' : ''}${n.name}`),
  screens: screenNodes.map((n) => n.name),
  reactions: {
    lightTotalNodes: lightNames.reduce((a, n) => a + reactionsOf(screen(n)).length, 0),
    darkTotalNodes: darkNames.reduce((a, n) => a + reactionsOf(screen(n)).length, 0),
    lightHotspotDestinations: lightNames.reduce((a, n) => a + reactionsOf(screen(n)).reduce((b, r) => b + r.destinations.length, 0), 0),
    darkHotspotDestinations: darkNames.reduce((a, n) => a + reactionsOf(screen(n)).reduce((b, r) => b + r.destinations.length, 0), 0),
  },
  lightReactingNodes: Object.fromEntries(lightNames.map((n) => [n, reactionsOf(screen(n)).map((r) => r.name)])),
  darkReactingNodes: Object.fromEntries(darkNames.map((n) => [n, reactionsOf(screen(n)).map((r) => r.name)])),
  notifications: mock.notifications,
  fontsLoaded: [...new Set(mock.loadedFonts)],
  checks: { total: checks.length, passed: checks.filter((c) => c.ok).length, failed: failures.length },
};

fs.writeFileSync(path.join(pluginDir, 'scripts', `mock-run-${singleMode ? 'single' : 'multi'}.json`), JSON.stringify(summary, null, 2));

console.log(`\n=== KURIVA plugin mock run (${summary.mode}) ===`);
for (const c of checks) {
  if (!c.ok) console.log(`  FAIL  ${c.label}${c.detail ? ` — ${c.detail}` : ''}`);
}
console.log(`Checks: ${summary.checks.passed}/${summary.checks.total} passed, ${failures.length} failed`);
console.log(`Pages: ${pageNames.join(' | ')}`);
console.log(`Components: ${compNames.length} (${compNames.join(', ')})`);
console.log(`Screens: ${screenNodes.length} (${lightNames.length} light + ${darkNames.length} dark)`);
console.log(`Reactions: light ${summary.reactions.lightTotalNodes} nodes / dark ${summary.reactions.darkTotalNodes} nodes; destinations ${summary.reactions.lightHotspotDestinations} / ${summary.reactions.darkHotspotDestinations}`);
console.log(`Fonts loaded: ${summary.fontsLoaded.join(', ')}`);
console.log(`Notifications: ${mock.notifications.map((n) => `${n.error ? 'ERROR: ' : ''}${n.message}`).join(' | ') || '(none)'}`);

if (failures.length > 0) {
  process.exitCode = 1;
}
