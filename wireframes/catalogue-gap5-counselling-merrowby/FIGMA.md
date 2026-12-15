# FIGMA

- Figma URL: https://www.figma.com/design/aA8wxy4BvoD7WyMvuZ9kZk
- File key: `aA8wxy4BvoD7WyMvuZ9kZk`
- Page ID: `4:2` (`Merrowby Counselling`)
- `data-library-palette`: `lilac-haze`
- Built by Antigravity (Gemini) from Production brief `/tmp/cgfix/rebuild/gap5-counselling/production-brief.md` (L-141).

## Frame Node IDs
- `Desktop — Light (1440)`: `4:3` (1440 x 2234)
- `Desktop — Dark (1440) & States Strip`: `4:159` (1440 x 529)
- `Mobile — Light (390)`: `4:192` (390 x 708)

## Image Slot -> Node ID
- `slot-hero-photo` (`images/counselling-hero.jpg`): `4:28`
- `slot-detail-photo` (`images/counselling-detail.jpg`): `4:94`
- `slot-waiting-photo` (`images/counselling-waiting.jpg`): `4:148`
- `slot-mobile-hero-photo` (`images/counselling-hero.jpg`): `4:202`

## Figma MCP Calls Used (6 total)
1. `get_metadata` (`fileKey: aA8wxy4BvoD7WyMvuZ9kZk`, `nodeId: 0:1`)
2. `create_session` (`fileKey: aA8wxy4BvoD7WyMvuZ9kZk`, `sessionId: 9b215a0e-975f-407e-b78f-808ececb9840`)
3. `use_figma` (created page `4:2`, frames `4:3`, `4:159`, `4:192`, and named image slots `4:28`, `4:94`, `4:148`, `4:202`)
4. `get_screenshot` (`4:3` — verified 1440x2234 hug)
5. `get_screenshot` (`4:159` — verified 1440x529 hug)
6. `get_screenshot` (`4:192` — verified 390x708 hug)

## Left Undone
- Placing the photo binaries into the 4 named Figma image slots (`4:28`, `4:94`, `4:148`, `4:202`) is left for Production's `upload_assets` call per L-135(j)(4); all 3 photos are copied into `images/` and rendered in `screens.html`.

## Update 15 Dec 2026
- All image slots in the Figma file are now filled with the matched photos in images/.
