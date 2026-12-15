# FIGMA — Corvane Pest Control

- **Figma URL:** https://www.figma.com/design/umHTvddMeJjKyZ8pf88YC1
- **File key:** `umHTvddMeJjKyZ8pf88YC1`
- **Page ID:** `0:1` (`Corvane Pest Control`)
- **Frame node IDs:**
  - `1:2` — `Desktop - 1440` (`1440 × 3353`)
  - `1:239` — `Mobile - 390` (`390 × 2644`)
- **data-library-palette:** `matcha-latte / neon-citrus-accent`

## Image slot -> node IDs
- `IMG_HERO` (`images/pest-hero.jpg`): `1:83` (`400 × 520`)
- `IMG_INSPECTION` (`images/pest-inspection.jpg`): `1:164` (`540 × 320`)
- `IMG_KITCHEN` (`images/pest-kitchen.jpg`): `1:194` (`540 × 304`)
- `IMG_HERO_MOBILE` (`images/pest-hero.jpg`): `1:308` (`358 × 201`)
- `IMG_INSPECTION_MOBILE` (`images/pest-inspection.jpg`): `1:325` (`358 × 201`)
- `IMG_KITCHEN_MOBILE` (`images/pest-kitchen.jpg`): `1:335` (`358 × 201`)

## Figma MCP calls used
- `create_new_file` (2 — 1 initial planKey prompt, 1 success with `team::1707757492580390820`)
- `whoami` (1 — retrieved `team::1707757492580390820`)
- `use_figma` (1 — built `Desktop - 1440` and `Mobile - 390` frames in one batched call)
- `get_screenshot` (2 — `1:2` and `1:239`)
- `get_metadata` (2 — `1:2` and `1:239` to verify node layout and dimensions)

## Anything left undone
- Production's 3 photos (`pest-hero.jpg`, `pest-inspection.jpg`, `pest-kitchen.jpg`) are in `images/` and wired into `screens.html`; the 6 named Figma image slots (`1:83`, `1:164`, `1:194`, `1:308`, `1:325`, `1:335`) are ready for Production's `upload_assets` pass.
- `get_screenshot` returned hosted PNG asset URLs which cannot be fetched from the restricted shell (`curl` is not permitted), so layout bounds and wrapping were verified via `get_metadata` and auto-layout `textAutoResize = "HEIGHT"` / `layoutSizingVertical = "HUG"`.

## Update 15 Dec 2026
- All image slots in the Figma file are now filled with the matched photos in images/.
