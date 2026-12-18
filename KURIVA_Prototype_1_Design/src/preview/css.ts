import { COLOR_TOKENS, TYPOGRAPHY, RADII } from '../shared/tokens';

export const cssVar = (token: string) => '--' + token.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const V = (token: string) => `var(${cssVar(token)})`;

function themeBlock(theme: 'light' | 'dark') {
  return (
    `.theme-${theme}{` +
    Object.keys(COLOR_TOKENS)
      .map((t) => `${cssVar(t)}:${COLOR_TOKENS[t][theme]};`)
      .join('') +
    `}`
  );
}

export const PREVIEW_CSS = `
@font-face{font-family:'Inter';src:url('./fonts/inter-latin-400-normal.woff2') format('woff2');font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:'Inter';src:url('./fonts/inter-latin-500-normal.woff2') format('woff2');font-weight:500;font-style:normal;font-display:swap}
@font-face{font-family:'Inter';src:url('./fonts/inter-latin-600-normal.woff2') format('woff2');font-weight:600;font-style:normal;font-display:swap}
@font-face{font-family:'Inter';src:url('./fonts/inter-latin-700-normal.woff2') format('woff2');font-weight:700;font-style:normal;font-display:swap}
${themeBlock('light')}
${themeBlock('dark')}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#0B0A18;color:#F8F8FC;font-family:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased}
button{font-family:inherit}
a{color:inherit}
.shell{display:flex;min-height:100vh}
.side{position:sticky;top:0;height:100vh;width:236px;flex:0 0 236px;background:#0F0D20;border-right:1px solid rgba(248,248,252,.09);padding:24px 16px;display:flex;flex-direction:column;gap:20px;z-index:20}
.side-brand{padding:0 8px}
.side-nav{display:flex;flex-direction:column;gap:4px}
.side-nav a{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;text-decoration:none;color:rgba(248,248,252,.68);font-size:13px;font-weight:500}
.side-nav a:hover{background:rgba(248,248,252,.07);color:#F8F8FC}
.side-nav a .n{font-size:10px;font-weight:600;letter-spacing:.08em;color:#FF8768;width:22px}
.side-note{margin-top:auto;padding:12px;border:1px solid rgba(248,248,252,.1);border-radius:14px;font-size:11px;line-height:17px;color:rgba(248,248,252,.6)}
.side-note b{color:#F8F8FC;font-weight:600}
.main{flex:1;min-width:0;padding:32px 40px 80px}
.topline{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:24px;gap:16px;flex-wrap:wrap}
.topline h1{margin:0;font-size:26px;letter-spacing:-.5px;font-weight:700}
.topline p{margin:6px 0 0;color:rgba(248,248,252,.6);font-size:13px}
.pill-dark{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:rgba(248,248,252,.07);border:1px solid rgba(248,248,252,.12);font-size:11px;font-weight:600;letter-spacing:.04em;color:rgba(248,248,252,.8)}
.pill-dark i{width:7px;height:7px;border-radius:999px;background:#FF6B4A;display:block}
.section{padding:36px 0 8px;border-top:1px solid rgba(248,248,252,.09);margin-top:36px}
.section:first-of-type{border-top:0;margin-top:0}
.section-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:20px;flex-wrap:wrap}
.section-head .ov{font-size:11px;font-weight:600;letter-spacing:.14em;color:#FF8768;margin-bottom:6px}
.section-head h2{margin:0;font-size:22px;letter-spacing:-.3px}
.section-head p{margin:6px 0 0;font-size:13px;color:rgba(248,248,252,.58);max-width:760px;line-height:20px}
.board{position:relative;overflow:hidden;border-radius:22px;box-shadow:0 30px 70px rgba(0,0,0,.35);margin-bottom:20px}
.board.theme-light{background:${V('bg/canvas')};color:${V('text/primary')}}
.board.theme-dark{background:${V('bg/canvas')};color:${V('text/primary')}}
.board-inner{position:relative}
.phone-wrap{display:flex;flex-direction:column;gap:10px}
.phone{margin:0}
.phone-frame{border-radius:36px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,.42), 0 0 0 1px rgba(248,248,252,.08);background:#000;line-height:0}
.phone-cap{padding:0 2px}
.phone-cap .id{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;letter-spacing:.06em;color:#FF8768}
.phone-cap .t{font-size:13px;font-weight:600;color:#F8F8FC;margin-top:3px}
.phone-cap .n{font-size:11px;line-height:16px;color:rgba(248,248,252,.52);margin-top:2px}
.phones{display:flex;flex-wrap:wrap;gap:32px 28px;align-items:flex-start}
.flow-title{display:flex;align-items:center;gap:10px;margin:26px 0 14px;font-size:13px;font-weight:600;letter-spacing:.02em;color:rgba(248,248,252,.85)}
.flow-title span{font-size:10px;letter-spacing:.1em;color:#FF8768;border:1px solid rgba(255,107,74,.35);background:rgba(255,107,74,.1);padding:4px 8px;border-radius:999px}
.gallery-controls{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.filter-btn{padding:8px 14px;border-radius:999px;border:1px solid rgba(248,248,252,.14);background:transparent;color:rgba(248,248,252,.7);font-size:12px;font-weight:600;cursor:pointer}
.filter-btn.active{background:#F8F8FC;color:#14122B;border-color:#F8F8FC}

/* ============ Phone primitives ============ */
.phone-screen{position:relative;width:390px;height:844px;overflow:hidden;background:${V('bg/canvas')};color:${V('text/primary')};font-family:'Inter',system-ui,sans-serif;line-height:normal}
.abs{position:absolute}
.statusbar{position:absolute;left:0;top:0;width:390px;height:40px;display:flex;align-items:center;justify-content:space-between;padding:0 26px 0 28px;z-index:30;color:${V('text/primary')}}
.statusbar.on-media{color:#FFFFFF}
.statusbar .time{font-size:12px;font-weight:600;letter-spacing:.1px}
.statusbar .icons{display:flex;gap:5px;align-items:center}
.home-indicator{position:absolute;left:50%;bottom:8px;width:134px;height:4px;margin-left:-67px;border-radius:999px;background:${V('text/primary')};opacity:.32;z-index:40}
.bottom-nav{position:absolute;left:0;bottom:0;width:390px;height:84px;background:${V('nav/surface')};border-top:1px solid ${V('border/subtle')};z-index:20}
.nav-items{display:flex;height:64px;padding:8px 10px 0}
.nav-item{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;color:${V('nav/inactive')};font-size:11px;line-height:16px;font-weight:500}
.nav-pill{width:44px;height:28px;border-radius:999px;display:grid;place-items:center}
.nav-item.active{color:${V('nav/active')};font-weight:600}
.nav-item.active .nav-pill{background:${V('nav/active-pill')}}
.hit{position:absolute;z-index:50;border-radius:12px;cursor:pointer;text-decoration:none}

/* Buttons */
.btn{display:flex;align-items:center;justify-content:center;gap:8px;height:56px;border-radius:16px;padding:0 24px;font-size:16px;line-height:24px;font-weight:600;letter-spacing:-.1px;border:1px solid transparent;white-space:nowrap}
.btn.m{height:48px;font-size:15px;line-height:20px;padding:0 20px;border-radius:14px}
.btn.block{width:100%}
.btn-primary{background:${V('primary/default')};color:${V('text/on-primary')}}
.btn-primary.pressed{background:${V('primary/pressed')}}
.btn-primary.disabled{background:${V('button/disabled-bg')};color:${V('text/disabled')}}
.btn-secondary{background:${V('button/secondary-bg')};color:${V('text/primary')};border-color:${V('border/strong')}}
.btn-secondary.pressed{background:${V('button/secondary-pressed-bg')}}
.btn-secondary.disabled{background:${V('button/disabled-bg')};color:${V('text/disabled')};border-color:${V('button/disabled-border')}}

/* Status pills */
.verified{display:inline-flex;align-items:center;gap:4px;color:${V('success/label')};font-size:12px;line-height:16px;font-weight:600;white-space:nowrap}
.verified.sm{font-size:11px;line-height:14px;gap:3px}
.verified.md{height:26px;padding:0 10px;border-radius:999px;background:${V('success/soft')}}
.disc{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 8px;border-radius:999px;background:${V('accent/soft')};color:${V('accent/label')};font-size:10px;line-height:14px;font-weight:600;white-space:nowrap}
.disc.full{height:28px;padding:0 10px;gap:6px;font-size:12px;line-height:16px}

/* Search bar */
.searchbar{display:flex;align-items:center;gap:8px;width:342px;height:48px;padding:0 8px 0 14px;border-radius:16px;background:${V('bg/surface')};border:1px solid ${V('border/subtle')}}
.searchbar.focused{border:2px solid ${V('border/focus')};box-shadow:0 0 0 4px ${V('focus/ring')};padding:0 7px 0 13px}
.searchbar .q{flex:1;font-size:14px;line-height:20px;color:${V('text/primary')};font-weight:500;white-space:nowrap;overflow:hidden}
.searchbar .ph{flex:1;font-size:14px;line-height:20px;color:${V('input/placeholder')};white-space:nowrap;overflow:hidden}
.filter-btn-sq{width:32px;height:32px;border-radius:10px;background:${V('primary/soft')};display:grid;place-items:center;flex:0 0 auto}

/* Category card */
.cat-card{width:160px;height:100px;border-radius:20px;background:${V('bg/surface')};border:1px solid ${V('border/subtle')};padding:12px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.cat-top{display:flex;justify-content:space-between;align-items:flex-start}
.cat-icon{width:32px;height:32px;border-radius:11px;display:grid;place-items:center}
.tone-indigo .cat-icon{background:${V('primary/soft')};color:${V('primary/foreground')}}
.tone-coral .cat-icon{background:${V('accent/soft')};color:${V('accent/foreground')}}
.tone-navy .cat-icon{background:${V('bg/muted')};color:${V('text/primary')}}
.cat-arrow{color:${V('text/tertiary')};opacity:.8}
.cat-name{font-size:14px;line-height:18px;font-weight:600;color:${V('text/primary')};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cat-count{font-size:11px;line-height:14px;color:${V('text/secondary')};margin-top:1px}

/* Chips */
.chip{display:inline-flex;align-items:center;justify-content:center;height:32px;padding:0 14px;border-radius:999px;font-size:12px;line-height:16px;font-weight:600;background:${V('bg/surface')};border:1px solid ${V('border/subtle')};color:${V('text/secondary')};white-space:nowrap}
.chip.active{background:${V('primary/default')};border-color:${V('primary/default')};color:${V('text/on-primary')}}
.chip-row{display:flex;gap:8px;align-items:center;white-space:nowrap}

/* Product card */
.product-card{width:165px;border-radius:20px;background:${V('bg/surface')};border:1px solid ${V('border/subtle')};overflow:hidden}
.pc-media{position:relative;height:112px;overflow:hidden;display:grid;place-items:center}
.pc-save{position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:999px;background:${V('badge/glass-bg')};color:${V('badge/glass-icon')};display:grid;place-items:center}
.pc-art-deco{position:absolute;border-radius:999px;background:rgba(255,255,255,.10)}
.pc-body{padding:10px}
.pc-cat{font-size:10px;line-height:14px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:${V('text/tertiary')};margin-bottom:3px}
.pc-title{font-size:14px;line-height:18px;font-weight:600;color:${V('text/primary')};height:36px;overflow:hidden;margin-bottom:4px}
.pc-partner{display:flex;align-items:center;gap:4px;margin-bottom:4px;height:14px}
.pc-price{font-size:15px;line-height:20px;font-weight:700;color:${V('text/primary')};margin-bottom:6px}
.pc-disc{display:flex}

/* Avatar */
.avatar{display:grid;place-items:center;border-radius:999px;color:#fff;font-weight:700;flex:0 0 auto}

/* Social post card */
.post-card{width:342px;border-radius:20px;background:${V('bg/surface')};border:1px solid ${V('border/subtle')};overflow:hidden}
.post-head{height:50px;padding:10px 12px 8px;display:flex;align-items:center;gap:8px}
.post-who{flex:1;min-width:0}
.post-name{font-size:13px;line-height:18px;font-weight:600;color:${V('text/primary')};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.post-sub{font-size:11px;line-height:14px;color:${V('text/secondary')};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.icon-btn{width:28px;height:28px;border-radius:999px;display:grid;place-items:center;color:${V('text/tertiary')};flex:0 0 auto}
.post-media{position:relative;height:140px;overflow:hidden;display:grid;place-items:center}
.post-body{padding:10px 12px 12px}
.post-caption{font-size:13px;line-height:18px;color:${V('text/primary')};height:36px;overflow:hidden;margin-bottom:6px}
.post-product{height:44px;border-radius:12px;background:${V('bg/muted')};display:flex;align-items:center;gap:8px;padding:4px 8px 4px 4px}
.post-thumb{width:36px;height:36px;border-radius:8px;display:grid;place-items:center;overflow:hidden;flex:0 0 auto}
.post-prod-title{font-size:12px;line-height:16px;font-weight:600;color:${V('text/primary')};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.post-prod-price{font-size:11px;line-height:14px;color:${V('text/secondary')}}
.post-disc{margin-top:6px}
.post-actions{margin-top:8px;height:24px;display:flex;align-items:center;justify-content:space-between}
.post-actions .left{display:flex;gap:14px;align-items:center}
.act{display:flex;align-items:center;gap:4px;font-size:12px;line-height:16px;color:${V('text/secondary')};font-weight:500}
.post-actions .save{color:${V('text/tertiary')}}

/* Profile headers */
.cover{position:absolute;left:0;top:0;width:390px;overflow:hidden}
.cover .ring{position:absolute;border-radius:999px;border:1.5px solid rgba(255,255,255,.22)}
.cover .orb{position:absolute;border-radius:999px}
.glass-btn{width:36px;height:36px;border-radius:999px;background:${V('badge/glass-bg')};color:${V('badge/glass-icon')};display:grid;place-items:center}
.profile-avatar{position:absolute;border-radius:999px;display:grid;place-items:center;color:#fff;font-weight:700;border:3px solid ${V('bg/canvas')}}
.prof-name{font-size:20px;line-height:26px;font-weight:700;letter-spacing:-.2px;color:${V('text/primary')};white-space:nowrap}
.prof-handle{font-size:12px;line-height:16px;color:${V('text/secondary')}}
.prof-bio{font-size:13px;line-height:18px;color:${V('text/secondary')}}
.stat-val{font-size:16px;line-height:22px;font-weight:700;color:${V('text/primary')}}
.stat-label{font-size:11px;line-height:16px;color:${V('text/tertiary')}}
.logo-tile{position:absolute;width:72px;height:72px;border-radius:20px;display:grid;place-items:center;color:#fff;font-weight:700;border:3px solid ${V('bg/canvas')}}

/* Tab row */
.tabs{position:absolute;left:0;height:44px;width:390px;border-bottom:1px solid ${V('border/subtle')};display:flex;padding:0 24px;gap:24px}
.tab{position:relative;display:flex;align-items:center;font-size:14px;line-height:20px;font-weight:600;color:${V('text/tertiary')}}
.tab.active{color:${V('primary/label')}}
.tab.active:after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:3px;border-radius:3px 3px 0 0;background:${V('primary/default')}}

/* Spotlight */
.spotlight{position:absolute;border-radius:20px;background:#14122B;color:#F8F8FC;overflow:hidden;display:flex;align-items:center;gap:12px;padding:0 16px;border:1px solid rgba(248,248,252,.12)}
.spot-light{position:absolute;border-radius:999px;background:rgba(58,47,208,.55);filter:blur(2px)}

/* Sheets */
.scrim{position:absolute;inset:0;background:${V('bg/overlay')};z-index:60}
.sheet{position:absolute;left:0;bottom:0;width:390px;background:${V('bg/surface')};border-radius:28px 28px 0 0;padding:12px 24px 36px;z-index:70;box-shadow:0 -8px 32px rgba(20,18,43,.24)}
.sheet-handle{width:40px;height:4px;border-radius:999px;background:${V('border/strong')};margin:0 auto 14px}
.sheet-head{display:flex;align-items:center;justify-content:space-between;height:32px}
.sheet-title{font-size:20px;line-height:26px;font-weight:700;letter-spacing:-.2px;color:${V('text/primary')}}
.sheet-sub{font-size:13px;line-height:18px;color:${V('text/secondary')};margin-top:4px}
.sheet-list{margin-top:16px}
.sheet-row{height:56px;display:flex;align-items:center;gap:12px;border-bottom:1px solid ${V('border/subtle')}}
.sheet-row:last-child{border-bottom:0}
.sheet-thumb{width:40px;height:40px;border-radius:10px;display:grid;place-items:center;overflow:hidden;flex:0 0 auto}
.sheet-row-name{font-size:14px;line-height:18px;font-weight:600;color:${V('text/primary')}}
.sheet-row-sub{font-size:12px;line-height:16px;color:${V('text/secondary')}}
.check-circle{width:24px;height:24px;border-radius:999px;border:2px solid ${V('border/strong')};display:grid;place-items:center;flex:0 0 auto;color:${V('text/on-primary')}}
.check-circle.on{background:${V('primary/default')};border-color:${V('primary/default')}}
.new-col-row{height:52px;display:flex;align-items:center;gap:12px}
.plus-tile{width:40px;height:40px;border-radius:10px;background:${V('primary/soft')};color:${V('primary/foreground')};display:grid;place-items:center}
.sheet-actions{margin-top:16px;display:flex;flex-direction:column;gap:8px}
.reason-row{height:48px;display:flex;align-items:center;gap:12px;border-bottom:1px solid ${V('border/subtle')}}
.reason-row:last-child{border-bottom:0}
.radio{width:22px;height:22px;border-radius:999px;border:2px solid ${V('border/strong')};display:grid;place-items:center;flex:0 0 auto}
.radio.on{border-color:${V('primary/default')}}
.radio.on:after{content:'';width:10px;height:10px;border-radius:999px;background:${V('primary/default')}}
.reason-label{font-size:14px;line-height:20px;color:${V('text/primary')}}

/* misc */
.divider{height:1px;background:${V('border/subtle')}}
.overline{font-size:11px;line-height:16px;font-weight:600;letter-spacing:.8px;text-transform:uppercase}
.text-secondary{color:${V('text/secondary')}}
.text-tertiary{color:${V('text/tertiary')}}

/* ============ Foundations / docs boards ============ */
.doc{width:1440px;padding:64px 72px 72px;position:relative;overflow:hidden}
.doc h2{margin:0;font-weight:700;letter-spacing:-.8px}
.doc .eyebrow{font-size:12px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${V('accent/label')};margin-bottom:10px}
.doc .h-title{font-size:40px;line-height:48px;margin:0;font-weight:700;letter-spacing:-1.1px}
.doc .lede{font-size:15px;line-height:23px;color:${V('text/secondary')};margin:10px 0 0;max-width:760px}
.panel{background:${V('bg/surface')};border:1px solid ${V('border/subtle')};border-radius:24px;padding:24px}
.panel h3{margin:0 0 4px;font-size:15px;font-weight:600;letter-spacing:-.1px}
.panel p.hint{margin:0 0 16px;font-size:12px;line-height:18px;color:${V('text/secondary')}}
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.swatches{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.swatch{border-radius:20px;overflow:hidden;background:${V('bg/surface')};border:1px solid ${V('border/subtle')}}
.swatch .chipc{height:110px}
.swatch .meta{padding:14px 16px}
.swatch .nm{font-size:13px;font-weight:600}
.swatch .hx{font-size:12px;color:${V('text/secondary')};margin-top:2px;font-variant-numeric:tabular-nums}
.swatch .use{font-size:11px;line-height:16px;color:${V('text/tertiary')};margin-top:6px}
.token-row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid ${V('border/subtle')};font-size:12px}
.token-row:last-child{border-bottom:0}
.token-row .dotc{width:22px;height:22px;border-radius:7px;border:1px solid ${V('border/subtle')};flex:0 0 auto}
.token-row .tn{flex:1;font-weight:500;color:${V('text/primary')}}
.token-row .th{color:${V('text/secondary')};font-variant-numeric:tabular-nums;font-size:11px}
.type-row{display:flex;align-items:baseline;gap:24px;padding:16px 0;border-bottom:1px solid ${V('border/subtle')}}
.type-row:last-child{border-bottom:0}
.type-meta{width:180px;flex:0 0 auto}
.type-meta b{display:block;font-size:12px;font-weight:600}
.type-meta span{display:block;font-size:11px;color:${V('text/tertiary')};margin-top:2px}
.space-row{display:flex;align-items:flex-end;gap:18px;flex-wrap:wrap}
.space-item{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.space-bar{background:${V('primary/default')};border-radius:6px;height:28px}
.space-item span{font-size:11px;color:${V('text/secondary')};font-weight:600}
.radius-row{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.radius-box{width:84px;height:64px;background:${V('bg/muted')};border:1px solid ${V('border/strong')};display:grid;place-items:center;font-size:11px;font-weight:600;color:${V('text/secondary')}}
.logo-card{border-radius:20px;padding:28px;display:flex;align-items:center;justify-content:center;min-height:160px;position:relative;overflow:hidden}
.logo-card .cap{position:absolute;left:18px;top:14px;font-size:10px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;opacity:.6}
.icon-tile-demo{width:88px;height:88px;border-radius:22px;background:${V('primary/default')};display:grid;place-items:center}

/* components doc */
.comp-grid{display:grid;gap:20px}
.comp-panel{background:${V('bg/surface')};border:1px solid ${V('border/subtle')};border-radius:24px;padding:24px;position:relative}
.comp-panel .cp-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px;gap:12px}
.comp-panel h3{margin:0;font-size:15px;font-weight:600;letter-spacing:-.1px}
.comp-panel .sub{font-size:11px;color:${V('text/tertiary')};margin-top:3px}
.comp-panel .tag{font-family:ui-monospace,Consolas,monospace;font-size:10px;color:${V('primary/label')};background:${V('primary/soft')};padding:4px 8px;border-radius:7px;white-space:nowrap}
.comp-row{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start}
.comp-col{display:flex;flex-direction:column;gap:12px}
.mini-label{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:${V('text/tertiary')};margin-bottom:6px}

/* links & notes tables */
.flowmap{display:flex;flex-direction:column;gap:14px}
.flowline{display:flex;align-items:center;gap:10px;flex-wrap:nowrap}
.flownode{flex:0 0 auto;min-width:172px;padding:12px 14px;border-radius:16px;background:${V('bg/surface')};border:1px solid ${V('border/subtle')};text-decoration:none}
.flownode .fid{font-size:10px;font-weight:700;letter-spacing:.06em;color:${V('accent/label')}}
.flownode .ft{font-size:12px;font-weight:600;margin-top:2px;color:${V('text/primary')}}
.flowarrow{flex:0 0 auto;color:${V('text/tertiary')};display:flex;align-items:center;gap:4px;font-size:10px;font-weight:600}
.flowarrow .ln{width:26px;height:1.5px;background:${V('border/strong')}}
.flowlane{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.flowlane .lbl{width:132px;flex:0 0 auto;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:${V('text/tertiary')}}
.link-cols{columns:2;column-gap:32px}
.link-item{break-inside:avoid;display:flex;gap:10px;padding:10px 0;border-bottom:1px solid ${V('border/subtle')};font-size:12px;line-height:18px}
.link-item .num{width:26px;color:${V('text/tertiary')};font-weight:600;flex:0 0 auto}
.link-item b{font-weight:600;color:${V('text/primary')}}
.link-item .route{color:${V('text/secondary')};margin-top:2px}
.link-item .actn{color:${V('accent/label')};font-weight:600;margin-top:2px;font-size:11px}
table.tbl{width:100%;border-collapse:collapse;font-size:12px;line-height:18px}
table.tbl th{text-align:left;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:${V('text/tertiary')};font-weight:600;padding:0 12px 10px 0;border-bottom:1px solid ${V('border/strong')}}
table.tbl td{padding:12px 12px 12px 0;border-bottom:1px solid ${V('border/subtle')};vertical-align:top;color:${V('text/primary')}}
table.tbl td.muted{color:${V('text/secondary')}}
.badge{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:999px;font-size:10px;font-weight:600;background:${V('primary/soft')};color:${V('primary/label')};white-space:nowrap}
.badge.coral{background:${V('accent/soft')};color:${V('accent/label')}}
.badge.success{background:${V('success/soft')};color:${V('success/label')}}
.hypo{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid ${V('border/subtle')};font-size:13px;line-height:19px}
.hypo:last-child{border-bottom:0}
.hypo .n{width:22px;height:22px;border-radius:7px;background:${V('primary/soft')};color:${V('primary/label')};font-size:10px;font-weight:700;display:grid;place-items:center;flex:0 0 auto}
.log-table td{height:34px}
.empty-line{color:transparent}
.cover-doc{position:relative;width:1440px;height:1024px;overflow:hidden;background:#0B0A18;color:#F8F8FC}
.contents-row{display:flex;align-items:center;gap:16px;padding:13px 0;border-bottom:1px solid rgba(248,248,252,.1)}
.contents-row:last-child{border-bottom:0}
.contents-row .cn{font-size:12px;font-weight:600;color:#A9A1FF;width:28px}
.contents-row .cname{font-size:14px;font-weight:600;color:#F8F8FC;flex:1}
.contents-row .cdesc{font-size:11px;color:rgba(248,248,252,.55);text-align:right}

.preview-only{display:block}
@media (max-width: 1100px){.side{display:none}.main{padding:24px 20px 60px}}
@media print{.side{display:none}.main{padding:0}}
`;
