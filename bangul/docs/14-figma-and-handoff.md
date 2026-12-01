# 14. Figma and handoff

## Variables (collections)

| Collection | Variable | Value | CSS |
|---|---|---|---|
| Color | `surface/canvas` | #F4F9E6 | `--color-canvas` |
| Color | `surface/card` | #FCFFF2 | `--color-card` |
| Color | `ink/default` | #17261D | `--color-ink` |
| Color | `brand/flavor` | #C6FF1F | `--color-primary` |
| Color | `black` / `white` | #17261D / #FCFFF2 | `--color-black` / `--color-white` |
| Type | `font/display` | Comfortaa | `--font-display` |
| Type | `font/mono` | Nanum Gothic Coding | `--font-mono` |
| Radius | `radius/card` | 40 | `--radius-card` / `--geometry-chamfer` |

**Mode:** create a "primary: alt" mode where only `brand/primary` changes, to demonstrate swapping the primary.

## Text styles

| Style | Use |
|---|---|
| Display / XL, L | titles |
| Body / L, M | body |
| Mono / Label | labels, data |
| Deco / Hangul | large Hangul |

## Components (names)

`Button/default | primary | ghost`, `Field/default | focus | error`, `Card`, `Tag/default | primary`, `Toggle/off | on`, `Slider`, `Tabs`, `List item`, `Table row`, `Toast`, `Modal`, `Nav rail`, `Empty state`, `Hanko`, `Tategaki`.

Every component has a variant for each state (default, hover, focus, active, disabled, error, loading, empty where applicable).

## Auto layout

Spacing only on the 4 scale. Card padding 30px. 12-column grid, gap 24px.

## Token export

`tokens.json` → Tokens Studio / Style Dictionary:

```json
{
  "color": { "primary": { "value": "#C6FF1F", "type": "color" } },
  "radius": { "card": { "value": "40", "type": "borderRadius" } }
}
```

Import the file in the extension and apply it to the styles. To regenerate the CSS: `node tools/build-tokens.mjs`.

## Handoff

1. A "Specs" page with each component + states + measurements.
2. Frames named by screen (`Home / Desktop`, `Home / Mobile`).
3. Mono annotations with the token (`--color-primary`), not the hex.
4. Export icons as SVG (stroke `currentColor`).
5. Deliver together: `BANGUL.md`, `tokens/`, `examples/showcase.html`.

## Checklist

- [ ] No loose hex in the frames: everything bound to a variable.
- [ ] Components with all states.
- [ ] The "primary: alt" mode works.
- [ ] Contrast checked.
