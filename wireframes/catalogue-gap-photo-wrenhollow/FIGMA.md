# Wrenhollow Photography — Catalogue Gap Showcase (Figma)

- **Figma file URL:** https://www.figma.com/design/ZPaurpfyi0rGo8Td05kaKB
- **File name:** `catalogue gap photographer Wrenhollow Photography`
- **File key:** `ZPaurpfyi0rGo8Td05kaKB`
- **Page:** `Wrenhollow Photography — Showcase` (page id: `0:1`)
- **Palette attribute:** `data-library-palette="rose-gold"`
  - Light theme stops: `#FFF4EC` (page ground), `#F8D7C9` (soft bands/cards/chips/slot fill), `#E8A598` (hairlines/focus halos), `#C27C7E` (borders/secondary accent), `#7A4A57` (text and single primary action colour; `#5E3642` hover stop)
  - Matching dark theme stops (derived from `#7A4A57` + rose-gold ramp): `#2B181E` (ground), `#3D232B` (surface), `#7A4A57` (primary action; `#8F5968` hover), `#C27C7E` (borders), `#E8A598` (focus rings/links), `#F8D7C9` (secondary text), `#FFF4EC` (primary text)
- **Typography:** Inter only (`Regular`, `Medium`, `Semi Bold`, `Bold`)

## Frames on Page (`0:1`)

| Frame | Node ID | Position (x, y) | Size (w × h) |
| --- | --- | --- | --- |
| Home — Desktop (1440) | `1:2` | 0, 0 | 1440 × 2064 |
| Home — Mobile (390) | `1:105` | 1520, 0 | 390 × 2129 |
| Weddings Portfolio — Desktop (1440) | `1:172` | 1990, 0 | 1440 × 2242 |
| Booking — Mobile (390) | `1:231` | 3510, 0 | 390 × 1248 |
| Confirmation — Mobile (390) | `1:320` | 3980, 0 | 390 × 843 |
| Contact — Desktop (1440) | `1:368` | 4450, 0 | 1440 × 876 |
| Interactive States & Dark Theme Strip | `1:438` | 0, 2362 | 1440 × 846 |

## Image Slots (slot name -> node id)

All 15 image slot rectangles across the frames (covering all 8 photo-plan assets) were filled in a single `upload_assets` call (`scaleMode: "FILL"`).

| Slot name | Frame | Node ID | Dimensions | Uploaded photo | Status |
| --- | --- | --- | --- | --- | --- |
| `img-hero` | Home — Desktop (1440) | `1:31` | 624 × 416 | `images/img-hero.jpg` | Filled (HTTP 200) |
| `img-wedding` | Home — Desktop (1440) | `1:50` | 381 × 254 | `images/img-wedding.jpg` | Filled (HTTP 200) |
| `img-event` | Home — Desktop (1440) | `1:55` | 381 × 254 | `images/img-event.jpg` | Filled (HTTP 200) |
| `img-portrait` | Home — Desktop (1440) | `1:60` | 381 × 254 | `images/img-portrait.jpg` | Filled (HTTP 200) |
| `img-family` | Home — Desktop (1440) | `1:65` | 510 × 340 | `images/img-family.jpg` | Filled (HTTP 200) |
| `img-hero` | Home — Mobile (390) | `1:122` | 350 × 233 | `images/img-hero.jpg` | Filled (HTTP 200) |
| `img-wedding` | Home — Mobile (390) | `1:139` | 350 × 233 | `images/img-wedding.jpg` | Filled (HTTP 200) |
| `img-event` | Home — Mobile (390) | `1:143` | 350 × 233 | `images/img-event.jpg` | Filled (HTTP 200) |
| `img-portrait` | Home — Mobile (390) | `1:147` | 350 × 233 | `images/img-portrait.jpg` | Filled (HTTP 200) |
| `img-wedding` | Weddings Portfolio — Desktop (1440) | `1:202` | 1200 × 680 | `images/img-wedding.jpg` | Filled (HTTP 200) |
| `img-gallery-couple` | Weddings Portfolio — Desktop (1440) | `1:205` | 740 × 493 | `images/img-gallery-couple.jpg` | Filled (HTTP 200) |
| `img-gallery-detail` | Weddings Portfolio — Desktop (1440) | `1:207` | 432 × 288 | `images/img-gallery-detail.jpg` | Filled (HTTP 200) |
| `img-event` | Weddings Portfolio — Desktop (1440) | `1:212` | 586 × 390 | `images/img-event.jpg` | Filled (HTTP 200) |
| `img-hero` | Weddings Portfolio — Desktop (1440) | `1:213` | 586 × 390 | `images/img-hero.jpg` | Filled (HTTP 200) |
| `img-studio` | Contact — Desktop (1440) | `1:394` | 480 × 320 | `images/img-studio.jpg` | Filled (HTTP 200) |

## Figma Tool Call Count (5 / 5 hard budget)

1. `whoami` — resolved Crom team `planKey` (`team::1707757492580390820`).
2. `create_new_file` — created `catalogue gap photographer Wrenhollow Photography` (`ZPaurpfyi0rGo8Td05kaKB`).
3. `use_figma` — built all 7 frames, auto-layout hierarchy, Light & Dark interactive states strip, and all 15 named image slots in one call (`payload.js`).
4. `upload_assets` — requested 15 single-use upload URLs (`nodeIds` for all 15 slots, `scaleMode: "FILL"`) and POSTed all 15 JPEG payloads via `python3` (all 15 succeeded with HTTP 200).
5. `get_screenshot` — rendered page `0:1` (`2048×1116` preview) to visually inspect all frames and image fills.

## Generated Photos (8 JPGs, all 1248 × 832, 3:2)

1. `img-hero`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-hero.jpg`
2. `img-wedding`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-wedding.jpg`
3. `img-event`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-event.jpg`
4. `img-portrait`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-portrait.jpg`
5. `img-family`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-family.jpg`
6. `img-gallery-detail`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-gallery-detail.jpg`
7. `img-gallery-couple`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-gallery-couple.jpg`
8. `img-studio`: `/tmp/handoff-gemini-fb0cd5c466c8-bd401a-Rg8H/repo/wireframes/catalogue-gap-photo-wrenhollow/images/img-studio.jpg`

## Upload Status

- **`upload_assets` succeeded for all 15 slots (8 unique photos).** Verified in the `get_screenshot` render of page `0:1`: every image frame displays its intended natural-light photo with clean `FILL` cropping and no placeholders or text overlays.

## Left Undone / Known Visual Issue

- **Multi-line text height clamping (spotted in call 5 `get_screenshot`, not patched to stay strictly within the 5-call hard budget):**
  - In `payload.js`, the `txt()` helper called `t.resize(opts.w, 20)` *after* `t.textAutoResize = "HEIGHT"`. In the Figma Plugin API, `resize()` resets `textAutoResize` to `"NONE"` (fixed 20 px height), so wrapped headings and body paragraphs visually overflow their 20 px box and overlap the sibling element directly underneath them across the content frames (while all photos, single-line controls, nav bars, footers, booking chips/grid, and the Light + Dark interactive states strip render cleanly).
  - **One-call fix if a follow-up `use_figma` pass is run:** load the four Inter styles, set `t.textAutoResize = "HEIGHT"` on every `TEXT` node whose `textAutoResize === "NONE"` (preserving its fixed width so auto-layout expands vertically around wrapped text), and reposition `Interactive States & Dark Theme Strip` (`1:438`) to `y = maxBottom + 120`.

## Text-overlap fix (10 Dec 2026)

- **Script saved:** `wireframes/catalogue-gap-photo-wrenhollow/fix-text.js` (adjusted from starter `./fix-text.js` to remove unsupported `figma.commitUndo()`, check vertical auto-layout containers bottom-up using `c.layoutPositioning !== 'ABSOLUTE'`, reposition `Interactive States & Dark Theme Strip` (`1:438`) below the expanded top-row frames, and return full overlap/clipping diagnostics).
- **`use_figma` call count:** `2 / 2` (Call 1 threw `Error: in commitUndo: "commitUndo" is not a supported API` from the starter script's final `figma.commitUndo()` line and rolled back; Call 2 removed `commitUndo()` and succeeded cleanly). No `get_screenshot`, `upload_assets`, `create_new_file`, or `whoami` calls were made.
- **Text nodes fixed:** `44` of `244` total text nodes had `textAutoResize === "NONE"` and were changed to `"HEIGHT"` (preserving exact fixed widths while expanding vertically to fit wrapped lines; `0` remained `"NONE"`, `59` total `"HEIGHT"`, `185` `"WIDTH_AND_HEIGHT"`). `0` additional `layoutSizingVertical = "HUG"` overrides were needed after switching to `"HEIGHT"`.
  - Desktop hero headline (`1:25`): `"Hold on to the laugh nobody posed for."` — `w: 520`, `h: 20 -> 112`, `textAutoResize: "HEIGHT"`, `layoutSizingVertical: "HUG"`.
  - Mobile hero headline (`1:118`): `"Hold on to the laugh nobody posed for."` — `w: 350`, `h: 20 -> 76`, `textAutoResize: "HEIGHT"`, `layoutSizingVertical: "HUG"`.
  - Dark preview hero headline (`1:623`): `"Hold on to the laugh nobody posed for."` — `w: 514`, `h: 34`, `textAutoResize: "WIDTH_AND_HEIGHT"`, `layoutSizingVertical: "HUG"`.
- **Containers hugged:** `0` fixed-height vertical auto-layout containers needed converting (`framesHugged: 0`), as all vertical content containers were already auto-hugging vertically and expanded automatically around the resized text.
- **Canvas frame repositioned:** `Interactive States & Dark Theme Strip` (`1:438`) moved from `y = 2362` to `y = 2588` (`maxBottom 2468 + 120`) so none of the expanded top-row frames overlap it.
- **Verification:** `clippedChildrenCount: 0`, `siblingOverlapsCount: 0`.
- **Updated top-level frame bounds (`0:1`):**
  - `Home — Desktop (1440)` (`1:2`): `0, 0` — `1440 × 2154`
  - `Home — Mobile (390)` (`1:105`): `1520, 0` — `390 × 2468`
  - `Weddings Portfolio — Desktop (1440)` (`1:172`): `1990, 0` — `1440 × 2333`
  - `Booking — Mobile (390)` (`1:231`): `3510, 0` — `390 × 1309`
  - `Confirmation — Mobile (390)` (`1:320`): `3980, 0` — `390 × 1003`
  - `Contact — Desktop (1440)` (`1:368`): `4450, 0` — `1440 × 939`
  - `Interactive States & Dark Theme Strip` (`1:438`): `0, 2588` — `1440 × 872`
- **Result returned by `use_figma`:**

```json
{
  "textNodes": 244,
  "fixedNone": 44,
  "hugged": 0,
  "framesHugged": 0,
  "huggedFrames": [],
  "statesMoved": {
    "id": "1:438",
    "name": "Interactive States & Dark Theme Strip",
    "y": "2362->2588"
  },
  "autoResizeCounts": {
    "HEIGHT": 59,
    "WIDTH_AND_HEIGHT": 185,
    "NONE": 0,
    "TRUNCATE": 0
  },
  "heroHeadlines": [
    {
      "id": "1:25",
      "characters": "Hold on to the laugh nobody posed for.",
      "w": 520,
      "h": 112,
      "ar": "HEIGHT",
      "vSize": "HUG"
    },
    {
      "id": "1:118",
      "characters": "Hold on to the laugh nobody posed for.",
      "w": 350,
      "h": 76,
      "ar": "HEIGHT",
      "vSize": "HUG"
    },
    {
      "id": "1:623",
      "characters": "Hold on to the laugh nobody posed for.",
      "w": 514,
      "h": 34,
      "ar": "WIDTH_AND_HEIGHT",
      "vSize": "HUG"
    }
  ],
  "clippedChildrenCount": 0,
  "clippedChildren": [],
  "siblingOverlapsCount": 0,
  "siblingOverlaps": [],
  "topFrameBounds": [
    { "id": "1:2", "name": "Home — Desktop (1440)", "x": 0, "y": 0, "w": 1440, "h": 2154 },
    { "id": "1:105", "name": "Home — Mobile (390)", "x": 1520, "y": 0, "w": 390, "h": 2468 },
    { "id": "1:172", "name": "Weddings Portfolio — Desktop (1440)", "x": 1990, "y": 0, "w": 1440, "h": 2333 },
    { "id": "1:231", "name": "Booking — Mobile (390)", "x": 3510, "y": 0, "w": 390, "h": 1309 },
    { "id": "1:320", "name": "Confirmation — Mobile (390)", "x": 3980, "y": 0, "w": 390, "h": 1003 },
    { "id": "1:368", "name": "Contact — Desktop (1440)", "x": 4450, "y": 0, "w": 1440, "h": 939 },
    { "id": "1:438", "name": "Interactive States & Dark Theme Strip", "x": 0, "y": 2588, "w": 1440, "h": 872 }
  ],
  "mutatedTextIdsCount": 44,
  "report": [
    "1:25 Hold on to the laugh nobody posed for. \"Hold on to the laugh nobody posed fo\" w:520->520 h:20->112",
    "1:26 Quiet, unhurried photography for weddings, family afternoons, and the gatherings you want to remember just as they felt. \"Quiet, unhurried photography for wed\" w:488->488 h:20->84",
    "1:51 Weddings \"Weddings\" w:381->381 h:20->26",
    "1:52 Full days and intimate ceremonies photographed quietly as they unfold, from calm mornings to dusk. \"Full days and intimate ceremonies ph\" w:381->381 h:20->46",
    "1:56 Events \"Events\" w:381->381 h:20->26",
    "1:57 Evening dinners, milestone gatherings, and shared tables alive with warmth, motion, and conversation. \"Evening dinners, milestone gathering\" w:381->381 h:20->46",
    "1:61 Portraits \"Portraits\" w:381->381 h:20->26",
    "1:62 Natural-light portraits by a quiet window or outdoors, unhurried and true to how you actually look. \"Natural-light portraits by a quiet w\" w:381->381 h:20->46",
    "1:67 Family afternoons, unhurried \"Family afternoons, unhurried\" w:574->574 h:20->34",
    "1:68 No stiff benches or asking children to sit still. We meet in a park or at home and follow your afternoon as it happens — blankets on grass, running between trees, and everyone actually in the frame together. \"No stiff benches or asking children \" w:574->574 h:20->78",
    "1:80 Tell us what you are planning \"Tell us what you are planning\" w:373->373 h:20->26",
    "1:81 Choose the kind of session and the light or day you prefer. We reply with open dates and answer any questions. \"Choose the kind of session and the l\" w:373->373 h:20->72",
    "1:86 Spend an easy hour or day together \"Spend an easy hour or day together\" w:373->373 h:20->26",
    "1:87 We work in natural light with gentle direction when you want it and quiet space when you are simply with each other. \"We work in natural light with gentle\" w:373->373 h:20->72",
    "1:92 Keep a calm, finished gallery \"Keep a calm, finished gallery\" w:373->373 h:20->26",
    "1:93 Your edited photographs arrive in a private online gallery, ready to download at full size, share with family, and print. \"Your edited photographs arrive in a \" w:373->373 h:20->72",
    "1:118 Hold on to the laugh nobody posed for. \"Hold on to the laugh nobody posed fo\" w:350->350 h:20->76",
    "1:119 Quiet, unhurried photography for weddings, family afternoons, and the gatherings you want to remember just as they felt. \"Quiet, unhurried photography for wed\" w:350->350 h:20->69",
    "1:140 Weddings \"Weddings\" w:350->350 h:20->24",
    "1:141 Full days and intimate ceremonies photographed quietly as they unfold, from calm mornings to dusk. \"Full days and intimate ceremonies ph\" w:350->350 h:20->42",
    "1:144 Events \"Events\" w:350->350 h:20->24",
    "1:145 Evening dinners, milestone gatherings, and shared tables alive with warmth, motion, and conversation. \"Evening dinners, milestone gathering\" w:350->350 h:20->42",
    "1:148 Portraits \"Portraits\" w:350->350 h:20->24",
    "1:149 Natural-light portraits by a quiet window or outdoors, unhurried and true to how you actually look. \"Natural-light portraits by a quiet w\" w:350->350 h:20->63",
    "1:153 01 — Tell us what you are planning \"01 — Tell us what you are planning\" w:350->350 h:20->22",
    "1:154 Choose the kind of session and the light or day you prefer. We reply with open dates and answer any questions. \"Choose the kind of session and the l\" w:350->350 h:20->63",
    "1:157 02 — Spend an easy hour or day together \"02 — Spend an easy hour or day toget\" w:350->350 h:20->22",
    "1:158 We work in natural light with gentle direction when you want it and quiet space when you are simply with each other. \"We work in natural light with gentle\" w:350->350 h:20->63",
    "1:161 03 — Keep a calm, finished gallery \"03 — Keep a calm, finished gallery\" w:350->350 h:20->22",
    "1:162 Your edited photographs arrive in a private online gallery, ready to download at full size, share with family, and print. \"Your edited photographs arrive in a \" w:350->350 h:20->63",
    "1:196 From quiet morning preparations to the last walk along the lane, we stay close to the people you love and let the day move at its own pace. No checklists of stiff poses — just the warmth, laughter, and small glances you might otherwise miss. \"From quiet morning preparations to t\" w:660->660 h:20->81",
    "1:209 Unposed from morning to dusk \"Unposed from morning to dusk\" w:432->432 h:20->26",
    "1:210 We work quietly alongside your guests, stepping in only when soft afternoon light or a quiet country lane invites ten unhurried minutes together before returning to the celebration. \"We work quietly alongside your guest\" w:432->432 h:20->96",
    "1:217 Write to tell us about your ceremony, the season you have in mind, and the people you want close. Ask for dates whenever you are ready. \"Write to tell us about your ceremony\" w:680->680 h:20->50",
    "1:246 Choose the kind of session and the light you prefer. Ask for dates — we check your preferred day and confirm by email. \"Choose the kind of session and the l\" w:350->350 h:20->63",
    "1:310 No payment is taken here. We reply by email with available dates. \"No payment is taken here. We reply b\" w:350->350 h:20->38",
    "1:337 Your session request is in \"Your session request is in\" w:306->306 h:20->30",
    "1:338 Thank you for writing to Wrenhollow Photography. We have your session preferences and will check open dates for you. \"Thank you for writing to Wrenhollow \" w:306->306 h:20->92",
    "1:352 1. We read your note carefully and check upcoming availability. \"1. We read your note carefully and c\" w:350->350 h:20->46",
    "1:353 2. You will receive a personal email with open dates and a simple outline for your session. \"2. You will receive a personal email\" w:350->350 h:20->46",
    "1:354 3. Once a date feels right, we plan the light and setting together at your pace. \"3. Once a date feels right, we plan \" w:350->350 h:20->46",
    "1:392 Whether you have a wedding season in mind, want to plan a quiet portrait session, or are still figuring out what kind of afternoon would suit your family, write to us here. We read every message ourselves and reply by email. \"Whether you have a wedding season in\" w:480->480 h:20->104",
    "1:393 Ask for dates — we photograph weddings, events, portraits, and family sessions by arrangement. \"Ask for dates — we photograph weddin\" w:480->480 h:20->48",
    "1:624 Quiet, unhurried photography for weddings, family afternoons, and the gatherings you want to remember just as they felt. \"Quiet, unhurried photography for wed\" w:680->680 h:20->46"
  ]
}
```
