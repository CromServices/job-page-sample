DIGEST md5: e1cde1def582925f0d3ed6d19d3cb01e

# Wrenhollow Photography — Catalogue Gap Showcase (Figma)

- **Figma file URL:** https://www.figma.com/design/5zeVlSctSYgM722YQp4kLZ
- **File name:** `Wrenhollow Photography — Catalogue Showcase`
- **File key:** `5zeVlSctSYgM722YQp4kLZ`
- **Page:** `Wrenhollow Photography — Showcase` (page id: `0:1`)
- **Palette attribute:** `data-library-palette="rose-gold"`
  - Light theme stops (`modules/design/palettes/palettes.md` #6 Rose Gold): `#FFF4EC` (page ground), `#F8D7C9` (soft bands/cards/chips), `#E8A598` (hairlines/focus halos), `#C27C7E` (borders/secondary accents), `#7A4A57` (text and single primary action colour; `#5E3642` hover, `#4A2933` active)
  - Matching dark theme stops (derived from `#7A4A57` + Rose Gold ramp, all text pairs WCAG AA >= 5.11:1): `#2B181E` (ground), `#3D232B` (surface), `#7A4A57` (primary action; `#8F5968` hover, `#653B47` active), `#C27C7E` (borders), `#E8A598` (focus rings/links), `#F8D7C9` (secondary text), `#FFF4EC` (primary text)
- **Variables collection:** `Wrenhollow — Rose Gold` (`VariableCollectionId:1:2`, 10 semantic color variables across `Light` and `Dark` modes with explicit scopes)
- **Typography (L-114(4) approved sans only, zero serif):**
  - Display / headings: `Bricolage Grotesque` (`SemiBold`)
  - Body / UI: `Inter` (`Regular`, `Medium`, `Semi Bold`, `Bold`)
- **Controls & Slop-Gate Compliance (L-118, L-139, `motion-texture.css`):**
  - Primary/secondary buttons, toggle chips, inputs, and icon buttons use `6px` corner radius (`10px` focus ring) — zero `999px` pill CTAs (`O-PILLS`).
  - Zero `01 / 02 / 03` numbered section labels (`C-NUMBERED`), zero eyebrow labels (`C-EYEBROW`), zero italic/highlighted headline spans, zero arrow glyphs on CTAs, zero native `<select>` controls (`L-139`).
  - Zero invented prices, reviews, calendar dates, addresses, phone numbers, or method claims (`L-101`, `L-103`, `L-135(l)`, `L-135(j)(5)`).
  - Mobile hero places the meadow photograph first at full `390px` width directly below the nav (`L-109`, `L-135(d)(4)`), keeping photo + headline + lead line + primary CTA comfortably inside `844px`.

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

All 16 image slot rectangles across the frames (using all 8 cohesive 3:2 natural-light photos in `images/`) were filled in a single `upload_assets` call (`scaleMode: "FILL"`, all HTTP 200).

| Slot name | Frame | Node ID | Dimensions | Uploaded photo | Status |
| --- | --- | --- | --- | --- | --- |
| `img-hero` | Home — Desktop (1440) | `1:42` | 640 × 440 | `images/img-hero.jpg` | Filled (HTTP 200) |
| `img-wedding` | Home — Desktop (1440) | `1:61` | 381 × 254 | `images/img-wedding.jpg` | Filled (HTTP 200) |
| `img-event` | Home — Desktop (1440) | `1:66` | 381 × 254 | `images/img-event.jpg` | Filled (HTTP 200) |
| `img-portrait` | Home — Desktop (1440) | `1:71` | 381 × 254 | `images/img-portrait.jpg` | Filled (HTTP 200) |
| `img-family` | Home — Desktop (1440) | `1:76` | 510 × 340 | `images/img-family.jpg` | Filled (HTTP 200) |
| `img-hero` | Home — Mobile (390) | `1:122` | 390 × 250 | `images/img-hero.jpg` | Filled (HTTP 200) |
| `img-wedding` | Home — Mobile (390) | `1:144` | 350 × 233 | `images/img-wedding.jpg` | Filled (HTTP 200) |
| `img-event` | Home — Mobile (390) | `1:148` | 350 × 233 | `images/img-event.jpg` | Filled (HTTP 200) |
| `img-portrait` | Home — Mobile (390) | `1:152` | 350 × 233 | `images/img-portrait.jpg` | Filled (HTTP 200) |
| `img-family` | Home — Mobile (390) | `1:156` | 310 × 206 | `images/img-family.jpg` | Filled (HTTP 200) |
| `img-wedding` | Weddings Portfolio — Desktop (1440) | `1:213` | 1200 × 680 | `images/img-wedding.jpg` | Filled (HTTP 200) |
| `img-gallery-couple` | Weddings Portfolio — Desktop (1440) | `1:216` | 740 × 493 | `images/img-gallery-couple.jpg` | Filled (HTTP 200) |
| `img-gallery-detail` | Weddings Portfolio — Desktop (1440) | `1:218` | 432 × 288 | `images/img-gallery-detail.jpg` | Filled (HTTP 200) |
| `img-event` | Weddings Portfolio — Desktop (1440) | `1:223` | 586 × 390 | `images/img-event.jpg` | Filled (HTTP 200) |
| `img-hero` | Weddings Portfolio — Desktop (1440) | `1:224` | 586 × 390 | `images/img-hero.jpg` | Filled (HTTP 200) |
| `img-studio` | Contact — Desktop (1440) | `1:407` | 480 × 320 | `images/img-studio.jpg` | Filled (HTTP 200) |

## Figma Tool Call Log

1. `whoami` — resolved Crom team `planKey` (`team::1707757492580390820`).
2. `create_new_file` — created `Wrenhollow Photography — Catalogue Showcase` (`5zeVlSctSYgM722YQp4kLZ`).
3. `create_session` — opened session on `5zeVlSctSYgM722YQp4kLZ`.
4. `use_figma` — built all 7 frames, `Wrenhollow — Rose Gold` Light/Dark variables collection, `Bricolage Grotesque` + `Inter` typography, 16 named image slots, and ran in-script autoResize/clipping/overlap self-audit (`payload.js`).
5. `upload_assets` — requested 16 single-use upload URLs (`scaleMode: "FILL"`) and POSTed all 16 JPEG payloads via `python3` (16/16 HTTP 200).
6. `get_screenshot` × 3 — captured `Home — Desktop (1440)` (`1:13`), `Home — Mobile (390)` (`1:110`), and full page `0:1` for visual review.
7. `use_figma` — targeted visual polish pass based on screenshot review (switched Mobile Home `How a Session Works` to cream ground with a top hairline matching Desktop; tightened Confirmation card title `26px -> 23px` to remove orphan word wrap; added crisp top hairline on Weddings closing booking band).
8. `get_screenshot` × 2 — post-fix verification of `Home — Mobile (390)` (`1:110`) and `Confirmation — Mobile (390)` (`1:331`).

## Visual & Structural Verification

- **Text auto-resize & overlap audit (first pass):** `246` text nodes — `62` `HEIGHT`, `184` `WIDTH_AND_HEIGHT`, `0` `NONE`, `0` `TRUNCATE`. `0` clipped children, `0` text/layout overlaps.
  - Desktop hero headline (`1:36`): `"Hold on to the laugh nobody posed for."` — `504 × 116` (`HEIGHT`, 2 clean lines).
  - Mobile hero headline (`1:124`): `"Hold on to the laugh nobody posed for."` — `350 × 84` (`HEIGHT`, 2 clean lines).
  - Confirmation card heading (`1:348`, post-fix): `"Your session request is in"` — `306 × 29` (`HEIGHT`, 1 clean line).
- **Screenshots checked:** `Home — Desktop (1440)`, `Home — Mobile (390)` (pre- and post-fix), `Confirmation — Mobile (390)` (post-fix), and full-page `0:1` overview (covering Weddings Portfolio, Booking, Confirmation, Contact, and Light + Dark Interactive States Strip). Every photo rendered with clean `FILL` cropping, zero placeholders, and zero text overlap or clipping.
