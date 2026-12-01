# BANGUL.

[ SYSTEM.DOC // REV.01 ] | Master reference. One file, the whole system.

방울, *bang-ul*: a drop, a soap bubble, a little bell. A **sweet-and-sour bubble interface**: every surface is blown like a soap film, one acid flavor leads, candy colors live only inside reflections, Hangul is decoration, and everything squishes when touched. It is wet, round, loud in color and quiet in behaviour.

---

## 0. HOW TO USE THIS FILE

1. **UI decision:** find the section, copy the value.
2. **AI (Claude, Cursor, v0):** paste section **19. MASTER PROMPT** at the start of the project.
3. **Code:** `tokens/tokens.json` is the single source; `tokens/tokens.css` holds the variables. If they diverge, the JSON wins.
4. **See it first:** watch `media/bangul-guide.mp4` (the concept in ten pages), then open `examples/showcase.html` and `examples/app.html`.
5. **Page setup:** `<html data-theme="dark">` and `<body class="even">`. That is the default: night theme, uniform shapes.
6. **Golden rule:** if it could not be a bubble, round it until it could. If it already is one, do not decorate it further.

---

## 1. IDENTITY

### In one sentence
A candy-soda interface where every card, control and state behaves like a bubble: it inflates, squishes, merges and pops.

### The feeling
**Sweet:** round forms, soft springs, cheerful short words, colored light.
**Sour:** one acid flavor with real bite, a deep bottle-green night, the snap of a bubble bursting.

### The 6 non-negotiables
1. **Everything is a bubble.** No sharp corner anywhere. Cards have no outline: their edge is colored light from inside.
2. **One flavor per piece.** Pink, soda and yuja appear only as reflections inside that flavor.
3. **Night first.** The default is bottle green. Day is milk with a green cast, never white.
4. **Uniform by default.** Wild, irregular shapes are for heroes, posters and covers.
5. **Quiet clicks.** A click squashes the element and draws one thin ring. Bubbles fly only when something is **marked** (checkbox, radio, switch).
6. **Hangul decorates, Latin works.** Large real words as art; interface labels in Latin.

### The 5 pillars
| Pillar | Means | On screen |
|---|---|---|
| 방울 bangul | the bubble | every shape, the hero object |
| 새콤 saekom | sour | one acid flavor, dark text on it |
| 말랑 mallang | squishy | spring easing, squash and stretch |
| 반짝 banjjak | sparkle | highlight above, two candy reflections below |
| 톡 tok | the tap, the pop | short feedback, bubbles that burst |

### Origin
The brief was an acid bubble full of Korean things. The Hangul letter ㅇ is already a circle, and 방울 names both a bubble and the small bells of Korean ritual: round things that make a sound.

### When to use / not to use
Use: consumer apps, habit and health trackers, drinks and snacks, music, events, playful dashboards, creator pages. Do not use: dense data tools, legal or financial documents, anything solemn (use Shizuka for calm, Galdr for gravity, Oriental for density).

---

## 2. PRIMARY COLOR, BLACK AND WHITE

### 2.1 The primary color is the identity
The primary is called the **flavor**. Swapping it changes fills, glows, caustic light and bubbles; the structure never changes.
Default: **acid lime `#C6FF1F`**.
Approved flavors: pink `#FF4FA3`, soda `#3DE0FF`, yuja `#FFE14A`.
Where it appears: filled buttons, marked controls, slider fill and handle, the bottom-right glow of cards, bubbles, caustics.

**Hard rule:** the flavor is a **fill**. On the day theme it is never text (lime on milk is 1.1:1). Text on a flavor is always `#17261D`.

### 2.2 Own black and white
| Role | Value | When |
|---|---|---|
| black (bottle ink) | `#17261D` | text on a flavor, day text |
| white (milk glass) | `#FCFFF2` | highlights, day card |

Never `#000` or `#fff`. Night shadows use `rgba(3,12,8,α)`, a green-black.

### 2.3 Full palette
| Token | Night (default) | Day | Use |
|---|---|---|---|
| canvas | `#08120E` | `#F4F9E6` | background |
| card | `#11201A` | `#FCFFF2` | surfaces |
| ink | `#F2F7E6` | `#17261D` | text |
| inkSoft | `#9DB3A5` | `#4D6455` | secondary text |
| hairline | `rgba(242,247,230,.12)` | `rgba(23,38,29,.16)` | rare dividers |
| line | `rgba(242,247,230,.26)` | `#17261D` | control outlines |
| primary | `#C6FF1F` | same | flavor |
| candyPink | `#FF4FA3` | same | top-left reflection |
| candySoda | `#3DE0FF` | same | bottom-left and right reflections |
| candyYuja | `#FFE14A` | same | warm reflection |

### 2.4 Themes
Night is set with `data-theme="dark"` on `<html>`; removing the attribute gives day. Build and review in night first.

### 2.5 Verified contrast (WCAG)
| Pair | Ratio | Rule |
|---|---|---|
| ink / canvas, night | 17.4 | everything |
| ink / card, night | 15.4 | everything |
| inkSoft / card, night | 7.6 | secondary text |
| ink / canvas, day | 14.7 | everything |
| inkSoft / canvas, day | 6.0 | secondary text |
| `#17261D` / lime | 13.3 | filled controls |
| `#17261D` / pink | 5.2 | filled controls |
| `#17261D` / soda | 10.0 | filled controls |
| `#17261D` / yuja | 12.1 | filled controls |
| lime / night card | 14.2 | allowed as large text at night |
| lime / milk | 1.1 | **forbidden** |

The night control outline (`line`) is about 2:1 against the card. Keep a visible label on every control, and raise its alpha to `.5` when the product requires 3:1 for boundaries.

---

## 3. TOKENS
Source: `tokens/tokens.json` → `tokens.css`.
```css
:root {
  --color-canvas:#F4F9E6; --color-card:#FCFFF2; --color-ink:#17261D; --color-ink-soft:#4D6455; --color-line:#17261D;
  --color-primary:#C6FF1F; --color-candy-pink:#FF4FA3; --color-candy-soda:#3DE0FF; --color-candy-yuja:#FFE14A;
  --color-black:#17261D; --color-white:#FCFFF2; --color-on-primary:#17261D;
  --radius-card:40px; --radius-pill:999px; --easing:cubic-bezier(0.34,1.56,0.64,1);
}
:root[data-theme="dark"] {
  --color-canvas:#08120E; --color-card:#11201A; --color-ink:#F2F7E6; --color-ink-soft:#9DB3A5; --color-line:rgba(242,247,230,.26);
}
```
### Tailwind
```js
theme: { extend: {
  colors: { canvas:'var(--color-canvas)', card:'var(--color-card)', ink:'var(--color-ink)', flavor:'var(--color-primary)' },
  borderRadius: { card:'40px', pill:'999px' },
  transitionTimingFunction: { jelly:'cubic-bezier(0.34,1.56,0.64,1)' },
  fontFamily: { display:['Comfortaa'], body:['Comfortaa'], deco:['Bagel Fat One'] },
} }
```

---

## 4. TYPOGRAPHY
| Role | Font | Weight | Notes |
|---|---|---|---|
| Display and titles | Comfortaa | 700 | lowercase, **full stop** |
| Body and controls | Comfortaa | 500 / 700 | lowercase, short |
| Labels | Comfortaa | 700 | uppercase, 2–4px tracking, `inkSoft` |
| Hangul decoration | **Bagel Fat One** | 400 | large, real words, always live text |
| Code and terminal | Nanum Gothic Coding | 400 | only for code |

### Scale (web)
| Level | Size |
|---|---|
| Hero Hangul | 38–52% of the frame height |
| Display | 56–120px |
| Title | 32–40px |
| Body | 15–17px |
| Label | 12px |

In video (1920×1080): display 150–260, title 96, body 34–44, label 24.

**Legibility warning:** Bagel Fat One closes the small counters of Hangul. Below 80px, syllables such as 막 or 명 become hard to read. Use it large.

---

## 5. GEOMETRY, GRID AND SPACE
### Radii
Controls, chips, fields and toggles: **pill** (999px). Cards: **40px** (56px in video). Bubbles, checks, avatars: circles.

### Uniform or wild
| Mode | Class | Shapes | Use |
|---|---|---|---|
| uniform (default) | `body.even` | circles and pills | product screens |
| wild | no class | uneven radii that wobble over 4.6–9s | heroes, posters, covers |

Wild shapes use two keyframes (`wob-a`, `wob-b`) so neighbours never move in sync.

### Grid and space
Card padding 30. Gap 28 between cards, 14–20 inside. Cards in an auto-fit grid, minimum 340px. Leave room: bubbles need air.

---

## 6. DEPTH (soap film)
A surface has **no border**. Its depth is colored light from inside:
```css
box-shadow:
  inset 14px 12px 34px -22px var(--color-candy-pink),      /* top left */
  inset -16px -14px 38px -22px var(--color-primary),       /* bottom right: the flavor */
  inset -10px 14px 34px -26px var(--color-candy-soda),     /* bottom left */
  0 26px 50px -34px rgba(23,38,29,.45);                    /* soft lift */
```
A **filled** thing is a glossy bubble: one elliptical highlight above left, soda reflection bottom right, pink bottom left, over the flavor.

Forbidden: frosted glass and `backdrop-filter`, chrome, hard offset shadow, outlines on cards, flat gray shadow.

### 6.1 Caustics (optional)
The light net of a pool floor, drawn behind the bubbles by the engine (`setCaustics`, or the `caustics` prop in video). Use it on heroes. Turn it off when text sits on the background, and for a calmer version of the concept.

---

## 7. COMPONENTS
All in `tokens/components.css`; behaviour in `examples/ui.js`.

| Component | Class | Rule |
|---|---|---|
| Card | `.card` | soap film, radius 40, no border |
| Button | `.btn`, `--primary`, `--ink` | pill; one primary per view |
| Chip | `.chip` + `aria-pressed` | pressed = glossy bubble |
| Field | `.field` | pill, 2px `line`; focus: flavor halo |
| Switch | `.toggle` + `role="switch"` | on = glossy, dark knob |
| Checkbox, radio | `.check` + `role` | marked = glossy, the mark inflates |
| Slider | `.range` > `.slider` + `.range__fizz` + `.range__value` | fizzy tube, bubble handle |
| Select | `.select`, `.select__trigger`, `.select__menu` | the menu is blown out of the trigger |
| Progress | `.progress` | pill tube |
| Day | `.day` + `aria-pressed` | tall pill |
| Player | `.player` | outlined pill with a round control |
| Bubble | `.bubble` | avatar, state, hero; size with `--size` |
| Loader | `.fizz` | gooey drops; needs the `#goo` SVG filter |
| Seal (도장) | `.seal` | round stamp with 방 |
| Patchwork (조각보) | `.jogakbo` | translucent pieces with stitched edges |

### 7.1 Slider sizes
| Class | Handle | Track | Use |
|---|---|---|---|
| `.range--sm` | 20px | 8px | dense and narrow screens |
| (default) | 30px | 14px | everywhere |
| `.range--lg` | 42px | 22px | one hero control |

```html
<div class="range" style="--f:.62">
  <input class="slider" type="range" value="62" aria-label="sourness">
  <span class="range__fizz" aria-hidden="true"></span>
  <output class="range__value" aria-hidden="true">62</output>
</div>
```
`ui.js` keeps `--f` and the value in step and releases small fizz while dragging.

### 7.2 Bubble engine (`examples/bubbles.js`)
```js
const fx = bangulBubbles(canvas, {even: true, word: '방울.', onPop(x, y, word) {}});
fx.refresh();          // after changing the theme or the flavor
fx.setEven(false);     // wild shapes
fx.setCaustics(false); // calm background
```
Click a bubble to pop it; press on empty space and hold to blow a new one.

---

## 8. STATES
| State | Treatment |
|---|---|
| hover | scale 1.07 × .95 on the spring |
| press | jelly: .86×1.12 → 1.14×.9 → 1, 480ms, plus one thin ring |
| marked | glossy bubble; checkbox, radio and switch release 6 small bubbles |
| focus | visible ring: 3px dashed ink, or a flavor halo on fields and sliders |
| disabled | opacity .4, no wobble |
| loading | 보글보글: gooey drops rising |
| success | ✓ inside a lime bubble, "saved. a light pop." |
| error | ! inside a pink bubble, "it burst. try once more." |
| empty | 0 inside a soda bubble, "nothing here yet." |

---

## 9. SCREEN PATTERNS
1. **Hero:** bubble field with the giant 방울, title bottom left, controls top right.
2. **Component or settings grid:** soap-film cards in auto-fit columns.
3. **App (`examples/app.html`, `Bangul-App`):** one title, one big bubble or list, pill tab bar at the bottom.
4. **Tracker:** one large bubble that fills with liquid, one number, one button.
5. **Picker:** a stack of pill rows, each with its own bubble; choosing one repaints the screen.
6. **Empty:** one bubble and one sentence.

---

## 10. CHARTS AND DATA
One idea per chart. The preferred shapes: a bubble filling with liquid (one value), pill bars (comparison, one in the flavor, the rest `ink` at 12%), bubbles whose **area** matches the value (shares). Label values directly in `ink`. No more than one flavor per chart. Never encode meaning by candy reflections.

---

## 11. ICONS AND SYMBOLS
2.4–2.6px stroke, round cap and join, 24px grid, `currentColor`. App icon: bottle-green squircle (30%) with a glossy flavor bubble and **방**. ㅇ may serve as bullet, loader or radio.

---

## 12. IMAGE AND PHOTO
Wet and round: soap film macro, soda fizz, condensation on green bottle glass, yuja and lime slices, pool caustics, night signage with large Hangul. People: candid, colored rim light, real skin tones. Out: chrome, frosted UI panels, matte concrete, paper textures, runes, gold.

---

## 13. MOTION
Soft springs. Six verbs (`Bangul-Motion`):

| Verb | Korean | Recipe |
|---|---|---|
| inflate | 불다 | scale 0→1, spring damping 8–11 |
| jelly | 말랑 | squash .86×1.12 → 1.14×.9 → 1 |
| pop | 톡 | element gone, 8 droplets, 600–800ms |
| merge | 꼭 | gooey join, ease in-out |
| float | 둥실 | rise with a sideways sway, 4–7s |
| ring | 동동 | one thin ring, 420ms |

Easing: `cubic-bezier(0.34,1.56,0.64,1)`. Durations: 180 quick, 420 medium, 6000 ambient. Page transition: a circle blown from a corner. Letters inflate one by one (3–5 frames apart). Hangul syllables fall and squash.

Forbidden: hard cuts between UI states, linear easing on touch, bubbles on every click, camera shake.

### Remotion (`npm run studio`, folder `bangul`)
`Bangul-Intro`, `-Guide`, `-Type`, `-App`, `-Motion`, `-Logo`, `-Banner` (1500×500), `-Social` (1080×1350). All accept `primary`; all except the intro also accept `dark` and `caustics`. Render with `--gl=angle` (the bubbles are WebGL).

---

## 14. VOICE AND MICROCOPY
Short, lowercase, cheerful, concrete. Titles end in a full stop. No exclamation marks, no emoji.

| Context | Text | Sound |
|---|---|---|
| welcome | sweet and sour. | |
| success | saved. a light pop. | 톡 |
| error | it burst. try once more. | 펑 |
| empty | nothing here yet. | 텅 |
| loading | fizzing… | 보글보글 |
| choice | pick today's taste. | |

### Approved Hangul
| Word | Reading | Meaning |
|---|---|---|
| 방울 | bangul | drop, bubble, little bell |
| 비눗방울 | binut-bangul | soap bubble |
| 새콤달콤 | saekom-dalkom | sweet and sour |
| 보글보글 | bogeul-bogeul | bubbling |
| 톡 · 펑 · 텅 | tok · peong · teong | tap, burst, hollow |
| 말랑 · 반짝 | mallang · banjjak | squishy, sparkle |
| 물 · 숨 · 빛 · 맛 | mul · sum · bit · mat | water, breath, light, taste |
| 탄산 · 유자 | tansan · yuja | carbonation, yuzu |

Use only real words, spelled as above. Ask a Korean reader to review new ones.

---

## 15. ACCESSIBILITY
- Contrast: section 2.5. The flavor is never text on day.
- Never rely on the flavor alone: marked controls also show a check, dot or knob position.
- Decorative Hangul: `aria-hidden`; meaningful Hangul: `lang="ko"` plus the translation.
- Visible focus always. The select works with arrows, Enter, space and Escape.
- `prefers-reduced-motion`: wobble, bursts and drift stop; states change without animation.
- Touch targets: buttons and checks are 44px or more. Chips (about 36px) and the small and default sliders (32–38px) are smaller: on touch screens use `.range--lg` or give them extra spacing.
- Bubbles never cover text that must be read.

---

## 16. ASSETS AND BRAND
```bash
npm run fonts                       # TTFs (includes Comfortaa and Bagel Fat One) for faithful PNGs
node tools/make-asset.mjs --concept bangul --type icon|badge|banner|wallpaper|og|social|avatar|pattern [--title T] [--primary #hex] [--png]
```
Brand: `bangul.` in Comfortaa 700 + a glossy bubble with 방. Clear space = half the bubble. Minimum bubble 24px; below 32px drop the Hangul.

---

## 17. WHAT MAKES THIS CONCEPT ITS OWN
- **The interface is made of bubbles**, not bubbles placed on an interface.
- **Soap-film depth:** inner colored light instead of borders, shadows or glass.
- **A flavor** that repaints everything.
- **Korean script and sound words** as art and as the voice of states.
- **Squishy, quiet behaviour:** springs everywhere, bursts only when marking.
- Shared with the others: one primary, own black and white, a title with a full stop, a structural script layer.

---

## 18. IMAGE PROMPTS (AI)
Full library: [`PROMPTS.md`](PROMPTS.md) (144 prompts). Base:
`sweet and sour bubble interface, deep bottle-green night, glossy soap bubbles with thin-film pink and cyan reflections, one acid lime accent, pill shapes and very round cards with colored inner glow and no borders, large rounded Korean Hangul as decoration, soft pool caustics`
Negatives: sharp corners, frosted glass, chrome, matte concrete, paper texture, runes, kanji, gold, gibberish Hangul, more than one accent.

---

## 19. MASTER PROMPT FOR FRONT-END AI (paste whole)
```
Build the UI in the BANGUL concept (sweet-and-sour bubble interface, Korean decoration).
- Page: <html data-theme="dark"><body class="even">. Night is the default.
- Night: canvas #08120E, card #11201A, text #F2F7E6, secondary #9DB3A5. Day: canvas #F4F9E6, card #FCFFF2, text #17261D, secondary #4D6455. Never #000/#fff.
- ONE flavor: --color-primary (default #C6FF1F). Alternatives #FF4FA3, #3DE0FF, #FFE14A. It is a fill: text on it is always #17261D. On day it is never text.
- Candy colors #FF4FA3, #3DE0FF, #FFE14A appear only inside reflections and glows.
- Shapes: controls are pills, cards radius 40, bubbles are circles. No sharp corners.
- Cards have NO border: box-shadow inset 14px 12px 34px -22px pink, inset -16px -14px 38px -22px flavor, inset -10px 14px 34px -26px cyan, plus 0 26px 50px -34px rgba(3,12,8,.7). No frosted glass, no backdrop-filter.
- Filled or marked things are glossy bubbles: white ellipse highlight top left, cyan reflection bottom right, pink bottom left, over the flavor.
- Typography: Comfortaa 500/700 for everything in Latin, lowercase, titles end with a full stop. Bagel Fat One only for large decorative Hangul (real words: 방울, 새콤달콤, 보글보글, 톡, 펑, 텅).
- Motion: cubic-bezier(0.34,1.56,0.64,1). Hover scale(1.07,.95). Click: jelly squash and one thin ring. Release small bubbles ONLY when a checkbox, radio or switch becomes checked. Respect prefers-reduced-motion.
- Slider: thick pill track filled with the flavor, tiny fizz dots in the fill, round glossy handle (20/30/42px), value in a small bubble above while hovering or focused.
- Select: pill trigger with a color bubble; the menu inflates from it; selected option is a filled pill with a check; keyboard support.
- States: success ✓ lime bubble "saved. a light pop."; error ! pink bubble "it burst. try once more."; empty soda bubble "nothing here yet.".
- UI labels in Latin; Hangul is decoration. Voice: short, cheerful, no exclamation marks or emoji.
- Accessibility: roles and aria-checked/pressed, visible focus, 44px targets.
Use tokens.css, components.css and ui.js when available. Deliver HTML+CSS with tokens in :root.
```

---

## 20. DELIVERY CHECKLIST
- [ ] Night theme works first; day works too
- [ ] One flavor; candy colors only in reflections
- [ ] Dark text on every flavor fill; no flavor text on day
- [ ] No `#000`/`#fff`
- [ ] No sharp corners; cards without borders
- [ ] No frosted glass or chrome
- [ ] Uniform on product screens
- [ ] Click is quiet; bubbles only on marking
- [ ] Hangul real, large and correctly spelled; UI in Latin
- [ ] Bubbles do not cover text
- [ ] Reduced motion respected; focus visible
- [ ] Contrast checked (section 2.5)

---

## 21. QUICK DECISION
| I need… | Use |
|---|---|
| playful, juicy, consumer, youth, habit | **Bangul** |
| urgency, data, devtools | Oriental Brutalismo |
| catalog, collection, museum seriousness | Galdr |
| calm, pause, journal, focus | Shizuka |

If the screen should make someone want to poke it, it is Bangul.

---

## 22. REPOSITORY MAP
| Path | What |
|---|---|
| `bangul/BANGUL.md` | this file |
| `bangul/MANUAL.md` | one file to send to any AI (generated) |
| `bangul/PROMPTS.md` | 144 prompts (generated) |
| `bangul/docs/` | guides 01–14 |
| `bangul/tokens/` | `tokens.json`, `tokens.css`, `components.css` |
| `bangul/examples/` | `showcase.html`, `app.html`, `bubbles.js`, `ui.js` |
| `bangul/reference/` | stills from the compositions, for style reference |
| `src/bangul/` | Remotion (`BubbleField`, `kit`, `parts`, 8 compositions) |
| `media/bangul-*` | rendered videos and banner |
