# Corvane Pest Control — Figma Build Record (Deep Ocean v3)

- **Figma file URL:** https://www.figma.com/design/hsj956VFukcOBKKCOwljDi
- **File key:** `hsj956VFukcOBKKCOwljDi`
- **Page ID:** `0:1` (`Corvane Pest Control — Deep Ocean v3`)
- **data-library-palette:** `deep-ocean`

## Frame Node IDs
- `Desktop — Corvane Pest Control (1440)`: `1:2`
- `Mobile — Corvane Pest Control (390)`: `1:208`
- `Interactive States & Deep Ocean Palette`: `1:248`
- `Potential: inspection in layers`: `1:270`
- `Potential: Office dashboard`: `1:293`

## Image Slot -> Node ID
- `IMAGE_SLOT_HERO` (`images/pest-hero.jpg`): `1:82`
- `IMAGE_SLOT_MOBILE_HERO` (`images/pest-hero.jpg`): `1:242`
- `IMAGE_SLOT_INSPECTION` (`images/pest-inspection.jpg`): `1:172`
- `IMAGE_SLOT_POTENTIAL_INSPECTION` (`images/pest-inspection.jpg`): `1:292`
- `IMAGE_SLOT_KITCHEN` (`images/pest-kitchen.jpg`): `1:192`
- `IMAGE_SLOT_POTENTIAL_KITCHEN` (`images/pest-kitchen.jpg`): `1:320`

## Figma Calls Used
1. `whoami` — verified Crom team plan (`team::1707757492580390820`)
2. `create_new_file` — created `hsj956VFukcOBKKCOwljDi`
3. `use_figma` — built all 5 frames (`1:2`, `1:208`, `1:248`, `1:270`, `1:293`) from `payload.js`
4. `upload_assets` — requested asset upload URL (`submitUrl` returned)
5. `get_screenshot` — captured Desktop (`1:2`, `1440x5852`) and Mobile (`1:208`, `390x1016`)

## Anything Left Undone
- `upload_assets` returned a single `submitUrl` for binary POST rather than placing all 6 image slots automatically; all 3 photos (`pest-hero.jpg`, `pest-inspection.jpg`, `pest-kitchen.jpg`) are in `images/` and rendered in `screens.html`.
