# FIGMA — Wick & Marlow Hair Studio

- **Figma URL:** https://www.figma.com/design/lM1bEF7CEn93oVFJxHvIvf
- **File key:** `lM1bEF7CEn93oVFJxHvIvf`
- **Page ID:** `0:1` (`Wick & Marlow Hair Studio`)
- **data-library-palette:** `rose-gold` (light) / `midnight-bloom` (dark)
- **Fonts used:** `Darker Grotesque` (display), `Inter` (body & UI) — sans-serif only

## Frame Node IDs
- `1:2` — `Desktop — Home (1440)`
- `1:178` — `Desktop — Booking Confirmation (1440)`
- `1:213` — `Mobile — Home & Booking (390)`
- `1:242` — `Desktop — Dark Theme Midnight Bloom (1440)`
- `1:267` — `Interactive States Strip`

## Image Slots (`upload_assets` filled all 4)
- `img-salon-hero` -> `1:15` (`images/salon-hero.jpg`, filled via `upload_assets`)
- `img-salon-colour-station` -> `1:52` (`images/salon-colour-station.jpg`, filled via `upload_assets`, moved into Menu's Colour group)
- `img-salon-nail-bench` -> `1:130` (`images/salon-nail-bench.jpg`, filled via `upload_assets`)
- `img-salon-hero-mobile` -> `1:222` (`images/salon-hero.jpg`, filled via `upload_assets`)

## Figma MCP Calls Used (17 total)
1. `whoami`
2. `create_new_file`
3. `create_session`
4. `use_figma` (composed all 5 frames + named image slots)
5. `upload_assets` (4 upload URLs filled in 1 call)
6–10. `get_screenshot` (`1:2`, `1:178`, `1:213`, `1:242`, `1:267`)
11. `use_figma` (moved `1:242` to `y=3072` below `1:2`)
12. `get_screenshot` (`1:2` re-check)
13. `create_session` (Fix Pass 1 session)
14. `use_figma` (Fix Pass 1: uniform text-only swatch cards, moved `1:52` to Menu Colour group, added mobile nav links row to `1:213`, updated hero CTA to `Book a time`, removed builder notes and em-dash headings, updated confirmation kickers and front-desk copy)
15–17. `get_screenshot` (`1:2`, `1:178`, `1:213` Fix Pass 1 verification)

## Screenshot Inspection & Fixes
- Initial pass: caught `1:242` overlapping the bottom of `1:2`, moved `1:242` below `1:2` and re-verified.
- Fix Pass 1: verified `1:2` (1440 home), `1:178` (1440 booking), and `1:213` (390 mobile) after all 7 fixes. Confirmed mobile inline nav links (`Studio`, `Menu`, `Booking`, `Nails`) under the wordmark, uniform text-only stylist swatch cards, `salon-colour-station.jpg` in the Menu's Colour group, `Book a time` CTA, plain client-voice copy, and zero overlapping or clipped text.

## Anything Left Undone
- None.
