import fs from 'node:fs';
import path from 'node:path';

const assets = path.resolve(process.cwd(), '..', 'KURIVA', 'KURIVA_Prototype_Assets');
const read = (f) => fs.readFileSync(path.join(assets, f), 'utf8');

function paths(svg) {
  const ds = [...svg.matchAll(/<path\s+d="([^"]+)"/g)].map((m) => m[1]);
  const vb = svg.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 100 100';
  return { vb, ds };
}

const full = paths(read('logo.svg'));
const mark = paths(read('logo-mark.svg'));

const out = `// AUTO-GENERATED from the official KURIVA vector assets in ../KURIVA/KURIVA_Prototype_Assets.
// Path geometry is used unchanged; only fills are remapped to the Prototype 1 colour tokens.
export const OFFICIAL_LOGO = ${JSON.stringify({ full, mark }, null, 2)} as const;

export type LogoVariant = 'full' | 'mark';

export function logoSvg(opts: {
  variant?: LogoVariant;
  artwork?: string;
  dot?: string;
  width?: number;
  height?: number;
  className?: string;
}): string {
  const { variant = 'full', artwork = '#14122B', dot = '#FF6B4A', className } = opts;
  const src = variant === 'full' ? OFFICIAL_LOGO.full : OFFICIAL_LOGO.mark;
  const [vx, vy, vw, vh] = src.vb.split(/\\s+/).map(Number);
  const w = opts.width ?? vw;
  const h = opts.height ?? Math.round((w * vh) / vw);
  const cls = className ? \` class="\${className}"\` : '';
  return \`<svg xmlns="http://www.w3.org/2000/svg" width="\${w}" height="\${h}" viewBox="\${src.vb}" fill="none"\${cls}><g fill="\${artwork}"><path d="\${src.ds[0]}" fill-rule="evenodd"/></g><g fill="\${dot}"><path d="\${src.ds[1]}" fill-rule="evenodd"/></g></svg>\`;
}
`;

const dest = path.resolve(process.cwd(), 'src', 'shared', 'logo.ts');
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, out);
console.log('wrote', dest, 'full paths', full.ds.length, 'mark paths', mark.ds.length);
