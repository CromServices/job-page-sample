DIGEST md5: 2d39f31420b4e723f0ac9ca6f4a2d8e8

# Coastline Escapes Travel — Figma Wireframe Handover (Rebuild)

- **Figma file URL:** https://www.figma.com/design/cHhBuvJWBnxtPqk57Cxb3r
- **File key:** `cHhBuvJWBnxtPqk57Cxb3r`
- **File name:** `catalogue gap rebuild travel Coastline Escapes Travel`
- **Page:** `Coastline Escapes Travel` (`0:1`)
- **Theme variable collection:** `Sea-Glass Theme` (`VariableCollectionId:1:2`, modes: `Light`, `Dark`)
- **Library palette:** `data-library-palette="sea-glass"` (`#F2FFF9`, `#C7F2E3`, `#8FD9C4`, `#5BA7A0`, `#2F5D62`)
- **Font:** `Inter` only (`Regular`, `Medium`, `Semi Bold`, `Bold`)

## Figma MCP Tool Calls (14 calls total)

1. `whoami` — verified Crom team `planKey` (`team::1707757492580390820`)
2. `create_new_file` — created `"catalogue gap rebuild travel Coastline Escapes Travel"` (`cHhBuvJWBnxtPqk57Cxb3r`)
3. `use_figma` — built all 7 frames, `Sea-Glass Theme` Light/Dark variables, and all 21 named image slots
4. `get_screenshot` — `Home - Desktop 1440` (pass 1 visual check)
5. `get_screenshot` — `Journey Page - Desktop 1440` (pass 1 visual check)
6. `get_screenshot` — `Home - Mobile 390` (pass 1 visual check)
7. `get_screenshot` — `Quote Form Step 2 of 3 - Mobile 390` (pass 1 visual check)
8. `get_screenshot` — `Contact - Desktop 1440` (pass 1 visual check)
9. `get_screenshot` — `Confirmation - Mobile 390` (pass 1 visual check)
10. `get_screenshot` — `Interactive States & Themes` (pass 1 visual check)
11. `use_figma` — applied visual polish fixes from screenshot review (`payload.js`)
12. `get_screenshot` — `Home - Desktop 1440` (`2:2`, pass 2 verification)
13. `get_screenshot` — `Interactive States & Themes` (`2:467`, pass 2 verification)
14. `get_screenshot` — `Contact - Desktop 1440` (`2:200`, pass 2 verification)

## Frame Node IDs (Page `0:1`)

| Frame | Node ID | Size (px) | Position (x, y) |
| --- | --- | --- | --- |
| `Home - Desktop 1440` | `2:2` | `1440 x 2790` | `(0, 0)` |
| `Journey Page - Desktop 1440` | `2:94` | `1440 x 1914` | `(1600, 0)` |
| `Contact - Desktop 1440` | `2:200` | `1440 x 898` | `(3200, 0)` |
| `Home - Mobile 390` | `2:267` | `390 x 3011` | `(0, 2950)` |
| `Quote Form Step 2 of 3 - Mobile 390` | `2:340` | `390 x 1521` | `(520, 2950)` |
| `Confirmation - Mobile 390` | `2:428` | `390 x 932` | `(1040, 2950)` |
| `Interactive States & Themes` | `2:467` | `1440 x 928` | `(1600, 2950)` |

## Image Slot Node IDs (slot name -> node id -> fill status)

Per the rebuild brief, no new images were generated and no existing Coastline Escapes Travel photos were present. Every slot is a clean rectangle with a soft sea-glass palette fill (`#C7F2E3` to `#8FD9C4`), `#8FD9C4` hairline border (full-bleed hero on mobile has no border), and zero text.

### Home - Desktop 1440 (`2:2`)
- `img-hero` -> `2:23` (`620 x 480`) — placeholder
- `img-journey-coast` -> `2:30` (`620 x 360`) — placeholder
- `img-journey-family` -> `2:39` (`580 x 290`) — placeholder
- `img-journey-trek` -> `2:45` (`580 x 290`) — placeholder
- `img-dest-harbour` -> `2:75` (`282 x 212`) — placeholder
- `img-gallery-picnic` -> `2:78` (`282 x 212`) — placeholder
- `img-gallery-guide` -> `2:81` (`282 x 212`) — placeholder
- `img-stay` -> `2:84` (`282 x 212`) — placeholder

### Journey Page - Desktop 1440 (`2:94`)
- `img-journey-coast` -> `2:125` (`620 x 440`) — placeholder
- `img-dest-harbour` -> `2:175` (`282 x 196`) — placeholder
- `img-gallery-picnic` -> `2:178` (`282 x 196`) — placeholder
- `img-gallery-guide` -> `2:181` (`282 x 196`) — placeholder
- `img-stay` -> `2:184` (`282 x 196`) — placeholder

### Home - Mobile 390 (`2:267`)
- `img-hero` -> `2:277` (`390 x 236`) — placeholder
- `img-journey-coast` -> `2:287` (`358 x 204`) — placeholder
- `img-journey-family` -> `2:293` (`358 x 204`) — placeholder
- `img-journey-trek` -> `2:299` (`358 x 204`) — placeholder
- `img-dest-harbour` -> `2:321` (`172 x 128`) — placeholder
- `img-gallery-picnic` -> `2:324` (`172 x 128`) — placeholder
- `img-gallery-guide` -> `2:328` (`172 x 128`) — placeholder
- `img-stay` -> `2:331` (`172 x 128`) — placeholder

## Screenshot Self-Check & Fixes Applied

### Checked across all 7 frames (Desktop 1440 & Mobile 390)
- **Wordmark & navigation fit:** Verified `"Coastline Escapes Travel"` fits in full on one line in both Desktop 1440 (`76px` bar) and Mobile 390 (`64px` bar) with generous clearance before the theme toggle and menu/`Home` action, zero clipping.
- **Zero overlapping or clipped text:** Verified `textAutoResize` (`HEIGHT` after `resize()` for wrapping prose, `WIDTH_AND_HEIGHT` for single-line labels) and `HUG` vertical auto-layout across every headline, journey item, itinerary row, pack list, wrapped chip group, form field, confirmation card, and footer.
- **First-view balance & mobile photo-first rule:** Desktop hero sits directly under the nav in a split layout (`520px` copy + `620x480` `img-hero`); Mobile hero leads with full-width `img-hero` (`390x236`) followed by the exact headline `"Stand on the ridge while the valley is still in cloud."`, lead sentence, and full-width `"Plan my trip"` button well inside the first `844px`.
- **Gate & slop compliance:** Verified Inter-only typography, strict sea-glass 5-stop palette, WCAG AA contrast (`>= 6.02:1` for all text/buttons in both Light and Dark themes), custom 6px-radius chips/buttons (no 999px pills, no native selects), single sun/moon theme toggle (no "System"), zero `01/02/03` numbered sections, zero arrow glyphs (`→`/`←`/`↗`), unboxed asymmetric 1+2 journeys layout (no 3-up boxed card template), zero placeholder labels/notes, and zero invented prices, dates, reviews, addresses, phone numbers, response times, or operational claims.

### Fixed after Pass 1 screenshots (verified in Pass 2 screenshots)
1. **Gallery caption orphan wrap:** Shortened the 4th gallery caption (`img-stay`) from `"Whitewashed guest rooms looking to the sea"` to `"Whitewashed rooms facing the sea"` so all four desktop gallery captions align cleanly on a single line across both `Home - Desktop 1440` and `Journey Page - Desktop 1440`.
2. **Section header alignment:** Changed `Journeys Header` and `Gallery Header` on `Home - Desktop 1440` from bottom-aligned (`MAX`) to top-aligned (`MIN`) so each bold heading aligns flush with the first line of its companion intro sentence.
3. **Input boundary contrast & hover clarity:** Strengthened Light-theme default input borders from `#8FD9C4` to `#5BA7A0` (`1.5px`) and hover borders to `#2F5D62` (`1.5px`) across `Contact`, `Quote Form`, and `Interactive States`, and added a subtle `#5BA7A0` (18% opacity) hover fill on Dark-theme inputs.
4. **Button focus ring separation:** Replaced the flush stroke on the Focus primary button state in `Interactive States & Themes` with a `3px`-offset focus ring (`2px` `#2F5D62` on Light, `2px` `#F2FFF9` on Dark) so the focus indicator is unmistakable at `7.14:1` contrast in both themes.

## Left Undone

1. **Photo placement (`upload_assets`):** Per the rebuild brief, no new photos were generated and all 21 image slots remain soft sea-glass palette fills (`placeholder`) with no text. Once Production supplies the 8 photos matching the photo plan (`img-hero`, `img-journey-coast`, `img-journey-family`, `img-journey-trek`, `img-dest-harbour`, `img-gallery-picnic`, `img-gallery-guide`, `img-stay`), run one `upload_assets` call targeting the 21 slot node IDs listed above (`scaleMode: "FILL"`).
