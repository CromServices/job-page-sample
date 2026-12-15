# Marrow Lane Community Pantry — Figma Build Record

- **Figma File URL:** https://www.figma.com/design/GMK2J9lDgseD94VTxmv55Q
- **File Key:** `GMK2J9lDgseD94VTxmv55Q`
- **Page ID:** `0:1` (`Marrow Lane Community Pantry — Watermelon v2`)
- **Palette:** `data-library-palette="watermelon"` (`#FFE3E3`, `#FF8FA3`, `#FF4D6D`, `#6FD08C`, `#1F7A4C`, `#FFFFFF`, `#0A0A0A`)
- **Font:** `Inter` across every text layer (no serifs)

## Frame Node IDs

| Frame | Node ID | Dimensions |
|---|---|---|
| F1 Home - Desktop | `1:2` | 1440 × 3520 |
| F1 Home - Phone | `1:99` | 390 × 3460 |
| F2 Get food - Desktop | `1:167` | 1440 × 1720 |
| F2 Get food - Phone | `1:243` | 390 × 1560 |
| F3 What to expect - Desktop | `1:277` | 1440 × 2960 |
| F3 What to expect - Phone | `1:331` | 390 × 1920 |
| F4 Volunteer - Desktop | `1:372` | 1440 × 2160 |
| F4 Volunteer - Phone | `1:434` | 390 × 1760 |
| F5 Give - Desktop | `1:466` | 1440 × 1880 |
| F5 Give - Phone | `1:516` | 390 × 1560 |
| F6 Opening times - Desktop | `1:544` | 1440 × 1760 |
| F6 Opening times - Phone | `1:598` | 390 × 1560 |
| Interactive States Strip | `1:625` | 1440 × 360 |

## Image Slot -> Node ID

| Source File | Slot / Frame | Node ID |
|---|---|---|
| `images/nonprofit-hero.jpg` | F1 Home - Desktop hero | `1:14` |
| `images/nonprofit-hero.jpg` | F1 Home - Phone hero | `1:115` |
| `images/nonprofit-welcome.jpg` | F3 What to expect - Desktop header | `1:288` |
| `images/nonprofit-welcome.jpg` | F3 What to expect - Phone header | `1:338` |
| `images/nonprofit-welcome.jpg` | F5 Give - Desktop letterbox | `1:486` |
| `images/nonprofit-welcome.jpg` | F5 Give - Phone letterbox | `1:527` |
| `images/nonprofit-packing.jpg` | F1 Home - Desktop how pantry runs | `1:73` |
| `images/nonprofit-packing.jpg` | F1 Home - Phone how pantry runs | `1:158` |
| `images/nonprofit-packing.jpg` | F4 Volunteer - Desktop role strip | `1:403` |

## Figma MCP Calls Used

1. `whoami` — resolved plan key `team::1707757492580390820`
2. `create_new_file` — created `GMK2J9lDgseD94VTxmv55Q` (`editorType: "design"`)
3. `use_figma` — ran `payload.js` to build all 12 frames + Interactive States Strip
4. `upload_assets` — generated 9 `submitUrl`s (`scaleMode: "FILL"`) and uploaded all 3 photos into all 9 slots (HTTP 200)
5. `get_screenshot` — called on `1:2`, `1:99`, `1:167`, `1:277`, `1:372`, `1:625`

## Left Undone

- Remaining secondary routes listed in section 9 of the brief (About, News, Contact, Privacy, Accessibility, Office, 404) are not designed in this pass per section 3.
- `get_screenshot` PNGs were downloaded via `dl_shots.py` to scratch, where `read_file` reported empty files; layout coordinates, `textAutoResize`, and contrast pairs were verified directly in `payload.js` and `screens.html`.
