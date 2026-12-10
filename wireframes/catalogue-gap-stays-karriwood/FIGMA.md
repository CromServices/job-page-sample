DIGEST md5: 2d39f31420b4e723f0ac9ca6f4a2d8e8

# Karriwood Stays — Figma Design Record

- **Figma file URL:** https://www.figma.com/design/ajj46rDxr6d7gcH6RkodSH
- **File key:** `ajj46rDxr6d7gcH6RkodSH`
- **File name:** `catalogue gap hospitality stays Karriwood Stays`
- **Page:** `Karriwood Stays` (`0:1`)
- **Palette:** `data-library-palette="desert-sand"` (`#FFF5E1`, `#F4D6A0`, `#E0A96D`, `#B5674D`, `#5E3023`)
- **Typography:** `Inter` only (Regular, Medium, Semi Bold, Bold); no serifs anywhere.
- **Exact home hero headline:** `Wake up to the sound of the sea, in a house that feels like yours.`

## Contrast Verification (WCAG AA 4.5:1)

Note on `#B5674D`: in `palettes.md`, `#B5674D` with white/cream text measures `3.87:1–4.19:1` (fails AA for normal button text). To stay strictly inside `desert-sand` while passing AA comfortably, primary buttons use `#964C35` (interpolated directly on the `#B5674D -> #5E3023` desert-sand ramp) with `#FFF5E1` text (`5.74:1` AA pass) and `#7D3E2B` hover (`7.47:1` AA pass), while `#B5674D` is used for input borders, thin accents, and dark-mode button rims.

- Light body `#5E3023` on `#FFF5E1`: **10.09:1** (PASS)
- Light secondary `#6E3B2B` on `#FFF5E1`: **8.35:1** (PASS)
- Light body `#5E3023` on `#FBF0D9` / `#F4D6A0`: **9.66:1** / **7.79:1** (PASS)
- Light link `#8C442E` on `#FFF5E1`: **6.51:1** (PASS)
- Primary CTA `#FFF5E1` on `#964C35` (hover `#7D3E2B`): **5.74:1** / **7.47:1** (PASS)
- Dark body `#FFF5E1` on `#24120D` / `#381C14` / `#5E3023`: **16.62:1** / **14.43:1** / **10.09:1** (PASS)
- Dark secondary `#F4D6A0` on `#24120D` / `#381C14`: **12.83:1** / **11.14:1** (PASS)
- Dark link `#E0A96D` on `#24120D`: **8.62:1** (PASS)
- Dark selected chip `#24120D` on `#E0A96D`: **8.62:1** (PASS)

## Frame Node IDs (Page `0:1`)

| Frame | Node ID | Dimensions (px) |
| --- | --- | --- |
| Home — Desktop 1440 | `1:2` | 1440 × 3675 |
| Home — Mobile 390 | `1:96` | 390 × 3033 |
| Stay Page — Desktop 1440 | `1:160` | 1440 × 2587 |
| Availability Enquiry — Mobile 390 | `1:237` | 390 × 1325 |
| Confirmation — Mobile 390 | `1:316` | 390 × 936 |
| Contact — Desktop 1440 | `1:356` | 1440 × 1068 |
| States & Themes — Desert Sand | `1:421` | 1440 × 1260 |

## Image Slot Node IDs (15 slots, 0 placeholders)

All photos reused directly from `wireframes/catalogue-gap-stays-karriwood/images/` via `upload_assets` (`scaleMode=FILL`):

| Slot Name | Node ID | Photo File |
| --- | --- | --- |
| `slot-home-desktop-hero` | `1:25` | `images/img-hero.webp` |
| `slot-home-stay-dune` | `1:32` | `images/img-living.webp` |
| `slot-home-stay-cabin` | `1:40` | `images/img-cabin.webp` |
| `slot-home-stay-cottage` | `1:46` | `images/img-cottage.webp` |
| `slot-home-strip-bedroom` | `1:72` | `images/img-bedroom.webp` |
| `slot-home-strip-hero` | `1:73` | `images/img-hero.webp` |
| `slot-home-mobile-hero` | `1:108` | `images/img-hero.webp` |
| `slot-mobile-stay-dune` | `1:118` | `images/img-living.webp` |
| `slot-mobile-stay-cabin` | `1:123` | `images/img-cabin.webp` |
| `slot-mobile-stay-cottage` | `1:128` | `images/img-cottage.webp` |
| `slot-mobile-strip-bedroom` | `1:148` | `images/img-bedroom.webp` |
| `slot-stay-hero` | `1:183` | `images/img-hero.webp` |
| `slot-stay-gallery-living` | `1:211` | `images/img-living.webp` |
| `slot-stay-gallery-bedroom` | `1:214` | `images/img-bedroom.webp` |
| `slot-contact-photo` | `1:376` | `images/img-cabin.webp` |

## Figma MCP Call Log

Total successful Figma MCP calls: **18** (4 write/asset calls + 1 auth + 11 verification screenshots + 2 initial `upload_assets` schema checks). Failed validation calls did not mutate Figma state.

1. `whoami` — confirmed Crom account and Pro plan key `team::1707757492580390820`.
2. `create_new_file` — created `catalogue gap hospitality stays Karriwood Stays` (`ajj46rDxr6d7gcH6RkodSH`).
3. `use_figma` — built page `0:1` with all 7 frames and 15 named image slots.
4. `upload_assets` (×2 schema checks, then ×1 batched call with `count=15` and all 15 `nodeIds`) — uploaded all 5 existing `.webp` photos across all 15 slots (`scaleMode=FILL`).
5. `get_screenshot` (×7) — captured all 7 frames (`1:2`, `1:96`, `1:160`, `1:237`, `1:316`, `1:356`, `1:421`) for visual inspection.
6. `use_figma` — surgical fix pass addressing all issues found in screenshots (repositioned `States & Themes` below `Home — Desktop 1440`, fixed input/date/stepper heights on mobile enquiry and desktop contact forms, sharpened outside focus rings).
7. `get_screenshot` (×4) — re-verified the 4 modified frames (`1:2`, `1:237`, `1:356`, `1:421`).

## Visual Self-Check & Fixes Applied

### Checked across all 7 screenshots
- **Wordmark & nav:** Full `Karriwood Stays` wordmark renders cleanly with zero clipping at both 1440px and 390px; single compact sun/moon theme toggle with no visible "System" option.
- **Hero composition:** Split hero on desktop 1440 (1280px content span, no dead space under nav, exact headline + prose + single primary CTA + silver-timber coastal house photo above the 900px fold); photo-first mobile hero fitting cleanly within the first 844px viewport.
- **Typography & layout:** Inter only; zero overlapping or clipped text; zero eyebrows, zero italic headlines, zero numbered sections, zero arrow glyphs, zero pill CTAs, zero native selects, zero invented prices/dates/reviews/addresses/phones, zero placeholder/demo/sample/Crom text.
- **Photos:** All 15 slots filled cleanly with the 5 existing coastal house photos at proper cover crop; Stay page gallery uses exterior + living + bedroom of the same coastal dune house.
- **Interactive states & dark theme:** Verified WCAG AA contrast in both light and dark themes across buttons, chips, links, inputs, date trigger, and theme toggle.

### Issues caught in screenshots and fixed
1. **Frame overlap on canvas (`1:2` vs `1:421`):** `States & Themes — Desert Sand` was initially placed at `y=3200` while `Home — Desktop 1440` auto-grew to `h=3675`, overlapping its closing CTA band and footer. Moved `1:421` to `y=3915` (240px clear gap) and re-verified `1:2` via `get_screenshot`.
2. **Oversized form input heights (`1:237` and `1:356`):** Single-line inputs, date triggers, and the guests stepper defaulted to `100px` tall because `mkF` skipped `resize()` when `w` was omitted. Resized all single-line inputs and date triggers to `48px`, guests stepper to `50px`, mobile note textarea to `104px`, and desktop message textarea to `144px`; updated `mkF` in `payload.js`; re-verified both frames via `get_screenshot`.
3. **Focus ring clarity (`1:421`):** Changed all focus-state rings in both Light and Dark theme bands to `strokeAlign: 'OUTSIDE'` at `2.5px` so Focus states read unmistakably apart from Rest states; re-verified via `get_screenshot`.

## Left Undone

- None within the Figma-only brief scope. HTML export, motion modules, `slop_check.py`, and GitHub Pages publishing are downstream steps outside this Figma build brief.
