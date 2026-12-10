# Saltmere Journeys — Figma Wireframe Handover

- **Figma file URL:** https://www.figma.com/design/SCvuLOuboOLOMl62hArcg1
- **File key:** `SCvuLOuboOLOMl62hArcg1`
- **File name:** `catalogue gap travel Saltmere Journeys`
- **Page:** `Saltmere Journeys` (`0:1`)
- **Theme variable collection:** `Sea-Glass Theme` (`VariableCollectionId:1:2`, modes: `Light`, `Dark`)
- **Library palette:** `data-library-palette="sea-glass"` (`#F2FFF9`, `#C7F2E3`, `#8FD9C4`, `#5BA7A0`, `#2F5D62`)
- **Font:** `Inter` only (`Regular`, `Medium`, `Semi Bold`, `Bold`)

## Figma MCP Tool Call Budget (4 / 5 used)

1. `whoami` — resolved Crom team `planKey` (`team::1707757492580390820`)
2. `create_new_file` — created `"catalogue gap travel Saltmere Journeys"` (`SCvuLOuboOLOMl62hArcg1`)
3. `use_figma` — built all 7 frames, `Sea-Glass Theme` variables, and all 21 named image slots in one call (`payload.js`)
4. `get_screenshot` — rendered page `0:1` (`1756x2048`) to verify layout, typography, spacing, contrast, and interactive states

*(1 spare call unused; `upload_assets` was not called because photo generation hit a hard quota limit — see below.)*

## Frame Node IDs (Page `0:1`)

| Frame | Node ID | Size (px) | Position (x, y) |
| --- | --- | --- | --- |
| `Home - Desktop 1440` | `1:11` | `1440 x 2341` | `(0, 0)` |
| `Journey Page - Desktop 1440` | `1:108` | `1440 x 1842` | `(1560, 0)` |
| `Contact - Desktop 1440` | `1:206` | `1440 x 868` | `(3120, 0)` |
| `Home - Mobile 390` | `1:273` | `390 x 2838` | `(0, 2481)` |
| `Quote Form Step 2 of 3 - Mobile 390` | `1:344` | `390 x 1283` | `(510, 2481)` |
| `Confirmation - Mobile 390` | `1:424` | `390 x 933` | `(1020, 2481)` |
| `Interactive States & Themes` | `1:456` | `1440 x 758` | `(1560, 2481)` |

## Image Slot Node IDs (slot name -> node id)

Every image slot is a rounded rectangle with soft palette fill (`#C7F2E3`), `#8FD9C4` hairline border, and no text.

### Primary 8 slots (`Home - Desktop 1440`)
- `img-hero` -> `1:32` (`600 x 440`)
- `img-journey-coast` -> `1:39` (`376 x 248`)
- `img-journey-family` -> `1:48` (`376 x 248`)
- `img-journey-trek` -> `1:57` (`376 x 248`)
- `img-dest-harbour` -> `1:89` (`282 x 204`)
- `img-gallery-picnic` -> `1:92` (`282 x 204`)
- `img-gallery-guide` -> `1:95` (`282 x 204`)
- `img-stay` -> `1:98` (`282 x 204`)

### Additional slots (`Journey Page - Desktop 1440`)
- `img-journey-coast` -> `1:139` (`600 x 420`)
- `img-dest-harbour` -> `1:188` (`282 x 196`)
- `img-gallery-picnic` -> `1:189` (`282 x 196`)
- `img-gallery-guide` -> `1:190` (`282 x 196`)
- `img-stay` -> `1:191` (`282 x 196`)

### Additional slots (`Home - Mobile 390`)
- `img-hero` -> `1:288` (`350 x 224`)
- `img-journey-coast` -> `1:292` (`350 x 204`)
- `img-journey-family` -> `1:301` (`350 x 204`)
- `img-journey-trek` -> `1:310` (`350 x 204`)
- `img-dest-harbour` -> `1:332` (`167 x 124`)
- `img-gallery-picnic` -> `1:333` (`167 x 124`)
- `img-gallery-guide` -> `1:335` (`167 x 124`)
- `img-stay` -> `1:336` (`167 x 124`)

## Photo Plan & `upload_assets` Status

- **Slots filled by `upload_assets`:** **No.**
- **Reason:** All 8 calls to the `image-generator` subagent failed immediately with `HTTP 429 RESOURCE_EXHAUSTED` (`"You have exhausted your capacity on this model. Your quota will reset after 3h43m54s."`). Figma's `generate_image` MCP tool is outside the allowed Figma tools list for this brief, and outbound network fetches are disallowed by the shell safety rules. Per the brief fallback, all image slots were left empty with a soft sea-glass palette fill (`#C7F2E3`) and zero text.
- **Target absolute paths for the 8 photos (not yet created due to quota exhaustion):**
  1. `/tmp/handoff-gemini-26217a4f6042-bd401a-AcXu/repo/wireframes/catalogue-gap-travel-saltmere/images/img-hero.jpg`
  2. `/tmp/handoff-gemini-26217a4f6042-bd401a-AcXu/repo/wireframes/catalogue-gap-travel-saltmere/images/img-journey-coast.jpg`
  3. `/tmp/handoff-gemini-26217a4f6042-bd401a-AcXu/repo/wireframes/catalogue-gap-travel-saltmere/images/img-journey-family.jpg`
  4. `/tmp/handoff-gemini-26217a4f6042-bd401a-AcXu/repo/wireframes/catalogue-gap-travel-saltmere/images/img-journey-trek.jpg`
  5. `/tmp/handoff-gemini-26217a4f6042-bd401a-AcXu/repo/wireframes/catalogue-gap-travel-saltmere/images/img-dest-harbour.jpg`
  6. `/tmp/handoff-gemini-26217a4f6042-bd401a-AcXu/repo/wireframes/catalogue-gap-travel-saltmere/images/img-gallery-picnic.jpg`
  7. `/tmp/handoff-gemini-26217a4f6042-bd401a-AcXu/repo/wireframes/catalogue-gap-travel-saltmere/images/img-gallery-guide.jpg`
  8. `/tmp/handoff-gemini-26217a4f6042-bd401a-AcXu/repo/wireframes/catalogue-gap-travel-saltmere/images/img-stay.jpg`

## Left Undone

1. **Generate the 8 photos** once the `image-generator` quota resets (~3h44m from 2026-12-10T03:44Z), inspect each for readable text/artefacts, and save as JPG in `wireframes/catalogue-gap-travel-saltmere/images/`.
2. **Upload photos to Figma** with one `upload_assets` call targeting the 21 slot node IDs listed above (or the 8 primary Home desktop slot IDs plus the Journey/Mobile duplicates) using `scaleMode: "FILL"`.
