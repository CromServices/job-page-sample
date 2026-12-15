# Wagtail Hollow Pet Lodge — Figma Handoff

- **Figma File URL:** https://www.figma.com/design/G8EVKFfYjEW1uZcdcW8frr
- **File Key:** `G8EVKFfYjEW1uZcdcW8frr`
- **Page ID:** `0:1` (`Wagtail Hollow Pet Lodge`)
- **Palette:** `data-library-palette="tropical-punch"` (`#FFE14D`, `#FF9F1C`, `#FF4F79`, `#B5179E`, `#5A189A` + `#0A0A0A`, `#FFFFFF`)
- **Font:** `Inter` only (every text layer, no serifs)

## Frame Node IDs
- `Desktop - 1440`: `1:2`
- `Mobile - 390`: `1:186`
- `Confirmation & Packing`: `1:218`
- `Stay Updates & Staff Board`: `1:240`
- `Interactive States Strip`: `1:263`

## Image Slot -> Node ID
- `pet-hero-desktop` (`images/pet-hero.jpg`): `1:24`
- `pet-prep-desktop` (`images/pet-prep.jpg`): `1:79`
- `pet-suite-desktop` (`images/pet-suite.jpg`): `1:104`
- `pet-hero-mobile` (`images/pet-hero.jpg`): `1:192`

## Figma MCP Calls Used
1. `whoami` (account/plan lookup)
2. `create_new_file` (created `G8EVKFfYjEW1uZcdcW8frr`)
3. `use_figma` (built all 5 frames + named image slots in 1 batched call)
4. `get_screenshot` (`1:2` desktop frame check)
5. `get_screenshot` (`1:186` mobile frame check)

Total file-tool calls: **4** (within the 5-call budget).

## Left Undone
- Image slot rectangles (`1:24`, `1:79`, `1:104`, `1:192`) in Figma are named slot frames ready for Production's `upload_assets` call (L-135(j)(4)); `screens.html` already renders all three photos via relative `images/` paths.
