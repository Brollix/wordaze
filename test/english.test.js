'use strict';
// Wordaze: the site in English or Spanish, and rooms that play in either language.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const G = require('../public/game.js');
const I18n = require('../public/i18n.js');
const Bot = require('../bot.js');
const { startServer } = require('./helpers.js');

const EN_WORDS = new Set(zlib.gunzipSync(fs.readFileSync(path.join(__dirname, '..', 'dict', 'en', 'words.txt.gz'))).toString('utf8').split('\n'));

let srv;
test.before(async () => { srv = await startServer(); });
test.after(() => srv.stop());

test('the English dictionary has everyday words and leaves out the Spanish ones', () => {
  assert.ok(EN_WORDS.size > 50000);
  for (const w of ['HOUSE', 'PLAYED', 'DOGS', 'QUIZ', 'JUMPING', 'RUGBY']) assert.ok(EN_WORDS.has(w), w);
  for (const w of ['PERRO', 'JUGAMOS', 'NASA', 'USA']) assert.ok(!EN_WORDS.has(w), w);
});

test('English tiles: A to Z, the usual values, and a bag as big as the Spanish one', () => {
  assert.equal(G.lettersFor('en').join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  assert.equal(G.valuesFor('en').Q, 10);
  assert.equal(G.valuesFor('en').E, 1);
  assert.equal(G.valuesFor('es').Ñ, 8);
  const cfg = { ...G.DEFAULTS, lang: 'en' };
  assert.equal(G.bagSize(cfg, 2), G.bagSize(G.DEFAULTS, 2));
  assert.ok(!('Ñ' in G.tilesFor(cfg)));
  assert.equal(G.normConfig({ lang: 'xx' }).lang, 'es');
});

test('texts: translated with their values, and lists joined in each language', () => {
  assert.equal(I18n.T('en', 'Sala {id} · {names}', { id: 'ABCD', names: 'Ana' }), 'Room ABCD · Ana');
  assert.equal(I18n.T('es', 'Sala {id} · {names}', { id: 'ABCD', names: 'Ana' }), 'Sala ABCD · Ana');
  assert.equal(I18n.T('en', 'a text it does not know'), 'a text it does not know');
  assert.equal(I18n.list('en', ['A', 'B', 'C']), 'A, B and C');
  assert.equal(I18n.list('es', ['A', 'B']), 'A y B');
});

test('a room plays in the language of whoever made it, unless they chose another', async () => {
  const mk = async (lang, config) => {
    const { id, token } = await srv.call('/games', null, { name: 'Ana', config }, lang);
    return (await srv.call('/games/' + id, token)).config.lang;
  };
  assert.equal(await mk(undefined), 'es');
  assert.equal(await mk('en'), 'en');
  assert.equal(await mk('en', { lang: 'es' }), 'es');
  assert.equal(await mk('es', { lang: 'en' }), 'en');
});

test('the words endpoint checks the dictionary of the language asked for', async () => {
  const en = await srv.call('/words?w=window,perro&lang=en');
  assert.deepEqual(en.words, { WINDOW: true, PERRO: false });
  const es = await srv.call('/words?w=window,perro');
  assert.deepEqual(es.words, { WINDOW: false, PERRO: true });
});

test('the feed and the errors come in the language of whoever reads them', async () => {
  const room = await srv.lobby(2, { lang: 'en' });
  await room.act(0, 'bot');
  const es = await room.get(1);
  const en = await srv.call('/games/' + room.id, room.tokens[1], undefined, 'en');
  const bot = es.players.find((p) => p.bot).name;
  assert.match(bot, /^🤖 (Biscuit|Pickles|Moe)/, 'an English room has bots with English names');
  assert.ok(es.log.some((x) => x.text.includes('sumó a ' + bot)));
  assert.ok(en.log.some((x) => x.text.includes('added ' + bot)), JSON.stringify(en.log.map((x) => x.text)));
  assert.ok(!en.log.some((x) => /sumó|entró/.test(x.text)));
  const err = await srv.call(`/games/${room.id}/kick`, room.tokens[1], { player: 0 }, 'en');
  assert.equal(err.http, 400);
  assert.doesNotMatch(err.error, /[áéíóúñ¿]|Solo /);
});

test('an English bot plays English words', () => {
  const cfg = { ...G.DEFAULTS, lang: 'en' };
  const moves = Bot.findMoves({}, [...'HOUSERT'], cfg, EN_WORDS);
  assert.ok(moves.length > 10);
  assert.ok(moves.every((m) => m.words.every((w) => EN_WORDS.has(w))));
  assert.ok(moves.every((m) => G.evaluateMove({}, m.tiles, G.moveOpts(cfg)).ok));
});
