# Ironwood Reach Solar (v2) — Figma Deliverable

- **Figma File URL:** https://www.figma.com/design/mkCvXendd7H729DfHKv3A7
- **File Key:** `mkCvXendd7H729DfHKv3A7`
- **Page ID:** `0:1` (`Page 1`)
- **data-library-palette:** `neon-citrus` (`#F4FF61` · `#B8F94A` · `#4FE08A` · `#12B5A6` · `#0A5C7A`, with `#0A0A0A` and `#FFFFFF`)

## Frame Node IDs
- **Desktop 1440 (`Ironwood Reach Solar — Desktop 1440`):** `2:2`
- **Mobile 390 (`Ironwood Reach Solar — Mobile 390`):** `2:132`
- **Potential Frame A (`Potential: sun across the roof`, 1440x2700):** `2:159`
- **Potential Frame B (`Potential: install tracker`, 1440x1024):** `2:188`
- **Interactive States Strip (`Interactive States Strip`):** `2:228`

## Image Slot -> Node ID Map
- `slot:hero-desktop` -> `2:14` (`images/solar-hero.jpg`, 827x806 at x:613, y:77)
- `slot:battery-desktop` -> `2:83` (`images/solar-battery.jpg`, 720x620 flush left)
- `slot:rails-desktop` -> `2:98` (`images/solar-rails.jpg`, 520x650 flush left)
- `slot:hero-mobile` -> `2:139` (`images/solar-hero.jpg`, 390x390 1:1 crop)
- `slot:battery-mobile` -> `2:152` (`images/solar-battery.jpg`, 390x293 4:3 crop)
- `slot:rails-mobile` -> `2:155` (`images/solar-rails.jpg`, 390x260 3:2 crop)
- `slot:potential-a-1` -> `2:163` (`images/solar-hero.jpg`, Morning)
- `slot:potential-a-2` -> `2:172` (`images/solar-hero.jpg`, Midday)
- `slot:potential-a-3` -> `2:181` (`images/solar-hero.jpg`, Late afternoon)
- `slot:potential-a-rails` -> `2:183` (`images/solar-rails.jpg`, 320x400 inset)
- `slot:potential-b-battery` -> `2:195` (`images/solar-battery.jpg`, 344x258)

## Figma Calls Used (7 total)
1. `whoami` — resolved `team::1707757492580390820`
2. `create_new_file` — created `mkCvXendd7H729DfHKv3A7`
3. `create_session` — session `55e30cd6-f159-44db-8d59-0e753e57d274`
4. `use_figma` — verified available fonts (`Archivo`, `Source Sans 3`, `IBM Plex Mono`) and page ID `0:1`
5. `use_figma` — built all 5 frames (`2:2`, `2:132`, `2:159`, `2:188`, `2:228`) in one batched script
6. `get_screenshot` (`2:2`, `2:132`) — captured desktop and mobile stills
7. `use_figma` — bounding-box text overflow audit across all 5 frames (0 issues)

## Left Undone
- Photo slots in the Figma file (`2:14`, `2:83`, `2:98`, `2:139`, `2:152`, `2:155`, `2:163`, `2:172`, `2:181`, `2:183`, `2:195`) are named placeholder frames ready for Production's `upload_assets` call (per L-135(j)(4), Production supplies and uploads the photos into the named slots). All photos are rendered live in `screens.html` via relative `images/` paths.
