# Product images

Put real preview images here, then set each image's `src` in `config/product.ts`
(for example `src: "/assets/showcase/transitions.webp"`). Until `src` is set, the site
shows a labelled placeholder in that spot.

| Slot (config/product.ts) | Ratio | What to add |
|---|---|---|
| categories → transitions → showcase.image | 16:10 | Still frame / contact sheet from the transition packs |
| lutBeforeImage | 16:10 | An ungraded (flat) frame |
| categories → luts → showcase.image | 16:10 | The same frame after one of the bundle's LUTs |
| categories → sfx → showcase.image | 16:10 | Timeline screenshot using the sound effects |
| categories → vfx → showcase.image | 16:10 | Fire / smoke / light-leak overlay still |
| categories → plugins → showcase.image | 16:10 | Screenshot of a plugin or tool that is actually included |

Use WebP or AVIF, about 1600 × 1000 px. Only use images you own or are licensed to use.
