DIGEST md5: 2d39f31420b4e723f0ac9ca6f4a2d8e8

# Southside Wedding Photography — Catalogue Gap Showcase (Figma)

- **Figma file URL:** https://www.figma.com/design/5zeVlSctSYgM722YQp4kLZ
- **File key:** `5zeVlSctSYgM722YQp4kLZ`
- **Cloud file title:** `Wrenhollow Photography — Catalogue Showcase` *(cannot be renamed via Figma MCP or Plugin API — see "Anything Left Undone" below; target title: `catalogue gap rebuild photographer Southside Wedding Photography`)*
- **Page:** `Southside Wedding Photography — Showcase` (page id: `0:1`)
- **Palette attribute:** `data-library-palette="rose-gold"`
  - Light theme stops (`modules/design/palettes/palettes.md` #6 Rose Gold): `#FFF4EC` (page ground), `#F8D7C9` (soft bands/cards/chips), `#E8A598` (hairlines/focus halos), `#C27C7E` (borders/secondary accents), `#7A4A57` (text and single primary action colour; `#5E3642` hover, `#4A2933` active)
  - Matching dark theme stops (derived from `#7A4A57` + Rose Gold ramp, all text pairs WCAG AA >= 5.11:1): `#2B181E` (ground), `#3D232B` (surface), `#7A4A57` (primary action; `#8F5968` hover, `#653B47` active), `#C27C7E` (borders), `#E8A598` (focus rings/links), `#F8D7C9` (secondary text), `#FFF4EC` (primary text)
- **Variables collection:** `Southside Wedding Photography — Rose Gold` (`VariableCollectionId:1:2`, 10 semantic color variables across `Light` and `Dark` modes with explicit scopes)
- **Typography (L-114(4) approved sans only, zero serif):**
  - Display / headings: `Bricolage Grotesque` (`SemiBold`)
  - Body / UI: `Inter` (`Regular`, `Medium`, `Semi Bold`, `Bold`)
- **Controls & Slop-Gate Compliance (L-118, L-139, `motion-texture.css`):**
  - Primary/secondary buttons, toggle chips, inputs, and icon buttons use `6px` corner radius (`10px` focus ring) — zero `999px` pill CTAs (`O-PILLS`).
  - Zero `01 / 02 / 03` numbered section labels (`C-NUMBERED`), zero eyebrow labels (`C-EYEBROW`), zero italic/highlighted headline spans, zero arrow glyphs on CTAs, zero native `<select>` controls (`L-139`).
  - Zero invented prices, reviews, calendar dates, addresses, phone numbers, or method claims (`L-101`, `L-103`, `L-135(l)`, `L-135(j)(5)`).
  - Mobile hero places the meadow photograph first at full `390px` width directly below the nav (`L-109`, `L-135(d)(4)`), keeping photo + headline + lead line + primary CTA comfortably inside `844px`.

## FIX Pass Summary (10 Dec 2026)

### Root Cause of the Contact Desktop Logo Clip
- Direct inspection of `Contact — Desktop (1440)` (`1:381`) vs `Home — Desktop (1440)` (`1:13`) and `Weddings Portfolio — Desktop (1440)` (`1:183`) showed the logo text layer (`1:384`) had identical auto-layout properties (`textAutoResize: "WIDTH_AND_HEIGHT"`, `textTruncation: "DISABLED"`, `w: 240`, `renderBounds.width: 237.75`) and rendered the full trailing `"y"` at 1440px in a fresh `get_screenshot`.
- However, `payload.js`'s `al()` helper only ran `if (o.clip) f.clipsContent = true` and never turned off Figma's default `clipsContent = true` on newly created auto-layout frames. Every `Navigation`, `Nav Inner`, `Footer`, `Footer Inner`, `Brand Note`, and `Dark Nav Preview` frame therefore had `clipsContent: true` enabled by default, combined with `-1%` negative letter-spacing on the variable font `Bricolage Grotesque` (`opsz: 14`), leaving a tight clipping edge at downscaled export widths or with longer brand names.
- Additionally, renaming to the 7-character-longer `"Southside Wedding Photography"` (29 chars vs 22 chars) would have overflowed the `390px` mobile nav (`~270px` text + `96px` controls > `350px` inner width) if left at `17px` and `20px` side padding.

### What Was Changed (In-Place on `5zeVlSctSYgM722YQp4kLZ` + `payload.js`)
1. **Business rename (`Wrenhollow Photography` → `Southside Wedding Photography`):**
   - Renamed page `0:1` to `Southside Wedding Photography — Showcase`.
   - Renamed variable collection `VariableCollectionId:1:2` to `Southside Wedding Photography — Rose Gold`.
   - Replaced all 14 text nodes and matching layer names across all 7 frames: 3 desktop nav wordmarks (`1:16`, `1:186`, `1:384`), 3 desktop footer wordmarks (`1:103`, `1:235`, `1:444`), 3 mobile nav wordmarks (`1:113`, `1:245`, `1:334`), 3 mobile footer wordmarks (`1:177`, `1:325`, `1:375`), 1 dark nav preview wordmark (`1:624`), and 1 confirmation card body paragraph (`1:349`).
   - Verified `0` remaining occurrences of `wrenhollow` (case-insensitive) in page names, variable collections, variables, layer names, or text characters.
2. **Clip prevention & wordmark sizing:**
   - Disabled `clipsContent` (`false`) on all nav and footer wrapper frames (`Navigation`, `Nav Inner`, `Footer`, `Footer Inner`, `Brand Note`, `Dark Nav Preview`) while keeping `clipsContent: true` on top-level screen frames and the `12px`-rounded `Dark Theme Page Preview` card (`1:622`).
   - Enforced `textAutoResize = "WIDTH_AND_HEIGHT"`, `textTruncation = "DISABLED"`, `layoutSizingHorizontal = "HUG"`, and `layoutSizingVertical = "HUG"` on every wordmark; kept `textAutoResize = "HEIGHT"` + `layoutSizingVertical = "HUG"` on wrapping body copy (`1:349`).
   - Tuned desktop nav wordmark letter-spacing to `-0.5%` (`20px`, `313px` wide, `182px` gap to `Nav Links`).
   - Tuned mobile nav (`Nav Inner` side padding `16px`, wordmark `15.5px`, letter-spacing `-1.5%`, `240px` wide) so `"Southside Wedding Photography"` fits cleanly on a single line with a `22px` gap before the `96px` theme-toggle + menu controls (keeping `44×44` touch targets intact).
3. **`payload.js` updated:**
   - Changed `al()` to set `f.clipsContent = !!o.clip` explicitly, updated `txt()`/`T()` to enforce `textTruncation = "DISABLED"` and `HUG` sizing for single-line labels, and updated all business names and nav wordmark metrics to match the fixed Figma file.

## Frames on Page (`0:1`)

| Frame | Node ID | Position (x, y) | Size (w × h) |
| --- | --- | --- | --- |
| Home — Desktop (1440) | `1:13` | 0, 0 | 1440 × 2136 |
| Home — Mobile (390) | `1:110` | 1520, 0 | 390 × 3017 |
| Weddings Portfolio — Desktop (1440) | `1:183` | 1990, 0 | 1440 × 2316 |
| Booking — Mobile (390) | `1:242` | 3510, 0 | 390 × 1351 |
| Confirmation — Mobile (390) | `1:331` | 3980, 0 | 390 × 1029 |
| Contact — Desktop (1440) | `1:381` | 4450, 0 | 1440 × 913 |
| Interactive States & Dark Theme Strip | `1:451` | 0, 3137 | 1440 × 875 |

## Image Slots (slot name -> node id)

All 16 existing image slots remain filled with the 8 cohesive natural-light photos in `images/` (no images regenerated or modified).

| Slot name | Frame | Node ID | Dimensions | Photo in `images/` | Status |
| --- | --- | --- | --- | --- | --- |
| `img-hero` | Home — Desktop (1440) | `1:42` | 640 × 440 | `images/img-hero.jpg` | Filled (preserved) |
| `img-wedding` | Home — Desktop (1440) | `1:61` | 381 × 254 | `images/img-wedding.jpg` | Filled (preserved) |
| `img-event` | Home — Desktop (1440) | `1:66` | 381 × 254 | `images/img-event.jpg` | Filled (preserved) |
| `img-portrait` | Home — Desktop (1440) | `1:71` | 381 × 254 | `images/img-portrait.jpg` | Filled (preserved) |
| `img-family` | Home — Desktop (1440) | `1:76` | 510 × 340 | `images/img-family.jpg` | Filled (preserved) |
| `img-hero` | Home — Mobile (390) | `1:122` | 390 × 250 | `images/img-hero.jpg` | Filled (preserved) |
| `img-wedding` | Home — Mobile (390) | `1:144` | 350 × 233 | `images/img-wedding.jpg` | Filled (preserved) |
| `img-event` | Home — Mobile (390) | `1:148` | 350 × 233 | `images/img-event.jpg` | Filled (preserved) |
| `img-portrait` | Home — Mobile (390) | `1:152` | 350 × 233 | `images/img-portrait.jpg` | Filled (preserved) |
| `img-family` | Home — Mobile (390) | `1:156` | 310 × 206 | `images/img-family.jpg` | Filled (preserved) |
| `img-wedding` | Weddings Portfolio — Desktop (1440) | `1:213` | 1200 × 680 | `images/img-wedding.jpg` | Filled (preserved) |
| `img-gallery-couple` | Weddings Portfolio — Desktop (1440) | `1:216` | 740 × 493 | `images/img-gallery-couple.jpg` | Filled (preserved) |
| `img-gallery-detail` | Weddings Portfolio — Desktop (1440) | `1:218` | 432 × 288 | `images/img-gallery-detail.jpg` | Filled (preserved) |
| `img-event` | Weddings Portfolio — Desktop (1440) | `1:223` | 586 × 390 | `images/img-event.jpg` | Filled (preserved) |
| `img-hero` | Weddings Portfolio — Desktop (1440) | `1:224` | 586 × 390 | `images/img-hero.jpg` | Filled (preserved) |
| `img-studio` | Contact — Desktop (1440) | `1:407` | 480 × 320 | `images/img-studio.jpg` | Filled (preserved) |

## Figma Tool Call Log (FIX Pass — 13 calls total)

1. `create_session` — opened session `12a2813c-3447-41a2-a264-4051b189efc9` on `5zeVlSctSYgM722YQp4kLZ`.
2. `use_figma` (read-only) — inspected page, variable collection, fonts, all 14 `Wrenhollow` nodes, and compared `Home`, `Weddings`, and `Contact` desktop nav structures.
3. `get_screenshot` — pre-fix check of `Contact — Desktop (1440)` (`1:381`, 1440×913).
4. `use_figma` (write + audit) — renamed page `0:1`, variable collection `VariableCollectionId:1:2`, and all 14 text/layer nodes to `Southside Wedding Photography`; disabled `clipsContent` on nav/footer containers; tuned desktop/mobile nav wordmarks; ran full structural audit (`0` leftover Wrenhollow, `0` `NONE`/`TRUNCATE`, `0` clipped children, `0` layout overlaps).
5. `get_screenshot` × 7 — post-fix visual check of every frame: `1:381` (Contact Desktop), `1:13` (Home Desktop), `1:110` (Home Mobile), `1:183` (Weddings Portfolio Desktop), `1:242` (Booking Mobile), `1:331` (Confirmation Mobile), and `1:451` (Interactive States & Dark Theme Strip).
6. `use_figma` (targeted polish) — restored `clipsContent = true` on `Dark Theme Page Preview` (`1:622`) after screenshot inspection caught its square inner dark nav bar slightly overhanging the `12px` rounded card corners.
7. `get_screenshot` — post-polish check of `Interactive States & Dark Theme Strip` (`1:451`, 1440×875) confirming crisp rounded corners and unclipped wordmark.

*(Original build pass used 11 calls: `whoami`, `create_new_file`, `create_session`, `use_figma` × 2, `upload_assets`, `get_screenshot` × 5.)*

## Screenshot & Structural Verification

- **Structural audit (post-fix):** `246` text nodes (`62` `HEIGHT`, `184` `WIDTH_AND_HEIGHT`, `0` `NONE`, `0` `TRUNCATE`), `0` leftover `Wrenhollow` references, `0` clipped children, `0` layout/text overlaps (only the 4 Sun SVG icon inner circle/ray vectors overlap each other as expected).
- **All 7 frames visually inspected via `get_screenshot`:**
  - `Contact — Desktop (1440)` (`1:381`): full `"Southside Wedding Photography"` wordmark crisp in both nav (`313px`, `182px` clear gap to links) and footer; form chips, inputs, studio photo, and contrast all clean.
  - `Home — Desktop (1440)` (`1:13`): full wordmark in nav and footer; hero headline `"Hold on to the laugh nobody posed for."`, split layout, 5 photos, chips, and 3 unnumbered steps clean with zero overlap.
  - `Home — Mobile (390)` (`1:110`): full `"Southside Wedding Photography"` fits on one line in mobile nav (`240px`, `22px` gap before the two `44×44` icon buttons) and footer; photo-first hero fits inside `844px`.
  - `Weddings Portfolio — Desktop (1440)` (`1:183`): full wordmark in nav and footer; editorial 5-photo gallery and closing booking band clean.
  - `Booking — Mobile (390)` (`1:242`): full wordmark in mobile nav and footer; all custom session/weekday/time chips (no native selects) and focused/default inputs clean.
  - `Confirmation — Mobile (390)` (`1:331`): full wordmark in nav, footer, and updated body copy (`"Thank you for writing to Southside Wedding Photography. We have your session preferences and will check open dates for you."`); single-line heading `"Your session request is in"`, zero overlap.
  - `Interactive States & Dark Theme Strip` (`1:451`): light and dark state strips WCAG AA clear; caught and fixed `Dark Theme Page Preview` (`1:622`) corner clipping in a follow-up pass and verified crisp in the final screenshot.

## Anything Left Undone

- **Figma cloud file title:** The Figma MCP toolset has no file-rename tool and the Plugin API rejects `figma.root.name = ...` (`Error: in set_name: Setting the document name is currently not supported`). The cloud file title in Figma's file browser therefore still reads `Wrenhollow Photography — Catalogue Showcase` and needs a manual rename in the Figma UI to `catalogue gap rebuild photographer Southside Wedding Photography`. Everything inside the file (page, variable collection, all 7 frames, and all layers/copy) is completely renamed to `Southside Wedding Photography`.
