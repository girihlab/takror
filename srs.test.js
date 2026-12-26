const test = require('node:test');
const assert = require('node:assert/strict');
const s = require('./srs.js');

test('correct answers space a card out, a mistake resets it', () => {
  let c = s.newCard('a', 'b', 100);
  const gaps = [];
  for (let i = 0; i < 9; i++) { c = s.review(c, true, 100); gaps.push(c.due - 100); }
  assert.deepEqual(gaps, [1, 3, 7, 14, 30, 60, 120, 120, 120]);
  assert.deepEqual(s.review(c, false, 100), { front: 'a', back: 'b', box: 0, due: 100 });
});
test('due cards, oldest first', () => {
  assert.deepEqual(s.dueCards([{ due: 5 }, { due: 11 }, { due: 3 }, { due: 10 }], 10).map((c) => c.due), [3, 5, 10]);
});
test('parseList', () => {
  const r = s.parseList('apple;olma\nbook\tkitob\n\nwell-known - mashhur\nbroken\n', 1);
  assert.deepEqual(r.cards.map((c) => [c.front, c.back]), [['apple', 'olma'], ['book', 'kitob'], ['well-known', 'mashhur']]);
  assert.deepEqual(r.skipped, [5]);
});
test('parseList prefers tabs and semicolons to dashes', () => {
  const r = s.parseList('well - being;farovonlik\na - b\tc;d', 1);
  assert.deepEqual(r.cards.map((c) => [c.front, c.back]), [['well - being', 'farovonlik'], ['a - b', 'c;d']]);
});
test('merge skips known fronts', () => {
  const c = (f) => s.newCard(f, 'x', 1);
  assert.deepEqual(s.merge([c('Apple')], [c('apple'), c('book'), c('Book')]).map((x) => x.front), ['Apple', 'book']);
});
test('backup is validated', () => {
  const deck = [s.newCard('a', 'b', 1)];
  assert.deepEqual(s.parseBackup(JSON.stringify(deck)), deck);
  for (const bad of ['{}', '[1]', '[{"front":"a","back":"b","box":99,"due":1}]', 'nope']) assert.throws(() => s.parseBackup(bad));
});
test('dayNumber follows local midnight', () => {
  assert.equal(s.dayNumber(new Date(2026, 0, 2, 0, 0)) - s.dayNumber(new Date(2026, 0, 1, 23, 59)), 1);
});
