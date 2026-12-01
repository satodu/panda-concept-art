# 03. UI and components

CSS in `tokens/components.css`, behaviour in `examples/ui.js`, examples in `examples/showcase.html` and `examples/app.html`.

| Component | Rule |
|---|---|
| Card | no border; pink, flavor and soda inner glows; radius 40 |
| Button | pill; one `--primary` per view |
| Marked (chip, check, radio, switch, day) | glossy bubble in the flavor |
| Field | pill, 2px `line`, flavor halo on focus |
| Slider | `.range` in `--sm` 20, default 30, `--lg` 42px; fizz in the fill, value bubble |
| Select | menu inflates from the trigger; keyboard support |
| Bubble | avatar, state and hero (`--size`) |
| Loader | `.fizz`, needs the `#goo` filter |
| Patchwork | `.jogakbo` (조각보) |

Setup: `<html data-theme="dark">`, `<body class="even">`. Remove `even` for wild shapes.
States and screen patterns: sections 8 and 9 of `BANGUL.md`.
