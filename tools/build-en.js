// Builds the English dictionary: dict/en/words.txt.gz and dict/en/levels.txt.gz.
// Usage: node tools/build-en.js <enable1.txt> <en_full.txt> <en_US.aff> <en_US.dic>
//   enable1.txt: the ENABLE word list, made for word games (public domain).
//   en_full.txt: the English list of hermitdave/FrequencyWords (word counts from subtitles, CC BY-SA 4.0).
//   en_US.aff/.dic: the SCOWL Hunspell dictionary (wooorm/dictionaries), only to tell which forms
//   belong to the same entry (walk, walks, walked). See tools/build-levels.js for the Spanish one.
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { parseAff, expand } = require('./build-dict.js');

const LEVELS = [3000, 8000, 20000]; // see game.js BOT_WORDS
const OUT = path.join(__dirname, '..', 'dict', 'en');
const [enable, freq, aff, dic] = process.argv.slice(2);
if (!dic) { console.error('usage: node tools/build-en.js <enable1.txt> <en_full.txt> <en_US.aff> <en_US.dic>'); process.exit(1); }

const WORDS = new Set();
for (const line of fs.readFileSync(enable, 'utf8').split(/\r?\n/)) {
  const w = line.trim().toUpperCase();
  if (w.length >= 2 && /^[A-Z]+$/.test(w)) WORDS.add(w);
}
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'words.txt.gz'), zlib.gzipSync([...WORDS].sort().join('\n'), { level: 9 }));

const count = new Map();
for (const line of fs.readFileSync(freq, 'utf8').split('\n')) {
  const [w, n] = line.trim().split(' ');
  if (!w || !n) continue;
  const k = w.toUpperCase();
  if (WORDS.has(k)) count.set(k, (count.get(k) || 0) + +n);
}

// entry -> its forms, and form -> its entries
const formsOf = new Map(), entriesOf = new Map();
const link = (entry, form) => {
  if (!WORDS.has(form)) return;
  if (!formsOf.has(entry)) formsOf.set(entry, new Set());
  formsOf.get(entry).add(form);
  if (!entriesOf.has(form)) entriesOf.set(form, new Set());
  entriesOf.get(form).add(entry);
};
const rules = parseAff(fs.readFileSync(aff, 'utf8'));
// Only the endings that change the form, not the word: plural, past, -ing, -er and -est. The prefixes
// (un-, re-) and the endings that make another word (-ness, -ly) count as words of their own.
const SAME = 'SDGRT';
for (const line of fs.readFileSync(dic, 'utf8').split(/\r?\n/).slice(1)) {
  const [w, flags = ''] = line.trim().split(/\s+/)[0].split('/');
  if (!w || !/^[a-z]+$/.test(w)) continue; // no proper nouns, acronyms or apostrophes
  const entry = w.toUpperCase();
  link(entry, entry);
  expand(w, [...flags].filter((f) => SAME.includes(f)).join(''), rules, (f) => link(entry, f.toUpperCase()));
}
// The forms left over: a plural or a verb form goes with its base, the rest are entries of their own.
function parent(w) {
  for (const [end, add] of [['S', ''], ['ES', ''], ['IES', 'Y'], ['ED', ''], ['ED', 'E'], ['ING', ''], ['ING', 'E']]) {
    const b = w.endsWith(end) && w.slice(0, -end.length) + add;
    if (b && entriesOf.has(b)) return b;
  }
  return null;
}
let own = 0;
for (const w of WORDS) {
  if (entriesOf.has(w)) continue;
  const p = parent(w);
  if (p) for (const e of entriesOf.get(p)) link(e, w);
  else { link(w, w); own++; }
}

const score = [];
for (const [entry, forms] of formsOf) {
  let n = 0;
  for (const f of forms) n += count.get(f) || 0;
  if (n > 0) score.push([entry, n]);
}
score.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));

const level = new Map();
LEVELS.forEach((n, i) => {
  for (const [entry] of score.slice(0, n)) for (const f of formsOf.get(entry)) if (!level.has(f)) level.set(f, i);
});
const parts = LEVELS.map((n, i) => `# ${n}\n` + [...level].filter(([, l]) => l === i).map(([f]) => f).sort().join('\n'));
fs.writeFileSync(path.join(OUT, 'levels.txt.gz'), zlib.gzipSync(parts.join('\n'), { level: 9 }));

console.log('words', WORDS.size, '· entries with uses', score.length, '· own entries', own);
LEVELS.forEach((n, i) => console.log(`${n} words -> ${[...level.values()].filter((l) => l <= i).length} forms · last ones: ${score.slice(n - 5, n).map((x) => x[0]).join(' ')}`));
