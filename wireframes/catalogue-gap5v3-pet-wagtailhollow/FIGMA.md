# Wagtail Hollow Pet Lodge — Figma Handoff

- **Figma file URL:** https://www.figma.com/design/2Jp7rF7hL9vRfcVwSZEYHW
- **File key:** `2Jp7rF7hL9vRfcVwSZEYHW`
- **Page ID:** `0:1` (`Wagtail Hollow Pet Lodge`)
- **data-library-palette:** `tropical-punch`

## Frame Node IDs

| Frame | Node ID |
| --- | --- |
| Home (Desktop 1440) | `1:2` |
| Home (Mobile 390) | `1:147` |
| Book & Confirmation (Desktop 1440) | `1:179` |
| Stay Updates & Staff (Desktop 1440) | `1:273` |
| Potential A: Tag stack in depth (1440) | `1:318` |
| Potential B: Owner stay updates (1440) | `1:342` |
| Interactive States & Palette Strip | `1:392` |

## Image Slot -> Node ID

| Image Slot | File | Node ID |
| --- | --- | --- |
| Home Desktop Hero | `images/pet-hero.jpg` | `1:25` |
| Home Desktop Day at Lodge Prep | `images/pet-prep.jpg` | `1:81` |
| Home Desktop Boarding Suites | `images/pet-suite.jpg` | `1:113` |
| Home Mobile Hero | `images/pet-hero.jpg` | `1:155` |
| Home Mobile Boarding Suites | `images/pet-suite.jpg` | `1:175` |
| Potential A Hero | `images/pet-hero.jpg` | `1:335` |
| Potential B Today Photo 1 (Hero) | `images/pet-hero.jpg` | `1:389` |
| Potential B Today Photo 2 (Suite) | `images/pet-suite.jpg` | `1:390` |
| Potential B Today Photo 3 (Prep) | `images/pet-prep.jpg` | `1:391` |

## Figma MCP Calls Used (5 file-tool calls)

1. `whoami` (account/plan lookup)
2. `create_new_file` (created `2Jp7rF7hL9vRfcVwSZEYHW`)
3. `use_figma` (ran `payload.js` to compose all 7 frames)
4. `get_screenshot` (`1:2` Home Desktop 1440 — verified `1440x3728`, no overlap/clipping)
5. `get_screenshot` (`1:147` Home Mobile 390 — verified `390x1500`, no overlap/clipping)
6. `upload_assets` (requested upload URL for image slot placement)

## Left Undone

- Photo fills in Figma: the 9 named image slots (`1:25`, `1:81`, `1:113`, `1:155`, `1:175`, `1:335`, `1:389`, `1:390`, `1:391`) are ready in Figma for Production's `upload_assets` POST with `images/pet-hero.jpg`, `images/pet-prep.jpg`, and `images/pet-suite.jpg` (per L-135(j)(4), Production supplies and uploads the photos into the named slots).
