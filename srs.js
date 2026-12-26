// Spaced repetition with Leitner boxes. Days are integers counted from 1970-01-01.
(function (root) {
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60, 120];

  function dayNumber(date = new Date()) {
    return Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / 86400000);
  }
  const newCard = (front, back, today) => ({ front, back, box: 0, due: today });

  /** A correct answer moves a card up one box; a wrong one sends it back to the start. */
  function review(card, correct, today) {
    const box = correct ? Math.min(card.box + 1, INTERVALS.length - 1) : 0;
    return { ...card, box, due: today + INTERVALS[box] };
  }
  const dueCards = (cards, today) => cards.filter((c) => c.due <= today).sort((a, b) => a.due - b.due);

  /** One card per line: "front;back", "front<TAB>back" or "front - back". */
  function parseList(text, today) {
    const cards = [], skipped = [];
    text.split(/\r?\n/).forEach((line, i) => {
      if (!line.trim()) return;
      // A tab or semicolon wins over a dash, so "well - being;farovonlik" splits at the semicolon.
      const m = /^([^\t]+)\t(.+)$/.exec(line) ?? /^([^;]+);(.+)$/.exec(line) ?? /^(.+?)\s[-–—]\s(.+)$/.exec(line);
      if (m && m[1].trim() && m[2].trim()) cards.push(newCard(m[1].trim(), m[2].trim(), today));
      else skipped.push(i + 1);
    });
    return { cards, skipped };
  }

  /** Add cards, skipping any whose front is already in the deck. */
  function merge(deck, cards) {
    const known = new Set(deck.map((c) => c.front.toLowerCase()));
    return [...deck, ...cards.filter((c) => { const k = c.front.toLowerCase(); return !known.has(k) && known.add(k); })];
  }

  /** Read a backup, or throw when it is not one. */
  function parseBackup(text) {
    const data = JSON.parse(text);
    const ok = Array.isArray(data) && data.every((c) => c && typeof c.front === 'string' && typeof c.back === 'string' && Number.isInteger(c.due) && Number.isInteger(c.box) && c.box >= 0 && c.box < INTERVALS.length);
    if (!ok) throw new TypeError('Not a takror backup');
    return data.map(({ front, back, box, due }) => ({ front, back, box, due }));
  }

  const api = { INTERVALS, dayNumber, newCard, review, dueCards, parseList, merge, parseBackup };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Srs = api;
})(globalThis);
