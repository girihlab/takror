# takror

Flashcards with spaced repetition, in Uzbek. It runs in the browser without an account, a server or an internet connection.

*Soʻz va atamalarni yodlash uchun kartalar. Bilgan kartangiz kamroq, bilmaganingiz koʻproq chiqadi.*

## Usage

Download this repository and open `index.html`. Paste one card per line:

```
apple;olma
book - kitob
```

You can also paste two columns copied from a spreadsheet. Press **Javobni koʻrsatish** to see the answer, then **Bildim** (I knew it) or **Bilmadim** (I did not).

A card you know returns after 1, 3, 7, 14, 30, 60 and then 120 days. A card you miss starts again the same day.

Cards are stored in your browser. Clearing browser data deletes them, so save a copy with **Nusxa olish** from time to time.

## Development

`srs.js` holds the scheduling logic and `index.html` holds the interface. Run the tests with `npm test` (Node.js 20 or newer).

## Known limits

- There is one deck, with text only.
- Cards do not sync between devices. Move them with a saved copy.
- A single card cannot be edited or deleted in the interface yet.

## License

MIT
