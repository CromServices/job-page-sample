# Wagtail Hollow Pet Lodge — Figma Build Record

- **Figma file URL:** https://www.figma.com/design/zCmDQlTukH49KlZCPd12Fn
- **File key:** `zCmDQlTukH49KlZCPd12Fn`
- **Page ID:** `0:1` (`Wagtail Hollow Pet Lodge`)
- **data-library-palette:** `tropical-punch` (with `cherry-cola` `#2A0A0D` dark theme surface)
- **Font:** `Inter` only across all text layers (no serifs)

## Frame Node IDs
- **Desktop 1440 - Home (Light):** `2:2` (1440×2234)
- **Desktop 1440 - Booking & Profile (Light):** `2:93`
- **Desktop 1440 - Confirmation & Staff Board (Light):** `2:197`
- **Desktop 1440 - Home (Dark):** `2:229`
- **Mobile 390 - Home (Light):** `2:260` (390×1047)
- **Interactive States Strip:** `2:285`

## Image Slot → Node ID
- `img-pet-hero-desktop` (`images/pet-hero.jpg`): `2:14`
- `img-pet-suite-home` (`images/pet-suite.jpg`): `2:34`
- `img-pet-prep-timeline` (`images/pet-prep.jpg`): `2:71`
- `img-pet-suite-booking` (`images/pet-suite.jpg`): `2:190`
- `img-pet-hero-dark` (`images/pet-hero.jpg`): `2:241`
- `img-pet-hero-mobile` (`images/pet-hero.jpg`): `2:266`

## Figma MCP Calls Used (6 total)
1. `whoami` — verified team plan key `team::1707757492580390820`
2. `create_new_file` — created `Wagtail Hollow Pet Lodge` (`zCmDQlTukH49KlZCPd12Fn`)
3. `use_figma` — initial run (caught `layoutSizingHorizontal = "FILL"` ordering in `makeFooter`)
4. `use_figma` — built all 6 frames (`2:2`, `2:93`, `2:197`, `2:229`, `2:260`, `2:285`) and named image slots
5. `get_screenshot` — desktop frame `2:2` (1440×2234)
6. `get_screenshot` — mobile frame `2:260` (390×1047)

## Left Undone
- Local photos (`images/pet-hero.jpg`, `images/pet-suite.jpg`, `images/pet-prep.jpg`) are copied into `images/` and referenced in `screens.html`; Figma image slots (`2:14`, `2:34`, `2:71`, `2:190`, `2:241`, `2:266`) are left as named placeholder rectangles for Production's `upload_assets` pass per L-135(j)(4).

## Update 15 Dec 2026
- All image slots in the Figma file are now filled with the matched photos in images/.
