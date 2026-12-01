# 07. Prompts for image generators

Prefix `/imagine prompt:` (Midjourney). In Flux, DALL-E or Gemini, remove the prefix and the `--ar` parameters, and ask for the format in the sentence.

## Variables

1. Subject in `[BRACKETS]`.
2. Main color: swap `#A31C1B` for another hex (`#F59E0B` amber, `#D4FF00` acid) if you want a variation. The original concept asks for red.

## Base (paste at the end of any prompt)

`oriental brutalist minimalist aesthetic, deep matte obsidian (#171717), dark graphite panels (#06110c), stark off-white (#dedfd7), single red accent (#A31C1B), 1px hairlines, dot matrix, '+' registration marks, vertical Japanese tategaki, Hanko seal, vast negative space ('Ma'), matte concrete and smoked glass, directional studio light, no plastic reflections, no neon`

## 01. System UI

`/imagine prompt: High-end modern UI design concept for [DESCRIBE THE APP], oriental brutalist minimalist aesthetic. Clean modular Bento Grid with translucent dark panels (#06110c), ultrafine 1px hairline borders, generous negative space ('Ma'). Deep obsidian background (#171717), crisp text (#dedfd7), muted technical grays, precise accents in red (#A31C1B). Bold grotesque headers with dry terminal periods, vertical Japanese tategaki columns, monospace data tags, '+' registration marks, dot matrix grid, rectangular Hanko seal badges. Figma UI showcase --ar 16:9`

## 02. Background

`/imagine prompt: Minimalist abstract backdrop, oriental brutalist editorial style. Deep obsidian canvas (#171717), subtle tonal panels (#06110c), thin 1px wireframe planes, dot matrix patterns, faint '+ + + +' sequences, levitating matte slate Bento blocks, vertical Japanese typography columns, a red Hanko seal (#A31C1B). Vast negative space, ultra clean --ar 16:9`

## 03. Icon / badge

`/imagine prompt: Graphic design icon badge featuring [OBJECT], isolated on deep matte black (#171717). Oriental brutalist minimalist identity. Bento frame, bold geometric silhouette, 1px wireframe rings, dot matrix, integrated Hanko seal in red (#A31C1B). Dark graphite (#06110c), stark white (#dedfd7). Sharp edges, high contrast vector asset --ar 1:1`

## 04. Editorial portrait

`/imagine prompt: Metaphysical surreal portrait of [PERSON/ACTION], contemporary editorial collage. The portrait is deconstructed into floating architectural slices and Bento modules (#06110c) on deep matte black (#171717). Stark white line elements, raw stone texture, vertical kanji tategaki, dot matrix overlays, '+' crosshairs, red Hanko accent (#A31C1B). Dramatic tactile lighting --ar 4:5`

## 05. Layout frame

`/imagine prompt: Minimalist editorial layout frame, oriental brutalist. Center is open dark negative space (#171717). Peripheral dark graphite panels, 1px hairlines, floating wireframe circles, '+' sequences, dot matrix, vertical tategaki along borders, a small Hanko seal (#A31C1B). Template for overlaying content --ar 16:9`

## 06. Banner with title

`/imagine prompt: Bold editorial banner with title "[TITLE].". Oriental brutalist composition. Monolithic grotesque lettering with a prominent dry terminal period, fine vertical Japanese columns, Bento paneling (#06110c), dot matrix, '+' marks, red Hanko badge (#A31C1B) --ar 16:9`

## 07. Banner without text

`/imagine prompt: Abstract hero banner, oriental brutalist, free of readable text. Floating monoliths, levitating spheres, razor-sharp planes in anti-gravity. Obsidian (#171717), graphite modules (#06110c), matte white accents (#dedfd7), hairlines, dot matrix, a single red Hanko slice (#A31C1B). Vast negative space --ar 16:9`

## 08. Software architecture

`/imagine prompt: Abstract technical architecture of [CONCEPT], oriental brutalist. Bento floating cubes (#06110c) connected by 1px circuits and data nodes. Obsidian background (#171717), white text with dry periods, vertical Japanese metadata tags, active pulses in red (#A31C1B), HUD '+' marks --ar 16:9`

## 09. Terminal / code

`/imagine prompt: Floating terminal window, oriental brutalist editorial. Dark glass Bento panel (#06110c), crisp 1px borders over an obsidian void (#171717). Code in red (#A31C1B) and white (#dedfd7), vertical Japanese metadata columns, dot matrix, '+' marks, red Hanko badges --ar 16:9`

## Useful negatives

`no neon, no cyberpunk glow, no gradients, no plastic gloss, no rainbow, no cartoon, no 3D bevel, no stock-photo faces, no gibberish text`

## Text in AI images

Models get letters wrong. Make the art without text (PROMPT 07) and compose the text with the script (`tools/make-asset.mjs`) or Remotion.
