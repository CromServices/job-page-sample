# Figma Design Record — Larkmead Dairy (Trial 6)

## Figma file
- **File name**: `agy-trial-dairy-6-figma`
- **File key**: `OrBHeUmZcvuMz5iYVXRYuR`
- **File URL**: https://www.figma.com/design/OrBHeUmZcvuMz5iYVXRYuR

## Palette library & tokens
- **Library attribute**: `data-library-palette="matcha-latte"`
- **Light ramp (matcha-latte)**:
  - Ground: `#F7F3E3`
  - Subtle control surface: `#FDFBF2`
  - Soft sage band & empty image slot fill: `#DCE6B8`
  - Meadow accent: `#A9C97A`
  - Leaf accent (focus rings & active markers only, never light-ground body text): `#5E8F4A`
  - Primary ink & primary action: `#24452C` (contrast `9.6:1` on `#F7F3E3`, `8.1:1` on `#DCE6B8`)
  - Secondary body ink: `#35533C` (contrast `7.5:1` on `#F7F3E3`)
  - Primary hover / pressed: `#1A3521` / `#122617`
- **Dark theme tokens** (default follows device preference; toggled by the single sun/moon icon button in the nav with no visible "System" option):
  - Ground: `#142318`
  - Surface / hover surface: `#1D3222` / `#243D2A`
  - Primary ink: `#F7F3E3` (`12.0:1` on `#1D3222`)
  - Secondary ink: `#DCE6B8` (`10.1:1` on `#1D3222`)
  - Primary action / hover / pressed: `#A9C97A` / `#DCE6B8` / `#8FB361` with `#142318` text (`8.9:1`+)
- **Typography**: `Inter` only (`Regular`, `Medium`, `Semi Bold`, `Bold`). No serif fonts or serif fallbacks anywhere.

## Motion, hover, active & focus specification
- **Component variants** (on Page 2 `States & Components`, node `1:395`):
  - `Primary Button` component set (`1:415`): `Default`, `Hover`, `Pressed`, `Focus` in both `Light` and `Dark` themes.
  - `Choice Chip` component set (`1:432`): `Default`, `Hover`, `Selected`, `Focus` in both `Light` and `Dark` themes.
- **Transition**: `150 ms ease-out` for background-color, border-color, and outline/focus ring transitions on buttons, choice chips, payment options, and links.
- **Reduced-motion fallback**:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```
- **Custom controls**: No native `<select>` elements anywhere; delivery area and package size use custom radio-style chips, and payment options use custom radio-style rows.

## Pages, frames & component node IDs

### Pages
| Page | Node ID |
| --- | --- |
| `Larkmead Dairy (sample)` | `0:1` |
| `States & Components` | `1:395` |

### Frames
| Frame | Page | Node ID | Size (px) |
| --- | --- | --- | --- |
| `Home — Desktop (1440)` | `Larkmead Dairy (sample)` (`0:1`) | `1:2` | `1440 x 1944` |
| `Home — Mobile (390)` | `Larkmead Dairy (sample)` (`0:1`) | `1:66` | `390 x 1828` |
| `Delivery & Payment — Desktop (1440)` | `Larkmead Dairy (sample)` (`0:1`) | `1:108` | `1440 x 1496` |
| `Delivery & Payment — Mobile (390)` | `Larkmead Dairy (sample)` (`0:1`) | `1:259` | `390 x 2529` |
| `Interactive States & Theme Tokens` | `States & Components` (`1:395`) | `1:396` | `1200 x 810` |

### Component sets
| Component Set | Page | Node ID |
| --- | --- | --- |
| `Primary Button` (Default / Hover / Pressed / Focus × Light / Dark) | `States & Components` (`1:395`) | `1:415` |
| `Choice Chip` (Default / Hover / Selected / Focus × Light / Dark) | `States & Components` (`1:395`) | `1:432` |

### Image slots (empty soft `#DCE6B8` palette fill, zero text)
| Slot name | Parent frame | Node ID | Size (px) |
| --- | --- | --- | --- |
| `img-hero` | `Home — Desktop (1440)` (`1:2`) | `1:14` | `760 x 836` |
| `img-doorstep` | `Home — Desktop (1440)` (`1:2`) | `1:53` | `560 x 350` |
| `img-hero` | `Home — Mobile (390)` (`1:66`) | `1:76` | `390 x 260` |
| `img-doorstep` | `Home — Mobile (390)` (`1:66`) | `1:97` | `350 x 220` |

## Figma MCP tool call count (hard budget: 5)
**Total Figma tool calls attempted: 5** (4 executed on Figma MCP + 1 rejected client-side by input validation before reaching Figma):
1. `whoami` — retrieved Crom account plan key (`team::1707757492580390820`).
2. `create_new_file` — created `agy-trial-dairy-6-figma` (`OrBHeUmZcvuMz5iYVXRYuR`).
3. `use_figma` (attempt 1) — rejected client-side by input schema validation (`code: Too big: expected string to have <=50000 characters`).
4. `use_figma` (attempt 2, compacted) — succeeded on first execution; built all 4 main screens, all 4 named image slots, and Page 2 (`States & Components`). Exact code saved in `payload.js`.
5. `get_screenshot` — captured and visually inspected Page `0:1` (`868 x 2048` rendered preview of all 4 screens); verified alignment, contrast, no overlap, and empty text-free image slots.

`get_design_context` was never called.

## Step 4: image placement into Figma slots (unaided test result)
**Result**: Could not place the 2 generated mood photos into the Figma slots unaided in this headless session. All four image slots (`1:14`, `1:53`, `1:76`, `1:97`) are intentionally left empty with soft `#DCE6B8` palette fills and no text so they can be filled afterwards.

**Why unaided placement failed / was blocked**:
1. **Figma MCP allowlist**: Only `whoami`, `create_new_file`, `use_figma`, `get_screenshot`, and `get_metadata` are permitted (`upload_assets` is disallowed / auto-denied).
2. **`createImageAsync` forbidden/unsupported**: Per tool and brief rules, `figma.createImageAsync` is not supported in `use_figma`.
3. **No path to feed local JPEG bytes into `figma.createImage(Uint8Array)`**:
   - Shell commands are auto-denied in headless mode, so local JPEG files cannot be base64-encoded or read as raw bytes.
   - `read_file` renders `.jpg` files visually rather than returning raw binary/base64 bytes.
   - `use_figma` runs remotely in Figma's plugin environment with no access to local filesystem paths.
   - Even if encoded bytes were available, `use_figma.code` enforces a strict `<= 50000` character limit (far smaller than two full-resolution 16:9 JPEGs), and the brief forbids pasting image bytes into the repository (`payload.js`).

**Generated mood photo paths on this machine** (both visually verified: natural light, photographic, same kitchen setting, no text/labels/logos, no hands/people, no wall switches/sockets):
- `img-hero`: `/home/box/.gemini/antigravity-cli/brain/d5b42738-6157-494f-8f17-5f87b80102ba/img_hero_1796872344080.jpg`
- `img-doorstep`: `/home/box/.gemini/antigravity-cli/brain/d5b42738-6157-494f-8f17-5f87b80102ba/img_doorstep_1796872347137.jpg`

## Issues & failures log
1. **First `use_figma` call**: Rejected by MCP schema validation (`code <= 50000` characters). Resolved immediately by compacting the script into the single executed payload saved in `payload.js`.
2. **Step 4 image fill in Figma**: Blocked by session/tool boundaries as detailed above; generated JPGs are saved locally at the exact paths listed above and all Figma image slots are properly named and sized for immediate fill.
