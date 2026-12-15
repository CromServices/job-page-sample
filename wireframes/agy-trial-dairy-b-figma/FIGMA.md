# Aldervale Creamery — Figma Wireframe

- **Figma file**: [agy trial dairy-b-figma](https://www.figma.com/design/pQi2SjdJANObZcbHXKzaXl/agy-trial-dairy-b-figma)
- **File key**: `pQi2SjdJANObZcbHXKzaXl`
- **Page**: `Aldervale Creamery (sample)` (node `0:1`)
- **Section container**: `Aldervale Creamery — Desktop & Mobile` (node `1:406`)
- **Palette**: `matcha-latte` (`#F7F3E3`, `#DCE6B8`, `#A9C97A`, `#5E8F4A`, `#24452C`)
- **Font**: `Inter` (`Regular`, `Medium`, `Semi Bold`, `Bold`) — no serif fonts

## Frame Node IDs

| Frame | Node ID | Dimensions (px) | Direct Link |
| --- | --- | --- | --- |
| Home — Desktop (1440) | `1:2` | `1440 × 1465` | https://www.figma.com/design/pQi2SjdJANObZcbHXKzaXl/agy-trial-dairy-b-figma?node-id=1-2 |
| Home — Mobile (390) | `1:71` | `390 × 2729` | https://www.figma.com/design/pQi2SjdJANObZcbHXKzaXl/agy-trial-dairy-b-figma?node-id=1-71 |
| Delivery & Payment — Desktop (1440) | `1:139` | `1440 × 1692` | https://www.figma.com/design/pQi2SjdJANObZcbHXKzaXl/agy-trial-dairy-b-figma?node-id=1-139 |
| Delivery & Payment — Mobile (390) | `1:273` | `390 × 3406` | https://www.figma.com/design/pQi2SjdJANObZcbHXKzaXl/agy-trial-dairy-b-figma?node-id=1-273 |

## Image Slot Node IDs

All image slots are plain `RectangleNode` layers filled with `#DCE6B8` and stroked with `#A9C97A` (no text overlaid on them) so photography can be placed later.

| Slot Name | Parent Frame | Node ID | Dimensions (px) |
| --- | --- | --- | --- |
| `img-hero` | Home — Desktop (1440) | `1:13` | `620 × 440` |
| `img-hero` | Home — Mobile (390) | `1:81` | `350 × 230` |
| `img-doorstep` | Delivery & Payment — Desktop (1440) | `1:150` | `480 × 250` |
| `img-doorstep` | Delivery & Payment — Mobile (390) | `1:283` | `350 × 190` |

## Figma Tool Calls Used

**4 of 5** budget calls used (1 spare unused):

1. `whoami` — verified Crom team plan (`team::1707757492580390820`).
2. `create_new_file` — created `agy trial dairy-b-figma` (`pQi2SjdJANObZcbHXKzaXl`).
3. `use_figma` — built all four responsive screens (Desktop 1440 and Mobile 390 for Home and Delivery & Payment) in a single auto-layout pass (saved verbatim in `payload.js`).
4. `get_screenshot` — rendered section `1:406` (`maxDimension: 3200`, inline base64) and visually verified layout, contrast, chips, image slots, nav theme toggle, and zero text overlap or overflow across all four frames.

## Failures / Notes

- **Failures**: None. All four Figma tool calls succeeded on the first attempt.
- **Accessibility & rules check**:
  - Every text/background pair uses high-contrast stops from `matcha-latte` (`#24452C` on `#F7F3E3` = 9.63:1, `#24452C` on `#DCE6B8` = 8.19:1, `#24452C` on `#A9C97A` = 5.78:1; `#F7F3E3`/`#DCE6B8`/`#A9C97A` on `#24452C` = 9.63:1 / 8.19:1 / 5.78:1). `#5E8F4A` is restricted to borders, dividers, and non-text accents.
  - Package size (`Small chill box`, `Family crate`, `Pantry hamper`) and delivery zone (`Metro cold run`, `Regional next-day`, `Rural depot`) use custom chip buttons rather than native selects.
  - The delivery estimator shows no invented prices; all screens contain no invented reviews, dates, phone numbers, stats, GST, ABN, street addresses, or builder/demo labels.
  - Navigation includes a single compact moon icon theme-toggle button with no visible "System" label.
