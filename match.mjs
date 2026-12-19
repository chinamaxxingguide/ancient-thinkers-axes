// Reference matcher: six numbers in, three nearest figures out.
// Usage: node match.mjs 80,45,72,30,55,85        (the 24 figures the public test draws on)
//        node match.mjs 80,45,72,30,55,85 --all  (all 32 documented figures)
import fs from 'node:fs';
import path from 'node:path';

const AXES = ['inner', 'solitude', 'motion', 'ritual', 'appetite', 'turn'];
const file = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), 'data', 'thinkers.json');
const thinkers = JSON.parse(fs.readFileSync(file, 'utf8'));

export const inTest = thinkers.filter((t) => t.inTest !== false);

export function match(vec, topN = 3, pool = inTest) {
  return pool
    .map((t) => {
      const d = Math.sqrt(AXES.reduce((s, a, i) => s + (t.axes[a] - vec[i]) ** 2, 0));
      return { slug: t.slug, name: t.name, archetype: t.archetype && t.archetype.en, distance: Math.round(d * 10) / 10 };
    })
    .sort((a, b) => a.distance - b.distance)
    .slice(0, topN);
}

const args = process.argv.slice(2);
const arg = args.find((a) => !a.startsWith('--'));
if (arg) {
  const vec = arg.split(',').map(Number);
  if (vec.length !== 6 || vec.some((n) => !Number.isFinite(n))) {
    console.error('Need six comma-separated numbers, e.g. node match.mjs 80,45,72,30,55,85');
    process.exit(2);
  }
  const pool = args.includes('--all') ? thinkers : inTest;
  for (const r of match(vec, 3, pool)) console.log(`${String(r.distance).padStart(6)}  ${r.slug.padEnd(16)} ${r.archetype || ''}`);
}
