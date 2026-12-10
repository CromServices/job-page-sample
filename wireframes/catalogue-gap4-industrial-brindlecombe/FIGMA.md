# Figma & Build Record — Brindlecombe Industrial Supply

- **Figma URL:** https://www.figma.com/design/lw6CkkPuNdMlp6SpIf9k6Q
- **File key:** `lw6CkkPuNdMlp6SpIf9k6Q`
- **Page ID:** `0:1` (`Brindlecombe Industrial Supply`)
- **data-library-palette:** `steel-sky` (with `volcanic` signal accent `#FF4D1C`, `data-palette="steel-sky / volcanic-accent"`)
- **Fonts used:** `Inter` (Regular, Medium, Semi Bold, Bold) and `DM Mono` (Regular, Medium). No serifs.

## Frame Node IDs
- **Desktop 1440 - Home & Catalogue:** `4:2` (`1440 x 2331`)
- **Desktop 1440 - Spec Drawer & RFQ Basket:** `4:188` (`1440 x 866`)
- **Mobile 390 - Home & Catalogue:** `4:260` (`390 x 1133`)
- **Interactive States Strip:** `4:309` (`1440` wide)

## Images (`upload_assets`)
| Image Name | Node ID | Source File | Status |
|---|---|---|---|
| `img-industrial-hero` | `4:48` | `images/industrial-hero.jpg` | Placed (`bac17dec32065dd6893a0e623789ee381a49abb6`) |
| `img-industrial-hero-mobile` | `4:284` | `images/industrial-hero.jpg` | Placed (`bac17dec32065dd6893a0e623789ee381a49abb6`) |
| `img-industrial-couplings` | `4:169` | `images/industrial-couplings.jpg` | Placed (`2d71dbe88d2c50014f2db47a690bd7882de5bdea`) |
| `img-industrial-aisle` | `4:173` | `images/industrial-aisle.jpg` | Placed (`aed3a7ab2928c772c21eacfe82ce7583f3f490eb`) |

## Figma MCP Calls Used
- Total calls: 23 (`whoami` x1, `create_new_file` x1, `use_figma` x7, `upload_assets` x7, `get_screenshot` x7).

## Screenshot Checks & Fixes
- Checked `4:2` (`1440 x 2370`), `4:188` (`180 x 100` initially), and `4:260` (`390 x 1133`) via `get_screenshot`.
- **Fixed (initial):** `4:188` (`Desktop 1440 - Spec Drawer & RFQ Basket`) is a `HORIZONTAL` auto-layout frame and had `primaryAxisSizingMode = "AUTO"`, which collapsed its width to `180px`. Updated `4:188` via `use_figma` and `payload.js` to `primaryAxisSizingMode = "FIXED"` (`1440px`) and `counterAxisSizingMode = "AUTO"`, then re-verified with `get_screenshot` (`1440 x 866`).
- **Fixed (Pass 1):**
  - Removed uppercase mono boilerplate labels (`SPEC SHEET...`, `FILTERS · 24 PARTS`, `SHEET: BIS-CAT-01...`, `DIMENSIONAL DRAWING...`) in `screens.html` and Figma (`4:2`, `4:188`).
  - Adjusted 3:1 desktop hero valve crop (`object-position: center 20%` in `screens.html`, `scaleMode: CROP` with `imageTransform` `[[1,0,0],[0,0.56,0.10]]` on `4:48`).
  - Updated dimension drawing stroke to `#475569` / `var(--muted)` (`3:1+` non-text contrast) in `screens.html` and `4:188`.
  - Updated dark theme `--surface` to `#172138` and added `--surface-hover: #24324E` for visible hover states.
  - Updated 390px mobile header to a non-sticky two-row compact header (brand + lang + theme on row 1, `Catalogue / Services / Quote request` on row 2, dropped duplicate header quote button), shortened mobile search placeholder to `"Part number, size or thread"`, and placed the 16:9 valve photo directly after search.
  - Re-screenshotted `4:2` (`1440 x 2331`), `4:188` (`1440 x 866`), and `4:260` (`390 x 1133`).

## Left Undone
- Nothing left undone in Figma or `screens.html`.
