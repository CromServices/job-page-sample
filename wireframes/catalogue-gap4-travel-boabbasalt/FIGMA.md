# Boab & Basalt Expeditions — Figma Build Record

- **Figma URL:** https://www.figma.com/design/Lt6n6vm6d10ekbOhWQitXy
- **File key:** `Lt6n6vm6d10ekbOhWQitXy`
- **Page ID:** `0:1` (`Boab & Basalt Expeditions`)
- **data-library-palette:** `deep-ocean / volcanic`
  - Light: `#E0F7FF` (bg), `#FFFFFF` (cards), `#0A1A4A` (ink & hero field), `#1446A0` (links/water), `#7FD4F5` / `#2A8FD8` (contours & strata), `#A10E0E` (primary CTA & markers with `#FFFFFF` text)
  - Dark: `#0D0D0D` (bg), `#0A1A4A` (cards), `#E0F7FF` (ink), `#7FD4F5` (links/water), `#FF4D1C` (primary CTA with `#0D0D0D` text), `#FFB347` (active day highlight)
- **Fonts used:** `Space Grotesk` (headings), `Inter` (body & UI, tabular figures where needed). No serif fonts; `DM Mono` removed.

## Frame Node IDs (updated in Fix Pass 1)
- `Desktop 1440 · Home`: `2:2` (`1440 x 2194`)
- `Desktop 1440 · Quote & Custom Form`: `2:93` (`1440 x 1071`)
- `Mobile 390 · Home & Quote`: `2:167` (`390 x 893`)
- `Interactive States Strip`: `2:195` (`812 x 290`)

## Image Slots & `upload_assets` Status
| Slot Name | Node ID | Image File | `upload_assets` Status |
|---|---|---|---|
| `img-travel-gorge` (desktop hero) | `2:18` | `images/travel-gorge.jpg` | Filled (imageHash preserved from `1:19`) |
| `img-travel-camp` (desktop day 1) | `2:66` | `images/travel-camp.jpg` | Filled (imageHash preserved from `1:67`) |
| `img-travel-ridge` (desktop treks) | `2:77` | `images/travel-ridge.jpg` | Filled (imageHash preserved from `1:78`) |
| `img-travel-gorge` (mobile hero) | `2:180` | `images/travel-gorge.jpg` | Filled (imageHash preserved from `1:179`) |

## Fix Pass 1 Summary
- Removed all invented figures, per-day km/m distances, elevation numbers, gram weights, guide names, invented day place names, coordinates, and `Dry Window` labels.
- Fixed mobile 390px header to one clean top row (wordmark, theme toggle, menu toggle) with collapsible nav drawer.
- Replaced `✓`, `⚑`, `✕` glyphs with inline SVG icons and plain status words (`Open`, `Last places`, `Waitlist`).
- Removed infinite contour drift animation; kept static contour pattern, `:hover`/`:active` states, and `prefers-reduced-motion` block.
- Dropped `DM Mono` completely in favour of `Space Grotesk` and `Inter`.
- Re-screenshotted all 4 frames (`2:2`, `2:93`, `2:167`, `2:195`) and verified clean dimensions.
