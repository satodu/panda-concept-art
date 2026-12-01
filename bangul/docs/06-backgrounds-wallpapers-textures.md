# 06. Backgrounds, wallpapers and textures

- **Base:** canvas + three soft blobs (flavor, pink, soda) at 14–22% on night.
- **Bubbles:** at most four large, kept to the sides; the rest fizz.
- **Giant Hangul:** 방울, 톡 or 투명-size words as the background layer, solid, one per view.
- **Caustics (optional):** pool light for heroes; off behind text and in calm versions.
- **Wallpaper (3840×2160):** one hero bubble, 방울 at 12%, fizz.
- **Pattern:** bubbles of very different sizes on night canvas, no grid.
- Never flat white, never stock photos, never frosted panels.
```bash
node tools/make-asset.mjs --concept bangul --type wallpaper --png
node tools/make-asset.mjs --concept bangul --type pattern --png
```
