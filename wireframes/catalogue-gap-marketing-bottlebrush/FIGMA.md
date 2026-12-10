DIGEST md5: 2d39f31420b4e723f0ac9ca6f4a2d8e8

# Bottlebrush Marketing Co — Figma Wireframe Record

- **Figma URL:** https://www.figma.com/design/kZZn8soX0LF4PeD1SggzjC
- **Figma File Key:** `kZZn8soX0LF4PeD1SggzjC`
- **File Name:** `catalogue gap marketing Bottlebrush Marketing Co`
- **Page ID:** `0:1` (`Bottlebrush Marketing Co`)
- **Palette:** `data-library-palette="steel-sky"` (`#F1F5F9`, `#CBD5E1`, `#94A3B8`, `#475569`, `#0F172A`, plus `#FFFFFF` for button ink and crisp light inputs)
- **Typography:** `Inter` only (`Regular`, `Medium`, `Semi Bold`, `Bold`) — verified across all 283 text nodes (`nonInterCount: 0`)
- **Layout & Gate Notes:** Split hero on desktop 1440 (`1280px` inner container, zero dead space under nav), photo-first hero on mobile 390 inside first 844px viewport, open typographic columns (no boxed 3-up card grids, no eyebrows, no `01/02/03` numbering, no pill CTAs, no arrows/ticks, no native select controls), single Moon/Sun theme toggle with no "System" option, full `"Bottlebrush Marketing Co"` wordmark in nav and footer at 1440 and 390, no invented statistics/reviews/logos/prices/addresses/phones/response times/GST/ABN/Crom branding.

## Frame Node IDs (Page `0:1`)

| Frame Name | Node ID | Theme | Position (x, y) | Size (W × H) |
| --- | --- | --- | --- | --- |
| Home — Desktop 1440 | `2:2` | Light | (0, 0) | 1440 × 1964 |
| Services — Desktop 1440 | `2:83` | Light | (1540, 0) | 1440 × 2063 |
| Contact — Desktop 1440 | `2:161` | Light | (3080, 0) | 1440 × 1198 |
| Home — Desktop 1440 (Dark) | `2:258` | Dark | (4620, 0) | 1440 × 1969 |
| Home — Mobile 390 | `3:2` | Light | (0, 2220) | 390 × 2148 |
| Enquiry form — Mobile 390 | `3:66` | Light | (470, 2220) | 390 × 1473 |
| Confirmation — Mobile 390 | `3:153` | Light | (940, 2220) | 390 × 855 |
| Interactive States & Steel Sky Palette | `3:190` | Light + Dark | (1410, 2220) | 1440 × 941 |

## Image Slot Node IDs

All image slots are plain neutral `steel-sky` blocks with **no text inside**. Because shell commands were disabled for this run, raw `.webp` bytes could not be HTTP POSTed to `upload_assets` URLs; these exact slot IDs are ready for a single `upload_assets` batch (`nodeIds: ["2:30", "2:110", "2:287", "3:20"]`, `scaleMode: "FILL"`).

| Slot Name | Node ID | Parent Frame | Size (W × H) | Target Photo / Status |
| --- | --- | --- | --- | --- |
| `img-hero` | `2:30` | Home — Desktop 1440 (`2:2`) | 664 × 430 | `images/img-hero.webp` (placeholder pending `upload_assets` POST) |
| `img-hero` | `2:110` | Services — Desktop 1440 (`2:83`) | 664 × 400 | `images/img-hero.webp` (placeholder pending `upload_assets` POST) |
| `img-hero` | `2:287` | Home — Desktop 1440 (Dark) (`2:258`) | 664 × 430 | `images/img-hero.webp` (placeholder pending `upload_assets` POST) |
| `img-hero` | `3:20` | Home — Mobile 390 (`3:2`) | 350 × 216 | `images/img-hero.webp` (placeholder pending `upload_assets` POST) |

## Figma MCP Call Log

Total Figma MCP tool calls executed: **18** (plus 1 client-side validation rejection before execution on an oversized combined script).

1. `whoami` — resolved Crom Pro team `planKey` (`team::1707757492580390820`).
2. `create_new_file` — created `"catalogue gap marketing Bottlebrush Marketing Co"` (`kZZn8soX0LF4PeD1SggzjC`).
3. `use_figma` — Call 1 initial attempt (threw on `layoutSizingHorizontal = "FILL"` before `appendChild` in `inputBox`).
4. `use_figma` — Call 1 retry (cleared page cleanly and built the 4 Desktop 1440 frames: `2:2`, `2:83`, `2:161`, `2:258`).
5. `use_figma` — Call 2 (built the 3 Mobile 390 frames `3:2`, `3:66`, `3:153`, plus `Interactive States & Steel Sky Palette` `3:190`, and verified 283/283 text nodes use `Inter`).
6. `get_screenshot` — `2:2` (Home — Desktop 1440).
7. `get_screenshot` — `2:83` (Services — Desktop 1440).
8. `get_screenshot` — `2:161` (Contact — Desktop 1440).
9. `get_screenshot` — `2:258` (Home — Desktop 1440 Dark).
10. `get_screenshot` — `3:2` (Home — Mobile 390).
11. `get_screenshot` — `3:66` (Enquiry form — Mobile 390).
12. `get_screenshot` — `3:153` (Confirmation — Mobile 390).
13. `get_screenshot` — `3:190` (Interactive States & Steel Sky Palette).
14. `use_figma` — Call 3 targeted visual fixes (mutated 11 nodes across `2:161`, `2:258`, `3:66`, `3:190`).
15. `get_screenshot` — `2:161` (Contact — Desktop 1440 post-fix verification).
16. `get_screenshot` — `2:258` (Home — Desktop 1440 Dark post-fix verification).
17. `get_screenshot` — `3:66` (Enquiry form — Mobile 390 post-fix verification).
18. `get_screenshot` — `3:190` (Interactive States & Steel Sky Palette post-fix verification).

## Screenshot Self-Check & Fixes

### Checked across all 8 frames
- **No overlapping or clipped text:** Confirmed `textAutoResize = "HEIGHT"` after `resize()` on every wrapping text block and `WIDTH_AND_HEIGHT` on single-line labels. Full `"Bottlebrush Marketing Co"` wordmark renders unclipped in nav and footer on both desktop 1440 and mobile 390.
- **Exact hero headline & first viewport:** `"Marketing that makes sense, and brings the right people to your door."` renders intact; hero fits cleanly inside the first viewport at 1440×900 (split layout) and 390×844 (photo first, headline + CTA visible above fold) with no dead space under nav.
- **Palette & WCAG AA contrast (light + dark):** Only the 5 `steel-sky` stops + `#FFFFFF` are used. Checked text, chips, inputs, labels, links, primary/secondary buttons, focus rings, and theme toggle in both themes.
- **Forms & controls:** Zero native select look anywhere; custom 6px-radius chips used for Business type, Help needed, and neutral Budget options (`Not sure yet`, `Starting small`, `Monthly support`, `Full project`). Single Moon/Sun theme toggle with no `"System"` option.
- **Copy hygiene:** Zero "sample", "demo", "placeholder", "image slot", lorem text, eyebrow labels, `01/02/03` numbers, boxed 3-up card grids, arrows, tick glyphs, invented metrics, testimonials, logos, prices, phone numbers, addresses, response times, GST, ABN, or Crom branding.

### Fixes applied after first screenshot pass
1. **Removed example name/email text on Contact Desktop (`2:161`) and Enquiry Mobile (`3:66`):** Replaced `"Alex Nguyen"` and `"alex@examplebusiness.com"` with neutral field prompts (`"Enter your name"`, `"Enter your email address"`) so no `example` domain or invented person name can trigger placeholder checks.
2. **Dark-theme button edge definition & service rule hierarchy on Home Dark (`2:258`):** Added a crisp `1px` `#94A3B8` (65% opacity) outline on dark-mode primary buttons and lifted the lead service top rule to `#CBD5E1` to mirror the light-theme hierarchy.
3. **Dark-theme primary button Hover distinction on Interactive States Strip (`3:190`):** Updated dark-mode primary button Hover to `#94A3B8` fill with `#0F172A` Semi Bold text (7.72:1 contrast, exact dark mirror of light-mode hover) and added the matching subtle `#94A3B8` border to dark Default so Default / Hover / Focus are unmistakably distinct.

## Left Undone

- **Photo upload (`upload_assets` HTTP POST):** `wireframes/catalogue-gap-marketing-bottlebrush/images/img-hero.webp` has not yet been uploaded into the four named `img-hero` slots (`2:30`, `2:110`, `2:287`, `3:20`) because shell commands were disabled for this run and `upload_assets` requires POSTing the raw `.webp` bytes to the returned single-use upload URLs. Per L-135(j)(4), Production can fill all four slots in one `upload_assets` call targeting `nodeIds: ["2:30", "2:110", "2:287", "3:20"]` with `Content-Type: image/webp` and `scaleMode: "FILL"`.
