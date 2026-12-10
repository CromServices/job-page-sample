# Wrenhollow Photography — Catalogue Gap Showcase (Figma)

- **Figma file URL:** https://www.figma.com/design/ZPaurpfyi0rGo8Td05kaKB
- **File name:** `catalogue gap photographer Wrenhollow Photography`
- **File key:** `ZPaurpfyi0rGo8Td05kaKB`
- **Page:** `Wrenhollow Photography — Showcase` (page id: `0:1`)
- **Palette attribute:** `data-library-palette="rose-gold"`
  - Light theme stops: `#FFF4EC` (page ground), `#F8D7C9` (soft bands/cards/chips/slot fill), `#E8A598` (hairlines/focus halos), `#C27C7E` (borders/secondary accent), `#7A4A57` (text and single primary action colour; `#5E3642` hover stop)
  - Matching dark theme stops (derived from `#7A4A57` + rose-gold ramp): `#2B181E` (ground), `#3D232B` (surface), `#7A4A57` (primary action; `#8F5968` hover), `#C27C7E` (borders), `#E8A598` (focus rings/links), `#F8D7C9` (secondary text), `#FFF4EC` (primary text)
- **Typography:** Inter only (`Regular`, `Medium`, `Semi Bold`, `Bold`)

## Frames on Page (`0:1`)

| Frame | Node ID | Position (x, y) | Size (w × h) |
| --- | --- | --- | --- |
| Home — Desktop (1440) | `1:2` | 0, 0 | 1440 × 2064 |
| Home — Mobile (390) | `1:105` | 1520, 0 | 390 × 2129 |
| Weddings Portfolio — Desktop (1440) | `1:172` | 1990, 0 | 1440 × 2242 |
| Booking — Mobile (390) | `1:231` | 3510, 0 | 390 × 1248 |
| Confirmation — Mobile (390) | `1:320` | 3980, 0 | 390 × 843 |
| Contact — Desktop (1440) | `1:368` | 4450, 0 | 1440 × 876 |
| Interactive States & Dark Theme Strip | `1:438` | 0, 2362 | 1440 × 846 |

## Image Slots (slot name -> node id)

All 15 image slot rectangles across the frames (covering all 8 photo-plan assets) were filled in a single `upload_assets` call (`scaleMode: "FILL"`).

| Slot name | Frame | Node ID | Dimensions | Uploaded photo | Status |
| --- | --- | --- | --- | --- | --- |
| `img-hero` | Home — Desktop (1440) | `1:31` | 624 × 416 | `images/img-hero.jpg` | Filled (HTTP 200) |
| `img-wedding` | Home — Desktop (1440) | `1:50` | 381 × 254 | `images/img-wedding.jpg` | Filled (HTTP 200) |
| `img-event` | Home — Desktop (1440) | `1:55` | 381 × 254 | `images/img-event.jpg` | Filled (HTTP 200) |
| `img-portrait` | Home — Desktop (1440) | `1:60` | 381 × 254 | `images/img-portrait.jpg` | Filled (HTTP 200) |
| `img-family` | Home — Desktop (1440) | `1:65` | 510 × 340 | `images/img-family.jpg` | Filled (HTTP 200) |
| `img-hero` | Home — Mobile (390) | `1:122` | 350 × 233 | `images/img-hero.jpg` | Filled (HTTP 200) |
| `img-wedding` | Home — Mobile (390) | `1:139` | 350 × 233 | `images/img-wedding.jpg` | Filled (HTTP 200) |
| `img-event` | Home — Mobile (390) | `1:143` | 350 × 233 | `images/img-event.jpg` | Filled (HTTP 200) |
| `img-portrait` | Home — Mobile (390) | `1:147` | 350 × 233 | `images/img-portrait.jpg` | Filled (HTTP 200) |
| `img-wedding` | Weddings Portfolio — Desktop (1440) | `1:202` | 1200 × 680 | `images/img-wedding.jpg` | Filled (HTTP 200) |
| `img-gallery-couple` | Weddings Portfolio — Desktop (1440) | `1:205` | 740 × 493 | `images/img-gallery-couple.jpg` | Filled (HTTP 200) |
| `img-gallery-detail` | Weddings Portfolio — Desktop (1440) | `1:207` | 432 × 288 | `images/img-gallery-detail.jpg` | Filled (HTTP 200) |
| `img-event` | Weddings Portfolio — Desktop (1440) | `1:212` | 586 × 390 | `images/img-event.jpg` | Filled (HTTP 200) |
| `img-hero` | Weddings Portfolio — Desktop (1440) | `1:213` | 586 × 390 | `images/img-hero.jpg` | Filled (HTTP 200) |
| `img-studio` | Contact — Desktop (1440) | `1:394` | 480 × 320 | `images/img-studio.jpg` | Filled (HTTP 200) |

## Figma Tool Call Count (5 / 5 hard budget)

1. `whoami` — resolved Crom team `planKey` (`team::1707757492580390820`).
2. `create_new_file` — created `catalogue gap photographer Wrenhollow Photography` (`ZPaurpfyi0rGo8Td05kaKB`).
3. `use_figma` — built all 7 frames, auto-layout hierarchy, Light & Dark interactive states strip, and all 15 named image slots in one call (`payload.js`).
4. `upload_assets` — requested 15 single-use upload URLs (`nodeIds` for all 15 slots, `scaleMode: "FILL"`) and POSTed all 15 JPEG payloads via `python3` (all 15 succeeded with HTTP 200).
5. `get_screenshot` — rendered page `0:1` (`2048×1116` preview) to visually inspect all frames and image fills.

## Generated Photos (8 JPGs, all 1248 × 832, 3:2)

1. `img-hero`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-hero.jpg`
2. `img-wedding`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-wedding.jpg`
3. `img-event`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-event.jpg`
4. `img-portrait`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-portrait.jpg`
5. `img-family`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-family.jpg`
6. `img-gallery-detail`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-gallery-detail.jpg`
7. `img-gallery-couple`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-gallery-couple.jpg`
8. `img-studio`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-studio.jpg`

## Upload Status

- **`upload_assets` succeeded for all 15 slots (8 unique photos).** Verified in the `get_screenshot` render of page `0:1`: every image frame displays its intended natural-light photo with clean `FILL` cropping and no placeholders or text overlays.

## Left Undone / Known Visual Issue

- **Multi-line text height clamping (spotted in call 5 `get_screenshot`, not patched to stay strictly within the 5-call hard budget):**
  - In `payload.js`, the `txt()` helper called `t.resize(opts.w, 20)` *after* `t.textAutoResize = "HEIGHT"`. In the Figma Plugin API, `resize()` resets `textAutoResize` to `"NONE"` (fixed 20 px height), so wrapped headings and body paragraphs visually overflow their 20 px box and overlap the sibling element directly underneath them across the content frames (while all photos, single-line controls, nav bars, footers, booking chips/grid, and the Light + Dark interactive states strip render cleanly).
  - **One-call fix if a follow-up `use_figma` pass is run:** load the four Inter styles, set `t.textAutoResize = "HEIGHT"` on every `TEXT` node whose `textAutoResize === "NONE"` (preserving its fixed width so auto-layout expands vertically around wrapped text), and reposition `Interactive States & Dark Theme Strip` (`1:438`) to `y = maxBottom + 120`.
