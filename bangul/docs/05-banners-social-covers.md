# 05. Banners, social and covers

- **Banner (1500×500):** `bangul.` left, giant 방울 right, fizz around, the left half kept clear (`Bangul-Banner`).
- **OG (1200×630):** title left, one hero bubble right.
- **Post (1080×1350):** giant 톡. above, a soap-film card with tag, headline and one sentence below (`Bangul-Social`).
- **Covers:** one hero bubble, one title, small fizz. Bubbles never cross the words.

```bash
node tools/make-asset.mjs --concept bangul --type banner --title "my project" --png
node tools/make-asset.mjs --concept bangul --type social --title "fizz first" --png
npx remotion still src/index.ts Bangul-Banner out/banner.png --frame=100 --gl=angle
```
