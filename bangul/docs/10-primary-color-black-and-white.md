# 10. Primary color, black and white

> **Every piece of art depends on one primary color.** It is what says "this is Bangul". Changing it must change the whole art without touching anything else.

## 1. The primary is the identity

| Item | Value |
|---|---|
| Default primary | `#C6FF1F` |
| Token | `color.primary` (CSS: `--color-primary`) |
| Derived | `primarySoft`, `primaryGlow`, `onPrimary` |
| What it changes | The flavor changes filled and marked controls, the slider, the bottom-right glow of cards, bubbles and caustic light. Pink, soda and yuja reflections stay. |

## 2. Approved variations (computed contrast)

| Variation | Hex | Primary contrast over the backgrounds | Text on the primary |
|---|---|---|---|
| acid lime (default) | `#C6FF1F` | night canvas: 16.1 (AAA)<br>day canvas: 1.1 (forbidden for text) | `#17261D` (13.3:1) |
| pink | `#FF4FA3` | night canvas: 6.3 (AA)<br>day canvas: 2.8 (forbidden for text) | `#17261D` (5.2:1) |
| soda | `#3DE0FF` | night canvas: 12.1 (AAA)<br>day canvas: 1.5 (forbidden for text) | `#17261D` (10:1) |
| yuja | `#FFE14A` | night canvas: 14.6 (AAA)<br>day canvas: 1.2 (forbidden for text) | `#17261D` (12.1:1) |

Rule: validate any new color against the concept backgrounds. Text on the primary must be the color (the concept black or white) with the **highest contrast**; `src/shared/Themed.tsx` makes that choice by itself (`onColor`).

## 3. How to swap

**CSS** (single variable):
```css
:root { --color-primary: #FF4FA3; --color-on-primary: #17261D; }
```
`primarySoft` e `primaryGlow` come from `color-mix(in srgb, var(--color-primary) N%, transparent)` in `components.css`.

**Remotion** (a prop on every composition):
```bash
npx remotion render src/index.ts Bangul-Intro out/v.mp4 --gl=angle --props='{"primary":"#FF4FA3"}'
```

**Assets** (SVG/PNG):
```bash
node tools/make-asset.mjs --concept bangul --type banner --primary "#FF4FA3" --png
```

**showcase**: open `examples/showcase.html` and click the swatches.

## 4. Own black and white

Never `#000000` or `#FFFFFF`. Green-tinted black and white. The night canvas is `#08120E`; night shadows use `rgba(3,12,8,α)`, day shadows `rgba(23,38,29,α)`.

| Token | Value | Where | Character |
|---|---|---|---|
| `black` | `#17261D` | text on a flavor, day text, app glyph | bottle ink `#17261D` |
| `white` | `#FCFFF2` | highlights, day card | milk glass `#FCFFF2` |

Quick check in the code: `grep -rnE "#fff|#000|rgba\\(255,255,255|rgba\\(0,0,0" src bangul` must come back empty (except "forbidden" examples in the documentation).

## 5. Dark / light theme

Night is the **default** theme (`data-theme="dark"`). Day removes the attribute: canvas `#F4F9E6`, card `#FCFFF2`, ink `#17261D`. On day the flavor is a fill only, never text.

## 6. Checklist

- [ ] There is **one** primary token and no primary hex scattered around.
- [ ] Swapping the primary did not break contrast (table in item 2).
- [ ] Text on the primary uses the highest-contrast color.
- [ ] No `#000`/`#fff` in the code or the assets.
- [ ] Shadows and overlays use the concept black with alpha.
