// Shared in-memory mock of the Figma Plugin API used by:
//  - scripts/run-mock.mjs  (structure assertions)
//  - scripts/build-site.mjs (dumps the generated design tree for the web preview)
// Executes the real bundled KURIVA_Figma_Plugin/code.js in a VM sandbox.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
export const pluginDir = path.resolve(path.dirname(__filename), '..');

export function createMock({ singleMode = false } = {}) {
  const mock = {
    singleMode,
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
    created: [],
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
      this.layoutWrap = 'NO_WRAP';
      this.primaryAxisSizingMode = 'AUTO';
      this.counterAxisSizingMode = 'AUTO';
      this.primaryAxisAlignItems = 'MIN';
      this.counterAxisAlignItems = 'MIN';
      this.itemSpacing = 0;
      this.counterAxisSpacing = 0;
      this.paddingTop = 0;
      this.paddingRight = 0;
      this.paddingBottom = 0;
      this.paddingLeft = 0;
      this._strokeWeight = 0;
      this.strokeTopWeight = 0;
      this.strokeRightWeight = 0;
      this.strokeBottomWeight = 0;
      this.strokeLeftWeight = 0;
      this.topLeftRadius = 0;
      this.topRightRadius = 0;
      this.bottomLeftRadius = 0;
      this.bottomRightRadius = 0;
      this.overflowDirection = 'NONE';
      this.layoutSizingHorizontal = null;
      this.layoutSizingVertical = null;
      this.constraints = null;
      this._reactions = [];
      this._variableModeOverrides = undefined;
      this._defs = {};
      this._propValues = {};
      this._svg = undefined;
      this._isSvg = false;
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

    get strokeWeight() {
      return this._strokeWeight;
    }

    set strokeWeight(v) {
      this._strokeWeight = v;
      this.strokeTopWeight = v;
      this.strokeRightWeight = v;
      this.strokeBottomWeight = v;
      this.strokeLeftWeight = v;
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

    findAllWithCriteria(criteria = {}) {
      const types = Array.isArray(criteria.types) ? new Set(criteria.types) : null;
      return this.findAll((n) => (!types || types.has(n.type)));
    }

    clone() {
      return cloneNode(this);
    }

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
        for (const d of this.findAll((n) => n.componentPropertyReferences && n.componentPropertyReferences.characters === key)) {
          d.characters = value;
        }
      }
    }

    createInstance() {
      if (this.type !== 'COMPONENT') throw new Error(`createInstance only valid on COMPONENT, got ${this.type}`);
      const inst = cloneNode(this);
      inst.type = 'INSTANCE';
      inst.id = makeId('INSTANCE');
      inst.name = this.name;
      inst.parent = null;
      inst._componentId = this.id;
      const changeTo = (this._reactions || []).filter((r) =>
        (r.actions || []).some((a) => a.navigation === 'CHANGE_TO')
      );
      inst._reactions = changeTo.length ? JSON.parse(JSON.stringify(changeTo)) : [];
      return inst;
    }
  }

  function cloneNode(node) {
    const copy = new MockNode(node.type);
    for (const key of Object.keys(node)) {
      if (['_mock', 'children', 'parent', 'id', 'type'].includes(key)) continue;
      if (key === '_reactions') {
        if (node._reactions) copy._reactions = JSON.parse(JSON.stringify(node._reactions));
        continue;
      }
      if (key === '_variableModeOverrides') {
        if (node._variableModeOverrides) copy._variableModeOverrides = { ...node._variableModeOverrides };
        continue;
      }
      if (key === '_defs') continue;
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

  const parseSvgStroke = (svg) => {
    const paint = [];
    const m = /stroke="(#[0-9A-Fa-f]{6})"/.exec(svg);
    if (m) {
      const hex = m[1];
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
      t.textAlignVertical = 'TOP';
      t.textAutoResize = 'WIDTH_AND_HEIGHT';
      t.paragraphSpacing = 0;
      return register(t);
    },
    createNodeFromSvg(svg) {
      const f = attach(new MockNode('FRAME'));
      f.name = 'SVG';
      f.fills = [];
      f.clipsContent = false;
      f._isSvg = true;
      f._svg = svg;
      const v = new MockNode('VECTOR');
      v.name = 'vector';
      v.strokes = parseSvgStroke(svg);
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

export function runPlugin({ singleMode = false } = {}) {
  const { figma, mock } = createMock({ singleMode });
  const codePath = path.join(pluginDir, 'code.js');
  const code = fs.readFileSync(codePath, 'utf8');
  const sandbox = { figma, console, setTimeout, clearTimeout, setInterval, clearInterval, Promise };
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
