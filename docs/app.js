/* ==========================================================================
   KURIVA — Prototype 1 showcase site
   Renders the generated Figma layer tree (window.KURIVA_DATA.screens) into
   DOM, powers the interactive prototype and builds the reference sections.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.KURIVA_DATA;
  if (!DATA) return;

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function px(n) {
    return Math.round(n * 100) / 100 + 'px';
  }
  function truncate(str, n) {
    var s = String(str == null ? '' : str).replace(/\s+/g, ' ').trim();
    return s.length > n ? s.slice(0, n - 1) + '…' : s;
  }
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  var screens = DATA.screens || [];
  var byKey = {};
  screens.forEach(function (s) {
    byKey[s.key] = s;
  });

  var SHORT_LABELS = {
    s01: 'Onboarding',
    s02: 'Home',
    s03: 'Post Detail',
    s04: 'Explore',
    s05: 'Category Feed',
    s06: 'Product Details',
    s07: 'Leaving KURIVA',
    s08: 'Partner Page',
    s09: 'Save Sheet',
    s10: 'Profile',
    s11: 'Create',
    s12: 'Create Discovery',
    s13: 'Report',
  };
  var BACK_FALLBACK = {
    s03: 's02',
    s05: 's04',
    s06: 's05',
    s07: 's06',
    s08: 's07',
    s09: 's06',
    s11: 's02',
    s12: 's11',
    s13: 's06',
  };
  function shortLabel(sc) {
    if (!sc) return '';
    return SHORT_LABELS[sc.key] || SHORT_LABELS[sc.counterpart] || sc.label;
  }

  var GENERIC_NAMES = /^(FRAME|Frame|GROUP|Group|Rectangle|Ellipse|Text|Vector|vector|svg|Icon)$/;
  var INSTANCE_PREFIX = /^(Button|Tab|Card|Chip|Input|Badge|Header|Sheet|Menu|Nav|Logo|Post|Icon|Vector)\s*\/\s*/;
  var INSTANCE_LABELS = {
    'Post / Fashion (Shopping)': 'Fashion shopping post',
    'Card / Category': 'Fashion category card',
    'Card / Product': 'Product card',
  };
  /* Unnamed tappable areas (back arrows, sheet scrim) keyed by screen>destination. */
  var UNNAMED_LABELS = {
    's03>s02': 'Back arrow',
    's05>s04': 'Back arrow',
    's06>s05': 'Back arrow',
    's09>s06': 'Close sheet (scrim)',
    'd03>d02': 'Back arrow',
    'd04>d03': 'Back arrow',
    'd06>d04': 'Close sheet (scrim)',
  };

  function firstText(node) {
    var kids = node.k || [];
    for (var i = 0; i < kids.length; i++) {
      var c = kids[i];
      if (c.t === 'T' && c.x && String(c.x).trim()) return String(c.x).trim();
      var nested = firstText(c);
      if (nested) return nested;
    }
    return null;
  }
  function firstIcon(node) {
    var kids = node.k || [];
    for (var i = 0; i < kids.length; i++) {
      var c = kids[i];
      if (c.t === 'S' && c.n) return c.n.replace(/^icon\//, '');
      var nested = firstIcon(c);
      if (nested) return nested;
    }
    return null;
  }
  function labelFor(node, screen) {
    if (!node) return 'Hotspot';
    if (node.t === 'T') return truncate(node.x, 44) || 'Text';
    var name = node.n ? String(node.n) : '';
    if (name.indexOf('icon/') === 0) return name.slice(5) + ' icon';
    var txt = firstText(node);
    var icon = firstIcon(node);

    if (name && !GENERIC_NAMES.test(name) && !INSTANCE_PREFIX.test(name)) {
      if (/Button$/.test(name) && txt) return truncate(txt, 44);
      return truncate(name, 44);
    }
    if (name && INSTANCE_LABELS[name]) return INSTANCE_LABELS[name];
    if (!name && screen && node.go && UNNAMED_LABELS[screen.key + '>' + node.go]) {
      return UNNAMED_LABELS[screen.key + '>' + node.go];
    }
    if (txt) return truncate(txt, 44);
    if (icon) return icon + ' icon';
    if (name && !GENERIC_NAMES.test(name)) return truncate(name.replace(INSTANCE_PREFIX, ''), 44);
    return 'Hotspot';
  }

  /* ------------------------------------------------------------------ */
  /* Figma tree → DOM renderer                                           */
  /* ------------------------------------------------------------------ */

  var FLEX_ALIGN = {
    MIN: 'flex-start',
    CENTER: 'center',
    MAX: 'flex-end',
    SPACE_BETWEEN: 'space-between',
    BASELINE: 'baseline',
  };

  function boxStyles(el, node, parentLay) {
    var hasAbs = node.ax !== undefined || node.ay !== undefined;

    if (hasAbs) {
      el.classList.add('n-abs');
      el.style.left = px(node.ax || 0);
      el.style.top = px(node.ay || 0);
      if (node.w !== undefined) el.style.width = px(node.w);
      if (node.h !== undefined) el.style.height = px(node.h);
      return;
    }

    var inAuto = parentLay === 'H' || parentLay === 'V';
    var fillMain = inAuto && ((parentLay === 'H' && !!node.fh) || (parentLay === 'V' && !!node.fv));
    var fillCross = inAuto && ((parentLay === 'H' && !!node.fv) || (parentLay === 'V' && !!node.fh));

    if (fillMain) el.classList.add('fill-main');
    if (fillCross) el.classList.add('fill-cross');

    var widthFilled = (fillMain && parentLay === 'H') || (fillCross && parentLay === 'V');
    var heightFilled = (fillMain && parentLay === 'V') || (fillCross && parentLay === 'H');

    if (!widthFilled && node.w !== undefined) el.style.width = px(node.w);
    if (!heightFilled && node.h !== undefined) el.style.height = px(node.h);
  }

  function applyPaint(el, node) {
    if (node.bg) el.style.background = node.bg;

    if (node.b && node.bc) {
      el.style.borderStyle = 'solid';
      el.style.borderColor = node.bc;
      el.style.borderWidth = node.b.join('px ') + 'px';
      if (!node.bg) el.style.backgroundClip = 'padding-box';
    }

    if (node.r) {
      el.style.borderRadius = node.r.map(function (v) {
        return Math.round(v * 100) / 100 + 'px';
      }).join(' ');
    }

    if (node.o !== undefined && node.o !== 1) el.style.opacity = String(node.o);
  }

  function markHotspot(el, node, interactive, screen, parentLay) {
    if (!interactive) return;
    if (node.go && byKey[node.go]) {
      el.classList.add('hotspot');
      el.setAttribute('data-go', node.go);
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', labelFor(node, screen) + ' → ' + byKey[node.go].name);
    } else if (node.back) {
      el.classList.add('hotspot');
      el.setAttribute('data-back', '1');
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', labelFor(node, screen) + ' → Back');
    } else if (node.swap && DATA.variants && DATA.variants[node.swap]) {
      el.classList.add('hotspot');
      el.setAttribute('data-swap', node.swap);
      el._parentLay = parentLay;
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', labelFor(node, screen) + ' (toggle state)');
    }
  }

  function renderNode(node, parentLay, interactive, screen) {
    var el;

    /* Text ----------------------------------------------------------- */
    if (node.t === 'T') {
      el = document.createElement('span');
      el.className = 'n n-text';
      el.textContent = node.x;
      var ts = el.style;
      ts.fontWeight = String(node.fw || 400);
      ts.fontSize = px(node.fs || 14);
      if (node.lh) ts.lineHeight = px(node.lh);
      if (node.ls) ts.letterSpacing = px(node.ls);
      if (node.ta) ts.textAlign = node.ta;
      ts.color = node.c || 'inherit';
      if (node.w !== undefined || node.fh) el.classList.add('is-wrap');
      boxStyles(el, node, parentLay);
      markHotspot(el, node, interactive, screen, parentLay);
      return el;
    }

    /* SVG (official logo / icons) ------------------------------------ */
    if (node.t === 'S') {
      el = document.createElement('span');
      el.className = 'n n-svg';
      el.innerHTML = node.svg;
      boxStyles(el, node, parentLay);
      markHotspot(el, node, interactive, screen, parentLay);
      return el;
    }

    /* Shapes --------------------------------------------------------- */
    if (node.t === 'R' || node.t === 'E') {
      el = document.createElement('div');
      el.className = 'n ' + (node.t === 'E' ? 'n-ellipse' : 'n-shape');
      boxStyles(el, node, parentLay);
      applyPaint(el, node);
      markHotspot(el, node, interactive, screen, parentLay);
      return el;
    }

    /* Frames / instances / components -------------------------------- */
    el = document.createElement('div');
    el.className = 'n n-frame';
    var st = el.style;

    if (node.l) {
      st.display = 'flex';
      st.flexDirection = node.l === 'H' ? 'row' : 'column';
      if (node.jc) st.justifyContent = FLEX_ALIGN[node.jc] || node.jc;
      if (node.ai) st.alignItems = FLEX_ALIGN[node.ai] || node.ai;
      if (node.gap !== undefined) st.gap = px(node.gap);
      if (node.pad) st.padding = node.pad.map(px).join(' ');
      if (node.wrap) st.flexWrap = 'wrap';
    }

    boxStyles(el, node, parentLay);
    applyPaint(el, node);

    if (node.scroll) {
      el.classList.add('n-scroll');
    } else if (node.oc) {
      st.overflow = 'visible';
    }

    markHotspot(el, node, interactive, screen, parentLay);

    var childLay = node.l || null;
    if (node.k && node.k.length) {
      for (var i = 0; i < node.k.length; i++) {
        el.appendChild(renderNode(node.k[i], childLay, interactive, screen));
      }
    }
    return el;
  }

  function renderScreen(host, screen, opts) {
    opts = opts || {};
    host.innerHTML = '';
    var root = renderNode(screen.tree, 'ROOT', !!opts.interactive, screen);
    root.classList.add('screen');
    if (screen.theme === 'dark') root.classList.add('is-dark');
    if (opts.hotspotsOn) root.classList.add('hotspots-on');
    if (opts.animate) root.classList.add('is-entering');
    root.style.width = '390px';
    root.style.height = '844px';
    root.setAttribute('data-screen', screen.key);
    host.appendChild(root);
    return root;
  }

  /* ------------------------------------------------------------------ */
  /* Scaled screen mounts (hero phones + gallery thumbnails)             */
  /* ------------------------------------------------------------------ */

  function fitNow(container) {
    var w = container.clientWidth;
    if (!w) return;
    container._fitW = w;
    var scale = w / 390;
    var host = container.firstElementChild;
    if (host) host.style.transform = 'scale(' + scale + ')';
    container.style.height = 844 * scale + 'px';
  }

  var fitObserver = null;
  if (typeof ResizeObserver !== 'undefined') {
    fitObserver = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        var el = entry.target;
        var w = entry.contentRect.width;
        if (Math.abs((el._fitW || 0) - w) < 0.5) return;
        fitNow(el);
      });
    });
  } else {
    window.addEventListener('resize', function () {
      $$('.screen-scale').forEach(fitNow);
    });
  }

  function mountScaled(container, screen, opts) {
    var host = $('.screen-host', container);
    if (!host) {
      host = document.createElement('div');
      host.className = 'screen-host';
      container.appendChild(host);
    }
    renderScreen(host, screen, opts);
    fitNow(container);
    if (fitObserver) fitObserver.observe(container);
  }

  /* ------------------------------------------------------------------ */
  /* Hero                                                                */
  /* ------------------------------------------------------------------ */

  function buildHero() {
    var logos = DATA.meta.logos;
    $('#brand-logo').innerHTML = logos.fullWhite;
    $('#footer-logo').innerHTML = logos.fullWhite;

    var screenSub = DATA.counts.dark
      ? DATA.counts.light + ' light · ' + DATA.counts.dark + ' dark'
      : DATA.counts.light + ' light · 390 × 844';
    var stats = [
      [DATA.counts.screens, 'Screens', screenSub],
      [DATA.counts.requiredComponents, 'Components', 'reusable · 13 required'],
      [DATA.counts.tokens, 'Colour tokens', 'Light + Dark variables'],
      [DATA.counts.hotspots, 'Hotspots', DATA.counts.links + '-row link matrix'],
    ];
    $('#hero-stats').innerHTML = stats
      .map(function (st) {
        return '<div class="stat"><dt>' + esc(st[0]) + '</dt><dd>' + esc(st[1]) + '<span>' + esc(st[2]) + '</span></dd></div>';
      })
      .join('');

    var items = [
      'KURIVA — Prototype 1',
      'Discovery & Affiliate Links',
      '390 × 844 mobile',
      '40 sample posts · 5 categories',
      '20 sample products · 6 demo partners',
      '13 reusable components',
      DATA.counts.tokens + ' semantic colour tokens',
      'Inter typography',
      '8px spacing system',
      'Disclosure before every external link',
      'Demo partner (prototype)',
      'Leaving KURIVA interstitial',
      'Save collections',
      'Create Discovery & Report (Screen 13)',
      'Official KURIVA vector logo',
    ];
    var group =
      '<div class="marquee-group">' +
      items
        .map(function (t) {
          return '<span>' + esc(t) + '</span><i></i>';
        })
        .join('') +
      '</div>';
    $('#hero-marquee').innerHTML = group + group.replace('class="marquee-group"', 'class="marquee-group" aria-hidden="true"');

    $$('.hero-phone').forEach(function (phone) {
      var sc = byKey[phone.getAttribute('data-hero')];
      if (!sc) return;
      var scaleEl = document.createElement('div');
      scaleEl.className = 'screen-scale hero-screen';
      var host = document.createElement('div');
      host.className = 'screen-host';
      scaleEl.appendChild(host);
      phone.appendChild(scaleEl);
      mountScaled(scaleEl, sc, { interactive: false });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Prototype viewer                                                    */
  /* ------------------------------------------------------------------ */

  var phoneScreen = $('#phone-screen');
  var phoneStage = $('#phone-stage');
  var state = {
    key: null,
    history: [],
    preferDark: false,
    hotspotsOn: false,
  };

  var HINT_DEFAULT = 'Tip: press <kbd>H</kbd> or the dashed-circle button to highlight every hotspot.';
  var HINT_ON = 'Hotspots highlighted — coral dashed outlines mark tappable areas. <kbd>H</kbd> to hide.';

  function parseHash() {
    var m = /(?:^|[#&])p=([sd]\d\d)/.exec(location.hash || '');
    return m && byKey[m[1]] ? m[1] : null;
  }

  function layoutPhone() {
    var col = $('.proto-phone-col');
    if (!col) return;
    var chrome = 20; /* phone shell padding: 10px each side */
    var availableW = Math.min(col.clientWidth - 24, 452);
    var scale = availableW > 0 ? (availableW - chrome) / 390 : 0.8;
    var availH = Math.max(420, window.innerHeight * 0.82);
    scale = Math.min(scale, (availH - chrome) / 844);
    scale = Math.max(0.5, Math.min(1, scale));
    phoneStage.style.width = px(390 * scale);
    phoneStage.style.height = px(844 * scale);
    phoneScreen.style.transform = 'scale(' + scale + ')';
  }

  function updateBack() {
    /* history holds only the screens visited before the current one. */
    $('#proto-back').disabled = state.history.length === 0;
  }

  function updateHint() {
    var hint = $('#proto-hint');
    if (!hint) return;
    var sc = byKey[state.key];
    if (state.hotspotsOn) {
      hint.innerHTML = HINT_ON;
    } else if (DATA.counts.dark === 0) {
      hint.innerHTML = 'Light screens 01–13 active (Light & Dark colour tokens are defined in Foundations). ' + HINT_DEFAULT;
    } else if (sc && sc.theme === 'light' && !sc.counterpart) {
      hint.innerHTML =
        'No dark variant for this screen — dark frames D01–D08 cover Home, Explore, Category Feed, Product Details, Leaving KURIVA, Save Sheet and the report flow.';
    } else {
      hint.innerHTML = HINT_DEFAULT;
    }
  }

  function collectHotspots(node, out) {
    out = out || [];
    if ((node.go && byKey[node.go]) || node.back || (node.swap && DATA.variants && DATA.variants[node.swap])) {
      out.push(node);
    }
    var kids = node.k || [];
    for (var i = 0; i < kids.length; i++) collectHotspots(kids[i], out);
    return out;
  }

  function renderPicker(current) {
    var picker = $('#screen-picker');
    if (!picker) return;
    var ordered = screens.filter(function (s) {
      return s.theme === 'light';
    }).concat(
      screens.filter(function (s) {
        return s.theme === 'dark';
      })
    );
    picker.innerHTML = ordered
      .map(function (sc) {
        var cls = ['pick'];
        if (sc.theme === 'dark') cls.push('is-dark');
        if (sc.key === current.key) cls.push('is-active');
        if (current.counterpart === sc.key) cls.push('is-pair');
        return (
          '<button type="button" class="' +
          cls.join(' ') +
          '" data-key="' +
          sc.key +
          '" title="' +
          esc(sc.name) +
          '" aria-pressed="' +
          (sc.key === current.key ? 'true' : 'false') +
          '"><span class="pick-num">' +
          esc(sc.num) +
          '</span><span class="pick-name">' +
          esc(shortLabel(sc)) +
          '</span></button>'
        );
      })
      .join('');
  }

  function renderHotspotList(sc) {
    var nodes = collectHotspots(sc.tree, []);
    var seen = {};
    var items = [];
    nodes.forEach(function (n) {
      var label = labelFor(n, sc);
      var kind = n.go ? 'go:' + n.go : n.back ? 'back' : 'swap:' + n.swap;
      var key = label + '→' + kind;
      if (seen[key]) return;
      seen[key] = true;
      items.push({ label: label, to: n.go, back: !!n.back, swap: n.swap });
    });

    $('#proto-hotspot-count').textContent = String(items.length);
    var list = $('#proto-hotspot-list');
    if (!items.length) {
      list.innerHTML = '<p class="hs-empty">This screen has no outgoing prototype links yet.</p>';
      return;
    }
    list.innerHTML = items
      .map(function (it) {
        if (it.back) {
          return (
            '<button type="button" class="hs-item" data-back="1" title="Go back">' +
            '<span class="hs-label">' + esc(it.label) + '</span>' +
            '<span class="hs-go">←</span><span class="hs-dest">Previous</span></button>'
          );
        }
        if (it.swap) {
          return (
            '<span class="hs-item" title="Interactive component variant on screen">' +
            '<span class="hs-label">' + esc(it.label) + '</span>' +
            '<span class="hs-go">⇄</span><span class="hs-dest">Toggle state</span></span>'
          );
        }
        var dest = byKey[it.to];
        return (
          '<button type="button" class="hs-item" data-go="' +
          it.to +
          '" title="Go to ' +
          esc(dest.name) +
          '"><span class="hs-label">' +
          esc(it.label) +
          '</span><span class="hs-go">' +
          esc(dest.num) +
          '</span><span class="hs-dest">' +
          esc(shortLabel(dest)) +
          '</span></button>'
        );
      })
      .join('');
  }

  function showScreen(key, opts) {
    opts = opts || {};
    var sc = byKey[key];
    if (!sc) return;
    state.key = key;

    $('#proto-num').textContent = sc.num;
    $('#proto-title').textContent = sc.label;

    var chip = $('#proto-theme');
    chip.textContent = sc.theme === 'dark' ? 'Dark' : 'Light';
    chip.classList.toggle('is-dark', sc.theme === 'dark');

    var pair = sc.counterpart ? byKey[sc.counterpart] : null;
    var tgl = $('#proto-theme-toggle');
    tgl.disabled = !pair;
    tgl.classList.toggle('is-active', sc.theme === 'dark');
    tgl.title = pair
      ? 'Switch to ' + pair.num + ' — ' + pair.label + ' (' + pair.theme + ')'
      : 'No dark variant for this screen';

    renderScreen(phoneScreen, sc, {
      interactive: true,
      animate: opts.animate !== false,
      hotspotsOn: state.hotspotsOn,
    });
    var scroller = $('.n-scroll', phoneScreen);
    if (scroller) scroller.scrollTop = 0;

    renderPicker(sc);
    renderHotspotList(sc);
    updateHint();

    try {
      window.history.replaceState(null, '', '#p=' + key);
    } catch (err) {
      /* file:// or restricted contexts — ignore */
    }
  }

  function resolveDestination(key) {
    if (state.preferDark && key.charAt(0) === 's') {
      var sc = byKey[key];
      if (sc && sc.counterpart && byKey[sc.counterpart] && byKey[sc.counterpart].theme === 'dark') {
        return sc.counterpart;
      }
    }
    return key;
  }

  function go(key, opts) {
    opts = opts || {};
    key = resolveDestination(key);
    if (!byKey[key]) return;
    if (opts.push !== false && state.key && state.key !== key) {
      state.history.push(state.key);
    }
    showScreen(key, opts);
    updateBack();
  }

  function back() {
    if (!state.history.length) return;
    var prev = state.history.pop();
    if (!byKey[prev]) {
      updateBack();
      return;
    }
    showScreen(prev, { animate: true });
    updateBack();
  }

  function openScreen(key, opts) {
    opts = opts || {};
    var sc = byKey[key];
    if (!sc) return;
    state.preferDark = sc.theme === 'dark';
    state.key = null;
    state.history = [];
    showScreen(key, { animate: opts.animate === true });
    updateBack();
    if (opts.scroll !== false) {
      var section = $('#prototype');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function restart() {
    state.preferDark = false;
    state.hotspotsOn = false;
    var btn = $('#proto-hotspots');
    btn.setAttribute('aria-pressed', 'false');
    state.key = null;
    state.history = [];
    showScreen('s01', { animate: true });
    updateBack();
  }

  function toggleHotspots() {
    setHotspots(!state.hotspotsOn);
  }

  function setHotspots(on) {
    state.hotspotsOn = !!on;
    var btn = $('#proto-hotspots');
    btn.setAttribute('aria-pressed', state.hotspotsOn ? 'true' : 'false');
    var root = $('.screen', phoneScreen);
    if (root) root.classList.toggle('hotspots-on', state.hotspotsOn);
    updateHint();
  }

  function toggleTheme() {
    var sc = byKey[state.key];
    var pair = sc && sc.counterpart ? byKey[sc.counterpart] : null;
    if (!pair) return;
    state.preferDark = pair.theme === 'dark';
    go(pair.key, { animate: true });
  }

  function swapVariantElement(el) {
    var swapId = el.getAttribute('data-swap');
    if (!swapId || !DATA.variants || !DATA.variants[swapId]) return;
    var oldTexts = $$('.n-text', el).map(function (t) {
      return t.textContent;
    });
    var nextEl = renderNode(DATA.variants[swapId], el._parentLay || 'V', true, byKey[state.key]);
    var newTexts = $$('.n-text', nextEl);
    if (oldTexts.length && oldTexts.length === newTexts.length) {
      for (var i = 0; i < newTexts.length; i++) {
        newTexts[i].textContent = oldTexts[i];
      }
    }
    if (el.classList.contains('fill-cross')) nextEl.classList.add('fill-cross');
    if (el.classList.contains('fill-main')) nextEl.classList.add('fill-main');
    if (el.style.width && !nextEl.style.width && !el.classList.contains('fill-cross')) nextEl.style.width = el.style.width;
    if (el.parentNode) el.parentNode.replaceChild(nextEl, el);
  }

  function handleProtoTap(t) {
    if (!t) return;
    if (t.hasAttribute('data-go')) {
      go(t.getAttribute('data-go'));
    } else if (t.hasAttribute('data-back')) {
      if (state.history.length) back();
      else if (BACK_FALLBACK[state.key]) go(BACK_FALLBACK[state.key], { push: false });
    } else if (t.hasAttribute('data-swap')) {
      swapVariantElement(t);
    }
  }

  function initPrototype() {
    phoneScreen.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-go], [data-back], [data-swap]') : null;
      if (t && phoneScreen.contains(t)) {
        handleProtoTap(t);
      }
    });
    phoneScreen.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var t = e.target.closest ? e.target.closest('[data-go], [data-back], [data-swap]') : null;
      if (t) {
        e.preventDefault();
        handleProtoTap(t);
      }
    });

    $('#proto-back').addEventListener('click', back);
    $('#proto-restart').addEventListener('click', restart);
    $('#proto-hotspots').addEventListener('click', toggleHotspots);
    $('#proto-theme-toggle').addEventListener('click', toggleTheme);

    $('#screen-picker').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.pick') : null;
      if (!b) return;
      var key = b.getAttribute('data-key');
      state.preferDark = key.charAt(0) === 'd';
      go(key);
    });

    $('#proto-hotspot-list').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.hs-item') : null;
      if (!b) return;
      if (b.hasAttribute('data-go')) go(b.getAttribute('data-go'));
      else if (b.hasAttribute('data-back')) {
        if (state.history.length) back();
        else if (BACK_FALLBACK[state.key]) go(BACK_FALLBACK[state.key], { push: false });
      }
    });

    $$('[data-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openScreen(btn.getAttribute('data-open'));
      });
    });

    /* Keyboard shortcuts while the prototype is on screen */
    var protoVisible = false;
    if (typeof IntersectionObserver !== 'undefined') {
      var protoObserver = new IntersectionObserver(
        function (entries) {
          protoVisible = entries.some(function (en) {
            return en.isIntersecting;
          });
        },
        { threshold: 0.35 }
      );
      protoObserver.observe($('#prototype'));
    } else {
      protoVisible = true;
    }

    document.addEventListener('keydown', function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      var inProto = t && t.closest && t.closest('#prototype, .proto-side');
      var k = e.key.toLowerCase();
      if (k === 'h' && (protoVisible || inProto)) {
        e.preventDefault();
        toggleHotspots();
      } else if (e.key === 'ArrowLeft' && (inProto || (protoVisible && (!t || t === document.body)))) {
        e.preventDefault();
        back();
      }
    });

    /* Deep links */
    var initial = parseHash();
    if (initial) {
      state.preferDark = byKey[initial].theme === 'dark';
      state.history = [];
      showScreen(initial, { animate: false });
      updateBack();
    } else {
      state.history = [];
      showScreen('s01', { animate: false });
      updateBack();
    }

    window.addEventListener('hashchange', function () {
      var k = parseHash();
      if (k && k !== state.key) {
        state.preferDark = byKey[k].theme === 'dark';
        state.key = null;
        state.history = [];
        showScreen(k, { animate: true });
        updateBack();
      }
    });

    layoutPhone();
    var col = $('.proto-phone-col');
    if (col && typeof ResizeObserver !== 'undefined') {
      var lastW = col.clientWidth;
      var colRO = new ResizeObserver(function (entries) {
        var w = entries[0].contentRect.width;
        if (Math.abs(w - lastW) > 0.5) {
          lastW = w;
          layoutPhone();
        }
      });
      colRO.observe(col);
    }
    window.addEventListener('resize', layoutPhone);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(layoutPhone);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Screen gallery                                                      */
  /* ------------------------------------------------------------------ */

  function buildGallery() {
    var gallery = $('#screens-gallery');
    if (!gallery) return;
    var frag = document.createDocumentFragment();

    screens.forEach(function (sc) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'g-card';
      card.setAttribute('data-theme', sc.theme);
      card.setAttribute('data-key', sc.key);
      card.setAttribute('aria-label', 'Open ' + sc.name + ' in the interactive prototype');

      var thumb = document.createElement('div');
      thumb.className = 'g-thumb screen-scale';
      var host = document.createElement('div');
      host.className = 'screen-host';
      thumb.appendChild(host);

      var meta = document.createElement('div');
      meta.className = 'g-meta';
      meta.innerHTML =
        '<span class="g-num">' +
        esc(sc.num) +
        '</span><span class="g-name">' +
        esc(sc.label) +
        '</span><span class="g-go">Open →</span>';

      var sub = document.createElement('div');
      sub.className = 'g-sub';
      sub.innerHTML =
        '<span>' +
        (sc.theme === 'dark' ? 'Dark variant' : 'Light') +
        '</span><i></i><span>390 × 844</span><i></i><span>' +
        sc.hotspots +
        ' ' +
        (sc.hotspots === 1 ? 'hotspot' : 'hotspots') +
        '</span>';

      card.appendChild(thumb);
      card.appendChild(meta);
      card.appendChild(sub);
      card.addEventListener('click', function () {
        openScreen(sc.key);
      });
      frag.appendChild(card);
    });

    gallery.appendChild(frag);

    $$('.g-card', gallery).forEach(function (card) {
      var sc = byKey[card.getAttribute('data-key')];
      if (sc) mountScaled($('.g-thumb', card), sc, { interactive: false });
    });

    /* Filter */
    var filter = $('#gallery-filter');
    if (filter) {
      filter.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.seg') : null;
        if (!b) return;
        var mode = b.getAttribute('data-gallery');
        $$('.seg', filter).forEach(function (seg) {
          var on = seg === b;
          seg.classList.toggle('is-active', on);
          seg.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        $$('.g-card', gallery).forEach(function (card) {
          card.classList.toggle('is-hidden', mode !== 'all' && card.getAttribute('data-theme') !== mode);
        });
        /* Widths can change after un-hiding; re-fit after layout settles. */
        requestAnimationFrame(function () {
          $$('.g-thumb', gallery).forEach(function (el) {
            if (el.offsetParent !== null) fitNow(el);
          });
        });
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Foundations                                                         */
  /* ------------------------------------------------------------------ */

  function isDarkHex(hex) {
    var c = String(hex).replace('#', '');
    if (c.length === 3) c = c.split('').map(function (ch) { return ch + ch; }).join('');
    var r = parseInt(c.slice(0, 2), 16) / 255;
    var g = parseInt(c.slice(2, 4), 16) / 255;
    var b = parseInt(c.slice(4, 6), 16) / 255;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.55;
  }

  function buildFoundations() {
    /* Official brand swatches */
    var brand = $('#found-brand');
    if (brand) {
      brand.innerHTML = (DATA.officialSwatches || [])
        .map(function (s) {
          var fg = isDarkHex(s.hex) ? '#F8F8FC' : '#14122B';
          return (
            '<div class="swatch"><div class="swatch-color" style="background:' +
            esc(s.hex) +
            ';color:' +
            fg +
            '">' +
            esc(s.hex) +
            '</div><div class="swatch-body"><div class="swatch-name">' +
            esc(s.name) +
            '</div><div class="swatch-use">' +
            esc(s.usage) +
            '</div></div></div>'
          );
        })
        .join('');
    }

    /* Semantic palette */
    var palette = $('#found-palette');
    if (palette) {
      palette.innerHTML = (DATA.palette || [])
        .map(function (t) {
          return (
            '<div class="pal-row"><code class="pal-name">' +
            esc(t.name) +
            '</code><div class="pal-cell"><span class="pal-chip" style="background:' +
            esc(t.light) +
            '"></span><span class="pal-hex">' +
            esc(t.light) +
            '</span></div><div class="pal-cell"><span class="pal-chip" style="background:' +
            esc(t.dark) +
            '"></span><span class="pal-hex">' +
            esc(t.dark) +
            '</span></div></div>'
          );
        })
        .join('');
    }

    /* Typography */
    var type = $('#found-type');
    if (type) {
      type.innerHTML = (DATA.typography || [])
        .map(function (t) {
          var lh = Math.round((t.line * 10) / 1) / 10;
          return (
            '<div class="type-row"><div class="type-sample" style="font-size:' +
            t.size +
            'px;line-height:' +
            lh +
            'px;font-weight:' +
            t.weight +
            '">' +
            esc(t.sample) +
            '</div><div class="type-meta"><span class="type-name">' +
            esc(t.name) +
            '</span><span class="type-spec">' +
            t.size +
            '/' +
            t.line +
            ' · ' +
            t.weight +
            '</span></div></div>'
          );
        })
        .join('');
    }

    /* Spacing & radius */
    var spacingEl = $('#found-spacing');
    if (spacingEl) {
      var spacing = (DATA.spacing || []).filter(function (s) {
        return s.name.indexOf('space/') === 0;
      });
      var radii = (DATA.spacing || []).filter(function (s) {
        return s.name.indexOf('radius/') === 0;
      });
      var row = function (t, isRadius) {
        var maxSpace = 48;
        var maxRadius = 32;
        var ratio = isRadius ? Math.min(t.value, maxRadius) / maxRadius : t.value / maxSpace;
        var width = Math.max(6, Math.round(ratio * 100));
        return (
          '<div class="space-row' +
          (isRadius ? ' is-radius' : '') +
          '"><code>' +
          esc(t.name) +
          '</code><div class="space-track"><div class="space-bar" style="width:' +
          width +
          '%"></div></div><span class="space-val">' +
          t.value +
          'px</span></div>'
        );
      };
      spacingEl.innerHTML =
        '<div class="space-group-title">Spacing — 8px system</div>' +
        spacing.map(function (s) { return row(s, false); }).join('') +
        '<div class="space-group-title">Corner radius</div>' +
        radii.map(function (s) { return row(s, true); }).join('');
    }
  }

  /* ------------------------------------------------------------------ */
  /* Components                                                          */
  /* ------------------------------------------------------------------ */

  function buildComponents() {
    var grid = $('#comp-grid');
    if (!grid) return;
    var byName = {};
    (DATA.components || []).forEach(function (c) {
      byName[c.name] = c;
    });

    grid.innerHTML = (DATA.requiredComponents || [])
      .map(function (c, i) {
        var meta = byName[c.name];
        var count = meta && meta.type === 'COMPONENT_SET' ? (meta.variants || []).length : 0;
        var tag = count ? count + (count === 1 ? ' variant' : ' variants') : meta && meta.type === 'COMPONENT_SET' ? 'Component set' : 'Component';
        var title = count && meta.variants ? ' title="' + esc(meta.variants.join(' · ')) + '"' : '';
        return (
          '<article class="comp-card"><div class="comp-top"><span class="comp-idx">' +
          pad2(i + 1) +
          '</span><span class="comp-var"' +
          title +
          '>' +
          esc(tag) +
          '</span></div><div class="comp-label">' +
          esc(c.label) +
          '</div><div class="comp-name">' +
          esc(c.name) +
          '</div><p class="comp-desc">' +
          esc(c.desc) +
          '</p></article>'
        );
      })
      .join('');

    var countEl = $('#comp-count');
    if (countEl) countEl.textContent = String((DATA.components || []).length);

    var all = $('#comp-all-list');
    if (all) {
      all.innerHTML = (DATA.components || [])
        .map(function (c) {
          var isSet = c.type === 'COMPONENT_SET';
          var n = isSet ? (c.variants || []).length : 0;
          return (
            '<li><code>' +
            esc(c.name) +
            '</code><span>' +
            (isSet ? n + (n === 1 ? ' variant' : ' variants') : 'component') +
            '</span></li>'
          );
        })
        .join('');
    }
  }

  /* ------------------------------------------------------------------ */
  /* Prototype links table                                               */
  /* ------------------------------------------------------------------ */

  function buildLinks() {
    var tbody = $('#links-table tbody');
    if (!tbody) return;
    tbody.innerHTML = (DATA.links || [])
      .map(function (l, i) {
        return (
          '<tr><td class="c-num">' +
          pad2(i + 1) +
          '</td><td class="c-from">' +
          esc(l.from) +
          '</td><td class="c-el">' +
          esc(l.element) +
          '</td><td><span class="trig">' +
          esc(l.trigger || 'Tap') +
          '</span></td><td class="c-to">' +
          esc(l.to) +
          '</td></tr>'
        );
      })
      .join('');
  }

  /* ------------------------------------------------------------------ */
  /* Test notes                                                          */
  /* ------------------------------------------------------------------ */

  function renderChecklist(text) {
    var body = text.replace(/^Test checklist:\s*/i, '');
    var parts = body.split(/\s*\((\d)\)\s*/);
    var steps = [];
    for (var i = 1; i + 1 < parts.length; i += 2) {
      steps.push(parts[i + 1]);
    }
    if (!steps.length) return '';
    return (
      '<div class="note is-wide"><div class="note-body"><div class="note-title">Test checklist — ' +
      steps.length +
      ' steps</div><ol class="check-list">' +
      steps
        .map(function (s) {
          return '<li>' + esc(s.replace(/\s+/g, ' ').trim()) + '</li>';
        })
        .join('') +
      '</ol></div></div>'
    );
  }

  function buildNotes() {
    var grid = $('#notes-grid');
    if (!grid) return;
    if (DATA.qaSections && DATA.qaSections.length) {
      var qaHtml = '';
      DATA.qaSections.forEach(function (sec) {
        qaHtml += '<div class="note is-heading">' + esc(sec.title) + '</div>';
        (sec.items || []).forEach(function (raw) {
          var text = String(raw).replace(/^•\s*/, '').trim();
          var idx = text.indexOf(':');
          var inner =
            idx > 0 && idx < 64
              ? '<strong>' + esc(text.slice(0, idx + 1)) + '</strong>' + esc(text.slice(idx + 1))
              : esc(text);
          qaHtml += '<div class="note"><div class="note-body">' + inner + '</div></div>';
        });
      });
      grid.innerHTML = qaHtml;
      return;
    }
    var notes = (DATA.notes || []).map(function (n) {
      return String(n).replace(/^•\s*/, '').trim();
    });

    var groups = [
      { title: 'Prototype 1 rules', from: 0, to: 2 },
      { title: 'Affiliate & trust', from: 2, to: 5 },
      { title: 'Navigation, reporting & dark theme', from: 5, to: 8 },
      { title: 'Inventory, checklist & scope', from: 8, to: notes.length },
    ];

    var html = '';
    groups.forEach(function (g) {
      var items = notes.slice(g.from, g.to);
      if (!items.length) return;
      html += '<div class="note is-heading">' + esc(g.title) + '</div>';
      items.forEach(function (text) {
        if (/^Test checklist:/i.test(text)) {
          html += renderChecklist(text);
          return;
        }
        var idx = text.indexOf(':');
        var inner;
        if (idx > 0 && idx < 64) {
          inner = '<strong>' + esc(text.slice(0, idx + 1)) + '</strong>' + esc(text.slice(idx + 1));
        } else {
          inner = esc(text);
        }
        html += '<div class="note"><div class="note-body">' + inner + '</div></div>';
      });
    });

    grid.innerHTML = html;
  }

  /* ------------------------------------------------------------------ */
  /* Chrome: header, nav, scroll-spy                                     */
  /* ------------------------------------------------------------------ */

  function buildChrome() {
    var header = $('.site-header');
    var toggle = $('#nav-toggle');

    if (toggle && header) {
      toggle.addEventListener('click', function () {
        var open = header.classList.toggle('nav-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      $$('.site-nav a').forEach(function (a) {
        a.addEventListener('click', function () {
          header.classList.remove('nav-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    var onScroll = function () {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* Scroll-spy */
    var links = $$('.site-nav a');
    var map = {};
    links.forEach(function (a) {
      var id = (a.getAttribute('href') || '').replace(/^#/, '');
      if (id) map[id] = a;
    });
    if (typeof IntersectionObserver !== 'undefined' && links.length) {
      var spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            var link = map[en.target.id];
            if (!link) return;
            links.forEach(function (a) {
              a.classList.toggle('is-active', a === link);
            });
          });
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      Object.keys(map).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) spy.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */

  function boot() {
    var buildEl = $('#build-date');
    if (buildEl && DATA.meta && DATA.meta.generatedAt) {
      var d = new Date(DATA.meta.generatedAt);
      buildEl.textContent = 'Built ' + d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    }
    buildChrome();
    buildHero();
    initPrototype();
    buildGallery();
    buildFoundations();
    buildComponents();
    buildLinks();
    buildNotes();

    /* Re-fit scaled mounts once fonts and layout settle. */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        $$('.screen-scale').forEach(function (el) {
          if (el.clientWidth) fitNow(el);
        });
      });
    }
    window.addEventListener('load', function () {
      $$('.screen-scale').forEach(function (el) {
        if (el.clientWidth) fitNow(el);
      });
      layoutPhone();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
