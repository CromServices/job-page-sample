# Wagtail Hollow Pet Lodge (v2) — Figma & Build Record

- **Figma file URL:** https://www.figma.com/design/8M88ao7EClzKPkOiRyRkdD
- **File key:** `8M88ao7EClzKPkOiRyRkdD`
- **Page ID:** `0:1` (`Wagtail Hollow Pet Lodge (v2)`)
- **data-library-palette:** `tropical-punch` (`#FFE14D · #FF9F1C · #FF4F79 · #B5179E · #5A189A`, text `#0A0A0A` / `#FFFFFF`)
- **Fonts:** `Rethink Sans` (800 display, self-hosted `fonts/RethinkSans-*.ttf`) and `Mulish` (body, self-hosted `fonts/Mulish-Variable.ttf`); no `Inter` anywhere in `screens.html`.

## Frame Node IDs
- `Desktop — Wagtail Hollow Pet Lodge` (1440px): `1:2`
- `Mobile — 390px`: `1:164`
- `Interactive States & Dark Theme`: `1:189`
- `Potential: tag stack in depth` (1440x900): `1:210`
- `Potential: owner stay updates` (1440x1024): `1:233`

## Image Slot -> Node ID
- `hero-photo` (`images/pet-hero.jpg`): `1:16`
- `prep-photo` (`images/pet-prep.jpg`): `1:73`
- `suite-photo` (`images/pet-suite.jpg`): `1:88`
- `mobile-hero-photo` (`images/pet-hero.jpg`): `1:170`
- `mobile-suite-photo` (`images/pet-suite.jpg`): `1:188`
- `potential-a-hero` (`images/pet-hero.jpg`): `1:227`
- `potential-b-hero` (`images/pet-hero.jpg`): `1:284`
- `potential-b-suite` (`images/pet-suite.jpg`): `1:285`
- `potential-b-prep` (`images/pet-prep.jpg`): `1:286`

## Figma MCP Calls Used
1. `whoami`
2. `create_new_file` (`8M88ao7EClzKPkOiRyRkdD`)
3. `create_session` (`ae7666cc-a58d-45db-8fbc-de1048ae09a8`)
4. `use_figma` (built all 5 frames and 9 image slots)
5. `upload_assets` (1 batched call generating 9 upload URLs; all 9 uploaded with HTTP 200)
6. `get_screenshot` (4 calls for `1:2`, `1:164`, `1:210`, `1:233`)

## Left Undone
- Figma screenshot asset URLs (`figma.com/api/mcp/asset/...`) returned 0-byte responses when fetched from the local sandbox environment, so visual screenshot inspection was completed on the live rendered `screens.html` in headless Chrome at `1440x900` and `390x844` instead.
