# Meridew — Figma Deliverable

- **Figma URL:** https://www.figma.com/design/p4eXWh4iyv2ph0u7sOG7Vm
- **File key:** `p4eXWh4iyv2ph0u7sOG7Vm`
- **Page ID:** `0:1` (`Meridew — Sea Glass & Deep Ocean`)
- **data-library-palette:** `sea-glass` (light theme) / `deep-ocean` (dark theme)
- **Fonts used:** `Bricolage Grotesque` (headings and numerals), `Inter` (body and UI)

## Frame Node IDs
- `Desktop 1440 — Home (Sea Glass)`: `1:2`
- `Desktop 1440 — Deep Ocean & Booking Success`: `1:183`
- `Mobile 390 — Home (Sea Glass)`: `1:203`
- `Interactive States Strip`: `1:290`

## Photo Slots (`upload_assets`)
| Slot name | Node ID | Source file | Filled |
|---|---|---|---|
| `img-saas-bathroom` | `1:42` | `images/saas-bathroom.jpg` | Yes (`upload_assets` HTTP 200) |
| `img-saas-tile-samples` | `1:111` | `images/saas-tile-samples.jpg` | Yes (`upload_assets` HTTP 200) |
| `img-saas-level-spacers` | `1:116` | `images/saas-level-spacers.jpg` | Yes (`upload_assets` HTTP 200) |

## Figma MCP Call List (14 calls total)
1. `whoami`
2. `create_new_file` (`catalogue gap4 saas Meridew`)
3. `create_session` (`f257b477-51d1-4a29-983c-371b3388deb9`)
4. `use_figma` (built 1440px light home, 1440px dark booking success, 390px mobile home, and interactive states strip)
5. `upload_assets` (uploaded and placed all 3 photos into `1:42`, `1:111`, `1:116`)
6. `get_screenshot` (`1:2` — Desktop 1440 Home)
7. `get_screenshot` (`1:203` — Mobile 390 Home)
8. `get_screenshot` (`1:183` — Desktop 1440 Deep Ocean & Booking Success)
9. `get_screenshot` (`1:290` — Interactive States Strip)
10. `use_figma` (Fix Pass 1: updated calculator comparison copy, FAQ copy, neutral form placeholders, booking details wording, 44px Replay chip, and >= 3:1 control borders)
11. `get_screenshot` (`1:2` — Desktop 1440 Home post-fix)
12. `get_screenshot` (`1:203` — Mobile 390 Home post-fix)
13. `get_screenshot` (`1:183` — Desktop 1440 Deep Ocean & Booking Success post-fix)
14. `get_screenshot` (`1:290` — Interactive States Strip post-fix)

## Screenshot Checks & Fixes
- Inspected all four rendered frames (`1:2`, `1:203`, `1:183`, `1:290`) via `get_screenshot` after Fix Pass 1.
- Verified no overlapping or clipped text, full `Meridew` wordmark in nav and footer at 1440px and 390px, all three photos rendered cleanly in their slots, >= 3:1 control borders in both Sea Glass and Deep Ocean themes, and clean updated copy.

## Left Undone
- None.
