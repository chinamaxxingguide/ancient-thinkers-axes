// Checks the table, then checks the matcher against the table.
// Run: node verify.mjs
import fs from 'node:fs';
import path from 'node:path';

const AXES = ['inner', 'solitude', 'motion', 'ritual', 'appetite', 'turn'];
const root = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const thinkers = JSON.parse(fs.readFileSync(path.join(root, 'data', 'thinkers.json'), 'utf8'));
let fail = 0;
const bad = (msg) => { console.error('FAIL ' + msg); fail++; };

if (thinkers.length !== 32) bad(`expected 32 figures, found ${thinkers.length}`);
if (new Set(thinkers.map((t) => t.slug)).size !== thinkers.length) bad('duplicate slug');
const live = thinkers.filter((t) => t.inTest);
if (live.length !== 24) bad(`expected 24 figures in the public test, found ${live.length}`);
if (thinkers.length - live.length !== 8) bad(`expected 8 prepared figures outside the test, found ${thinkers.length - live.length}`);
const testSet = new Set(live.map((t) => t.slug));
for (const s of ['parmenides', 'heraclitus', 'protagoras', 'mencius', 'shen-buhai', 'he-yan', 'ji-kang', 'nagarjuna']) {
  if (testSet.has(s)) bad(`${s} should be marked outside the public test`);
}

const NO_QUOTE = new Set(['pyrrho', 'sextus', 'zeno-citium', 'carvaka']); // documented gaps: no surviving one-line quotation carries a clean source

for (const t of thinkers) {
  for (const a of AXES) {
    const v = t.axes[a];
    if (!Number.isInteger(v) || v < 0 || v > 100) bad(`${t.slug}.${a} = ${v} (want integer 0-100)`);
  }
  if (t.signals.length !== 3) bad(`${t.slug} has ${t.signals.length} signals, want 3`);
  const hasQuote = Boolean(t.quote && t.quote.source);
  if (hasQuote && NO_QUOTE.has(t.slug)) bad(`${t.slug} is on the no-quote list but carries one — update the list`);
  if (!hasQuote && !NO_QUOTE.has(t.slug)) bad(`${t.slug} has no sourced quotation and is not on the documented no-quote list`);
}

const dist = (t, v) => Math.sqrt(AXES.reduce((s, a, i) => s + (t.axes[a] - v[i]) ** 2, 0));
let selfHits = 0;
for (const t of thinkers) {
  const vec = AXES.map((a) => t.axes[a]);
  const nearest = thinkers.slice().sort((x, y) => dist(x, vec) - dist(y, vec))[0];
  if (nearest.slug === t.slug) selfHits++;
  else bad(`${t.slug} does not match itself first (got ${nearest.slug})`);
}

const byTrad = thinkers.reduce((m, t) => ((m[t.tradition] = (m[t.tradition] || 0) + 1), m), {});
console.log(`figures=${thinkers.length} selfMatches=${selfHits}/${thinkers.length} withoutQuotation=${thinkers.filter((t) => !(t.quote && t.quote.source)).length}`);
console.log('byTradition=' + JSON.stringify(byTrad));
if (fail) { console.error(`\n${fail} problem(s)`); process.exit(1); }
console.log('PASS');
