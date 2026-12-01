# 08. Motion and Remotion

Soft springs. Six verbs: inflate (불다), jelly (말랑), pop (톡), merge (꼭), float (둥실), ring (동동). Recipes in section 13 of `BANGUL.md`.

| Composition | Length | What it shows |
|---|---|---|
| `Bangul-Intro` | 540f | 방울, a burst, the interface, four flavors, day and night |
| `Bangul-Guide` | 1260f | the concept in ten pages, circle transitions |
| `Bangul-Type` | 440f | letters born from bubbles, falling Hangul, sound words, specimen |
| `Bangul-App` | 380f | three phones: water tracker, flavors, settings |
| `Bangul-Motion` | 270f | the six verbs side by side |
| `Bangul-Logo` | 150f | drops merge into the logo |
| `Bangul-Banner` | 120f | 1500×500 header |
| `Bangul-Social` | 150f | 1080×1350 post |

All run at 30fps and accept `primary`; the intro also accepts `caustics`, the others `dark` and `caustics`.

```bash
npm run studio
npx remotion render src/index.ts Bangul-Type out/type.mp4 --gl=angle --props='{"primary":"#FF4FA3"}'
```
`--gl=angle` is needed because the bubbles are WebGL.

Primitives in `src/bangul/`: `BubbleField` (shader), `kit.tsx` (`Stage`, `Bub`, `Pane`, `Inflate`, `Rise`, `drift`), `parts.tsx` (`Button`, `Mark`, `Toggle`, `Slider`, `Select`, `Burst`, `Ring`).
The shader is shared with the web (`examples/bubbles.js`), so both look the same.
