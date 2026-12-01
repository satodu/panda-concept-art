# 12. Social media and content

## Formats and sizes

| Piece | Size | Note |
|---|---|---|
| Portrait post | 1080×1350 | default |
| Square post | 1080×1080 | |
| Carousel | 1080×1350 | cover + inner slides |
| Story / reels | 1080×1920 | keep 250px margins on the edges |
| YouTube thumbnail | 1280×720 | title of ≤ 3 words |
| X header | 1500×500 | avoid the bottom-left corner |
| LinkedIn personal | 1584×396 | |
| OG / link preview | 1200×630 | |

## Post types

| Type | Composition |
|---|---|
| Announcement | Giant 톡. above a soap-film card with tag, headline and one sentence (`Bangul-Social`). |
| Sound word | One large Hangul sound word, its reading and a one-line meaning. |
| Flavor of the week | One hero bubble in the flavor, one word, one number. |

## Carousel (structure)

1. **Cover:** hook in display, full stop in the primary.
2. **Inner (2–7):** one number, one sentence, one icon. Same margins on all.
3. **Closing:** call to action + wordmark.

## Consistency

- Same title position across the series.
- Same primary per campaign (change only between campaigns).
- Series numbering in mono (`#07`).
- Never put text inside an AI image: compose with `tools/make-asset.mjs --type social` or Remotion (`*-Social`).

## Generate

```bash
node tools/make-asset.mjs --concept bangul --type social --title "YOUR TITLE" --png
node tools/make-asset.mjs --concept bangul --type og --title "ARTICLE" --png
npx remotion still src/index.ts Bangul-Social out/post.png --frame=100 --gl=angle
```

## Captions and voice

How Bangul speaks: see `BANGUL.md` section 14 and `PROMPTS.md` section I.

## Editorial calendar (suggestion)

| Day | Type |
|---|---|
| Mon | Announcement |
| Wed | Sound word |
| Fri | Flavor of the week |
