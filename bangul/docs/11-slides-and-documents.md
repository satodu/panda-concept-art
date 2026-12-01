# 11. Slides and documents

## Principles

1. One subject per slide. 55–60% of the area empty.
2. Display title with a full stop; at most 2 display sizes per slide.
3. The primary (`#C6FF1F`) on **one** element per slide.
4. Discreet numbering in mono (`01 / 12`).
5. Bangul backgrounds: solid dark canvas, no stock photos.

## Layouts (16:9, 1920×1080)

| Slide | Composition |
|---|---|
| Title | `bangul.` style title at the bottom left, one hero bubble, fizz around, giant Hangul optional (`Bangul-Guide` page 0). |
| Section | One giant Hangul word in the flavor and its reading underneath. |
| Content | Title at the top left, two or three soap-film cards below. Max 6 short lines. |
| Data | One bubble filling with liquid and one large number. |
| Quote | 56–96px lowercase sentence, one bubble in a corner. |
| Closing | Giant 톡. in the flavor and one line. |

## Margins and grid

Outer margin 96px; 12-column grid, 24px gap; title 160px from the top; footer 56px from the bottom with the page number in mono.

## Generation

- Static pieces: `node tools/make-asset.mjs --concept bangul --type banner --size 1920x1080 --png` (uses the banner template as a title background).
- Opening animations: the concept's Remotion compositions.
- Slide prompts: `PROMPTS.md` (A21, A22 and J).

## Documents

| Document | Rules |
|---|---|
| README | title with a full stop, one descriptive line, 3 items, code blocks (see `PROMPTS.md` I05) |
| PDF/report | poster-style cover (A19/A20), body in the concept font, numbered captions, one figure per page |
| Email | 600px, table, web-safe fallback fonts, 1 CTA (see `PROMPTS.md` J08) |
| Notion/Docs | only headings, rules and callouts; no extra color besides the primary |
| Resume/proposal | concept typography, narrow metadata column in mono |

## Export

PDF at 300 dpi for print, 150 for screen. Embedded fonts. Images with an sRGB profile.
