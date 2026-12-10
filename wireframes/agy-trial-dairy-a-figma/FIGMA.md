# Larkmead Dairy — Figma Design Handoff

- **Figma file URL:** https://www.figma.com/design/jSWEuT1woYGADvncaAH7c5/agy-trial-dairy-a-figma
- **File key:** `jSWEuT1woYGADvncaAH7c5`
- **Page:** `Larkmead Dairy — Wireframes` (node ID `0:1`)
- **Payload script:** `wireframes/agy-trial-dairy-a-figma/payload.js`

## Frame Node IDs

All frames are built on one page using Auto Layout and `Inter` (`Regular`, `Medium`, `Semi Bold`, `Bold`) with the `matcha-latte` palette (`#F7F3E3`, `#DCE6B8`, `#A9C97A`, `#5E8F4A`, `#24452C`) and a matching dark theme grounded at `#142619`.

| Frame | Node ID | Size (px) | Theme | View |
| --- | --- | --- | --- | --- |
| `Home — Desktop (1440)` | `1:2` | `1440 × 1708` | Light | `?view=home` |
| `Home — Mobile (390)` | `1:84` | `390 × 2464` | Light | `?view=home` |
| `Delivery & Payment — Desktop (1440)` | `1:164` | `1440 × 2425` | Light | `?view=services` |
| `Delivery & Payment — Mobile (390)` | `1:320` | `390 × 4144` | Light | `?view=services` |
| `Contact — Desktop (1440)` | `1:475` | `1440 × 1000` | Light | `?view=contact` |
| `Home — Dark Desktop (1440)` | `1:551` | `1440 × 1708` | Dark | `?view=home` |
| `Delivery & Payment — Dark Desktop (1440)` | `1:634` | `1440 × 2425` | Dark | `?view=services` |

## Image Slot Node IDs (for Production photo fill)

Every image slot is a plain rounded rectangle (`16px` radius) with a soft palette fill (`#DCE6B8` in light mode, `#24452C` in dark mode) and no text on it, sized to the 4:3 aspect ratio of the mood photos.

### `img-hero` — fill with `images/hero.jpg`
- **Alt text:** Cold glass bottle of milk with fine condensation beside a freshly poured glass of milk on a wooden kitchen table by a sunlit window.

| Node ID | Parent Frame | Size (px) |
| --- | --- | --- |
| `1:34` | `Home — Desktop (1440)` | `624 × 468` |
| `1:107` | `Home — Mobile (390)` | `350 × 262` |
| `1:584` | `Home — Dark Desktop (1440)` | `624 × 468` |

### `img-doorstep` — fill with `images/doorstep.jpg`
- **Alt text:** Wooden doorstep crate holding glass bottles of fresh milk, wrapped cultured butter and glass jars of set yoghurt outside a sage-green front door.

| Node ID | Parent Frame | Size (px) |
| --- | --- | --- |
| `1:51` | `Home — Desktop (1440)` | `560 × 420` |
| `1:131` | `Home — Mobile (390)` | `350 × 262` |
| `1:191` | `Delivery & Payment — Desktop (1440)` | `540 × 405` |
| `1:343` | `Delivery & Payment — Mobile (390)` | `350 × 262` |
| `1:601` | `Home — Dark Desktop (1440)` | `560 × 420` |
| `1:662` | `Delivery & Payment — Dark Desktop (1440)` | `540 × 405` |

## Scope & Rules Verification

- **Exact home hero headline:** `Open the door to milk that still tastes like morning.`
- **User accounts & order tracking:** Sign-in / create-account card paired with a 4-step active order tracking card (`Order confirmed` → `Packed in chilled crate` → `Out on the chilled van` → `Left at your doorstep`) on the Delivery & Payment view.
- **Payment choices:** Card, Digital wallet, and Cash on delivery shown with vector icons and plain-prose descriptions.
- **Delivery cost estimator:** Location input (`Delivery town or postcode`) plus custom radio chip buttons (`Small crate`, `Family crate`, `Pantry crate`) with selected and focus-ring states, and a plain-words shipping explanation with no invented prices. No native `<select>` elements anywhere.
- **Theme toggle & contrast:** Single small circular moon/sun icon button in the nav (no visible System option). All foreground/background pairs across light and dark themes (body copy, secondary prose, primary/secondary buttons, inputs, unselected/selected/focused chips, and status pills) exceed WCAG AA 4.5:1.
- **Copy hygiene:** No serif fonts, no eyebrow labels or boxed fragments, no placeholder/demo text, no GST/ABN, and no invented prices, dates, phone numbers, addresses, reviews, or statistics.

## Figma Tool Calls Used

**Total: 4 of 5 budget calls used** (1 spare call unused).

1. `whoami` — retrieved Crom team `planKey` (`team::1707757492580390820`).
2. `create_new_file` — created design file `"agy trial dairy-a-figma"` (`jSWEuT1woYGADvncaAH7c5`).
3. `use_figma` — executed `payload.js` in a single call to build all 7 frames and 9 image slots on page `0:1`.
4. `get_screenshot` — rendered page `0:1` (`2048px` max dimension, inline PNG) to visually verify layout, responsive wrapping, contrast, focus states, and absence of overlap or overflow.

## Failures

None. Every Figma tool call succeeded on the first attempt and the visual inspection passed with no layout or contrast defects.
