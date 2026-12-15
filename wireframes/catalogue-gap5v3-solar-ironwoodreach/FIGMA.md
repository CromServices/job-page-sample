# Figma Build Record — Ironwood Reach Solar (v2)

- **Figma URL**: https://www.figma.com/design/45fHK5J0DzRLwNUZq1krou
- **File key**: `45fHK5J0DzRLwNUZq1krou`
- **Page ID**: `0:1` (`Ironwood Reach Solar — v2 Neon Citrus`)
- **Palette**: `data-library-palette="neon-citrus"` (`#F4FF61`, `#B8F94A`, `#4FE08A`, `#12B5A6`, `#0A5C7A`, `#0A0A0A`, `#FFFFFF`)
- **Font**: `Inter` only (Regular, Medium, Semi Bold, Bold, Extra Bold)

## Frame Node IDs

| Frame | Node ID | Dimensions |
|---|---|---|
| Desktop — Light (1440) | `2:2` | `1440 x 5094` |
| Desktop — Dark (1440) | `2:122` | `1440 x 5094` |
| Mobile — Light (390) | `2:242` | `390 x 1647` |
| Interactive States Strip | `2:264` | `1280` wide |
| Workings Drawer & Office View | `2:281` | `1280` wide |

## Image Slot -> Node ID

| Image Slot | File | Node ID |
|---|---|---|
| `solar-hero.jpg (desktop)` | `images/solar-hero.jpg` | `2:16` |
| `solar-battery.jpg (desktop)` | `images/solar-battery.jpg` | `2:84` |
| `solar-rails.jpg (desktop)` | `images/solar-rails.jpg` | `2:96` |
| `solar-hero.jpg (mobile)` | `images/solar-hero.jpg` | `2:248` |
| `solar-battery.jpg (mobile)` | `images/solar-battery.jpg` | `2:260` |
| `solar-rails.jpg (mobile)` | `images/solar-rails.jpg` | `2:262` |

## Figma MCP Calls Used (6 total)

1. `whoami` — verified Pro team plan key `team::1707757492580390820`.
2. `create_new_file` — created `Ironwood Reach Solar` (`45fHK5J0DzRLwNUZq1krou`).
3. `use_figma` — initial page build (`payload.js`).
4. `get_screenshot` (`1:2`, `1:242`) — detected vertical auto-layout height reset from `resize()` ordering.
5. `use_figma` — rebuilt page with `resize()` before `layoutMode` / `primaryAxisSizingMode = "AUTO"`.
6. `get_screenshot` (`2:2`, `2:242`) — verified `1440 x 5094` desktop and `390 x 1647` mobile frames hug all content cleanly.

## Left Undone

- Production `upload_assets` call to populate the 6 named image slot nodes (`2:16`, `2:84`, `2:96`, `2:248`, `2:260`, `2:262`) with `images/solar-hero.jpg`, `images/solar-battery.jpg`, and `images/solar-rails.jpg` (per L-135(j)(4)).
