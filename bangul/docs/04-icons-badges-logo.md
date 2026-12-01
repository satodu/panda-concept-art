# 04. Icons, badges and logo

- **App icon:** bottle-green squircle (30%), a glossy flavor bubble, **방** in bottle ink.
- **Avatar:** the same in a circle.
- **Badge:** a large soap bubble holding `bangul.` and 방울.
- **Logo:** glossy bubble + `bangul.` Comfortaa 700. Below 32px drop the Hangul.
- **UI icons:** 2.4–2.6px stroke, round cap and join, 24px, `currentColor`.

```bash
node tools/make-asset.mjs --concept bangul --type icon --png
node tools/make-asset.mjs --concept bangul --type badge --title "fizz club" --png
```
Remotion: `Bangul-Logo` (drops merge, the seal appears, the letters inflate).
