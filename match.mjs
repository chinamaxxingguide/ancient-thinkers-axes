// Reference matcher: six numbers in, three nearest figures out.
// Usage: node match.mjs 80,45,72,30,55,85
import fs from 'node:fs';
import path from 'node:path';

const AXES = ['inner', 'solitude', 'motion', 'ritual', 'appetite', 'turn'];
const file = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), 'data', 'thinkers.json');
const thinkers = JSON.parse(fs.readFileSync(file, 'utf8'));

export function match(vec, topN = 3) {
  return thinkers
    .map((t) => {
      const d = Math.sqrt(AXES.reduce((s, a, i) => s + (t.axes[a] - vec[i]) ** 2, 0));
      return { slug: t.slug, name: t.name, archetype: t.archetype && t.archetype.en, distance: Math.round(d * 10) / 10 };
    })
    .sort((a, b) => a.distance - b.distance)
    .slice(0, topN);
}

const arg = process.argv[2];
if (arg) {
  const vec = arg.split(',').map(Number);
  if (vec.length !== 6 || vec.some((n) => !Number.isFinite(n))) {
    console.error('Need six comma-separated numbers, e.g. node match.mjs 80,45,72,30,55,85');
    process.exit(2);
  }
  for (const r of match(vec)) console.log(`${String(r.distance).padStart(6)}  ${r.slug.padEnd(16)} ${r.archetype || ''}`);
}
