# Lanternmoor Events — Figma Catalogue Gap Showcase

- **Figma file URL:** https://www.figma.com/design/fzGNuwdmflrjJ5RLFCF0rB
- **File key:** `fzGNuwdmflrjJ5RLFCF0rB`
- **File name:** `catalogue gap events Lanternmoor Events`
- **Page:** `Lanternmoor Events — Showcase` (`0:1`)
- **Palette:** `data-library-palette="midnight-bloom"` (`#0A0A1F`, `#2A1650`, `#7B2CBF`, `#E05297`, `#FFC2E0`; dark-first with matching light theme from the same stops)

---

## Figma Tool Call Budget (5 / 5)

| # | Tool | Target / Purpose |
|---|------|------------------|
| 1 | `whoami` | Retrieved Crom team `planKey` (`team::1707757492580390820`) |
| 2 | `create_new_file` | Created design file `catalogue gap events Lanternmoor Events` (`fzGNuwdmflrjJ5RLFCF0rB`) |
| 3 | `use_figma` | Executed `payload.js` to build all 7 frames and 21 named image slot instances on page `0:1` |
| 4 | `upload_assets` | Requested 5 upload URLs (`scaleMode: "FILL"`, `currentPageId: "0:1"`) and POSTed JPEG bytes via `python3` to fill all 5 instances of the 2 generated photos |
| 5 | `get_screenshot` | Captured full-page verification screenshot of page `0:1` (`1674×2048` rendered from `4560×5582`) |

---

## Frame Node IDs (Page `0:1`)

| Frame Name | Node ID | Dimensions (px) |
|------------|---------|-----------------|
| `Home — Desktop (1440)` | `1:2` | `1440 × 2625` |
| `Weddings Experience — Desktop (1440)` | `1:120` | `1440 × 2198` |
| `Contact — Desktop (1440)` | `1:211` | `1440 × 906` |
| `Home — Mobile (390)` | `1:282` | `390 × 2797` |
| `Enquiry Form — Mobile (390)` | `1:360` | `390 × 1300` |
| `Confirmation — Mobile (390)` | `1:452` | `390 × 911` |
| `Interactive States & Light Theme Strip` | `1:508` | `1440 × 1691` |

---

## Image Slot Node IDs (`slot name -> node id`)

### Primary Desktop / Showcase Slots
- `img-hero` -> `1:90` (`Home — Desktop (1440)`, `664×442`) — empty soft palette fill (`#221242`), no text
- `img-wedding` -> `1:12` (`Home — Desktop (1440)`, `405×270`) — empty soft palette fill, no text
- `img-private` -> `1:17` (`Home — Desktop (1440)`, `405×270`) — empty soft palette fill, no text
- `img-corporate` -> `1:22` (`Home — Desktop (1440)`, `405×270`) — **filled** (`imageHash: 7f8b5f9d33951e8c8bffb2b2a81709dbd28a4953`)
- `img-venue-hall` -> `1:58` (`Home — Desktop (1440)`, `302×220`) — empty soft palette fill, no text
- `img-gallery-lanterns` -> `1:61` (`Home — Desktop (1440)`, `302×220`) — empty soft palette fill, no text
- `img-gallery-table` -> `1:64` (`Home — Desktop (1440)`, `302×220`) — **filled** (`imageHash: 4ced2b60932c088121ef438e81c2b1c9d3b667ba`)
- `img-garden-night` -> `1:67` (`Home — Desktop (1440)`, `302×220`) — empty soft palette fill, no text

### Secondary / Reused Slot Instances Across Other Frames
- `img-wedding` -> `1:180` (`Weddings Experience — Desktop (1440)`, `704×440`) — empty soft palette fill
- `img-venue-hall` -> `1:129` (`Weddings Experience — Desktop (1440)`, `410×274`) — empty soft palette fill
- `img-gallery-lanterns` -> `1:132` (`Weddings Experience — Desktop (1440)`, `410×274`) — empty soft palette fill
- `img-gallery-table` -> `1:135` (`Weddings Experience — Desktop (1440)`, `410×274`) — **filled** (`imageHash: 4ced2b60932c088121ef438e81c2b1c9d3b667ba`)
- `img-garden-night` -> `1:268` (`Contact — Desktop (1440)`, `480×320`) — empty soft palette fill
- `img-hero` -> `1:344` (`Home — Mobile (390)`, `342×228`) — empty soft palette fill
- `img-wedding` -> `1:286` (`Home — Mobile (390)`, `342×210`) — empty soft palette fill
- `img-private` -> `1:291` (`Home — Mobile (390)`, `342×210`) — empty soft palette fill
- `img-corporate` -> `1:296` (`Home — Mobile (390)`, `342×210`) — **filled** (`imageHash: 7f8b5f9d33951e8c8bffb2b2a81709dbd28a4953`)
- `img-venue-hall` -> `1:348` (`Home — Mobile (390)`, `165×124`) — empty soft palette fill
- `img-gallery-lanterns` -> `1:349` (`Home — Mobile (390)`, `165×124`) — empty soft palette fill
- `img-gallery-table` -> `1:351` (`Home — Mobile (390)`, `165×124`) — **filled** (`imageHash: 4ced2b60932c088121ef438e81c2b1c9d3b667ba`)
- `img-garden-night` -> `1:352` (`Home — Mobile (390)`, `165×124`) — empty soft palette fill

---

## Photo Status & Absolute Paths

Two of the eight photos were generated, visually inspected (photographic, warm natural candlelight, zero text/logos/watermarks/people), saved as JPG inside `images/`, and uploaded into Figma:

1. `img-corporate` — `/tmp/handoff-gemini-007104eaf1fe-bd401a-6nDJ/repo/wireframes/catalogue-gap-events-lanternmoor/images/img-corporate.jpg` (836 KB, JPEG) — **generated & uploaded**
2. `img-gallery-table` — `/tmp/handoff-gemini-007104eaf1fe-bd401a-6nDJ/repo/wireframes/catalogue-gap-events-lanternmoor/images/img-gallery-table.jpg` (701 KB, JPEG) — **generated & uploaded**

The remaining six photos could not be generated because the `image-generator` subagent's underlying `generate_image` tool hit a model quota error (`HTTP 429 RESOURCE_EXHAUSTED: "You have exhausted your capacity on this model. Your quota will reset after 3h43m23s."`), including on retry:

3. `img-hero` — `/tmp/handoff-gemini-007104eaf1fe-bd401a-6nDJ/repo/wireframes/catalogue-gap-events-lanternmoor/images/img-hero.jpg` — **not created (HTTP 429 quota exhausted)**
4. `img-wedding` — `/tmp/handoff-gemini-007104eaf1fe-bd401a-6nDJ/repo/wireframes/catalogue-gap-events-lanternmoor/images/img-wedding.jpg` — **not created (HTTP 429 quota exhausted)**
5. `img-private` — `/tmp/handoff-gemini-007104eaf1fe-bd401a-6nDJ/repo/wireframes/catalogue-gap-events-lanternmoor/images/img-private.jpg` — **not created (HTTP 429 quota exhausted)**
6. `img-venue-hall` — `/tmp/handoff-gemini-007104eaf1fe-bd401a-6nDJ/repo/wireframes/catalogue-gap-events-lanternmoor/images/img-venue-hall.jpg` — **not created (HTTP 429 quota exhausted)**
7. `img-gallery-lanterns` — `/tmp/handoff-gemini-007104eaf1fe-bd401a-6nDJ/repo/wireframes/catalogue-gap-events-lanternmoor/images/img-gallery-lanterns.jpg` — **not created (HTTP 429 quota exhausted)**
8. `img-garden-night` — `/tmp/handoff-gemini-007104eaf1fe-bd401a-6nDJ/repo/wireframes/catalogue-gap-events-lanternmoor/images/img-garden-night.jpg` — **not created (HTTP 429 quota exhausted)**

### Did `upload_assets` fill the slots?
- **Partially (5 of 21 slot instances filled across 2 of 8 photo subjects).** `upload_assets` + `python3` HTTP POST returned `200 {"success": true}` for all 5 targeted nodes (`1:22`, `1:296`, `1:64`, `1:135`, `1:351`).
- The other 16 slot instances (corresponding to the 6 photos blocked by `generate_image` HTTP 429 quota exhaustion) were intentionally left as clean empty rectangles with the soft midnight-bloom palette fill (`#221242`, `1px` `#3D216D` border) and no text, per the brief.

---

## Left Undone / Known Issues

1. **Six missing photographs (`img-hero`, `img-wedding`, `img-private`, `img-venue-hall`, `img-gallery-lanterns`, `img-garden-night`):** Blocked by `image-generator` / `generate_image` HTTP 429 `RESOURCE_EXHAUSTED` (quota reset ~3h43m). Once quota resets, generate those 6 JPGs into `wireframes/catalogue-gap-events-lanternmoor/images/` and fill the remaining 16 slot node IDs listed above via `upload_assets`.
2. **Multi-line text box height overlap in Figma frames (spotted in `get_screenshot`):** In `payload.js` line 63 (`txt()`), `t.textAutoResize = 'HEIGHT'` was called *before* `t.resize(o.w, 20)`. Because `resize()` resets `textAutoResize` to `'NONE'`, wrapped multi-line text blocks (hero headlines, experience descriptions, Weddings prose, Contact intro, and Confirmation card body) kept a `20px` fixed box height and visually overlapped adjacent elements. Because the 5-call hard Figma tool budget was already reached on the verification screenshot (`5/5`), this was not patched in Figma. A single follow-up `use_figma` call setting `t.textAutoResize = 'HEIGHT'` on every `TEXT` node with wrapped width (or swapping `t.resize(o.w, 20); t.textAutoResize = 'HEIGHT';` in `payload.js`) will immediately resolve all vertical text spacing across every frame.

---

## Text-overlap fix (10 Dec 2026)

- **Script saved:** `wireframes/catalogue-gap-events-lanternmoor/fix-text.js` (adapted from `./fix-text.js` to reposition all four Row-2 top-level frames — `Home — Mobile (390)`, `Enquiry Form — Mobile (390)`, `Confirmation — Mobile (390)`, and `Interactive States & Light Theme Strip` — below the expanded Row-1 desktop frames with a `160px` gap, and to verify the Lanternmoor hero headline `"Walk in curious and leave with a story only your table knows."`).
- **`use_figma` calls used:** `1` (budget max `2`; no `get_screenshot`, `upload_assets`, `create_new_file`, or `whoami` called).
- **Text nodes fixed (`textAutoResize: 'NONE' -> 'HEIGHT'`):** `72` of `290` total `TEXT` nodes (`0` remained `'NONE'`; final counts: `91` `HEIGHT`, `199` `WIDTH_AND_HEIGHT`, `0` `NONE`, `0` `TRUNCATE`; `0` required an extra `layoutSizingVertical: 'FIXED' -> 'HUG'` change because setting `'HEIGHT'` hugged them automatically).
- **Fixed-height containers hugged:** `0` (`huggedFrames: []`; no fixed-height auto-layout container overflowed after text expansion).
- **Row-2 frames repositioned (`y: 2785 -> 2919`):** `4` (`1:282` `Home — Mobile (390)`, `1:360` `Enquiry Form — Mobile (390)`, `1:452` `Confirmation — Mobile (390)`, `1:508` `Interactive States & Light Theme Strip`).
- **Verification:** `clippedChildrenCount: 0`, `siblingOverlapsCount: 0`. Hero headline verified intact across all 3 occurrences:
  - `1:4` (`Home — Desktop (1440)`): `"Walk in curious and leave with a story only your table knows."` (`560 × 162`, `HEIGHT`, `HUG`, was `h: 20`)
  - `1:340` (`Home — Mobile (390)`): `"Walk in curious and leave with a story only your table knows."` (`342 × 108`, `HEIGHT`, `HUG`, was `h: 20`)
  - `1:743` (`Interactive States & Light Theme Strip`): `"Walk in curious and leave with a story only your table knows."` (`760 × 32`, `HEIGHT`, `HUG`, was `h: 20`)

### Updated Top-Level Frame Bounds (Page `0:1`)

| Frame Name | Node ID | Position (`x, y`) | Dimensions (px) |
|------------|---------|-------------------|-----------------|
| `Home — Desktop (1440)` | `1:2` | `0, 0` | `1440 × 2759` |
| `Weddings Experience — Desktop (1440)` | `1:120` | `1560, 0` | `1440 × 2388` |
| `Contact — Desktop (1440)` | `1:211` | `3120, 0` | `1440 × 966` |
| `Home — Mobile (390)` | `1:282` | `0, 2919` | `390 × 3050` |
| `Enquiry Form — Mobile (390)` | `1:360` | `490, 2919` | `390 × 1376` |
| `Confirmation — Mobile (390)` | `1:452` | `980, 2919` | `390 × 1078` |
| `Interactive States & Light Theme Strip` | `1:508` | `1560, 2919` | `1440 × 1729` |

### Raw `use_figma` Return Payload

```json
{"pageId":"0:1","pageName":"Lanternmoor Events — Showcase","textNodes":290,"fixedNone":72,"hugged":0,"framesHugged":0,"huggedFrames":[],"movedFrames":[{"id":"1:282","name":"Home — Mobile (390)","y":"2785->2919"},{"id":"1:360","name":"Enquiry Form — Mobile (390)","y":"2785->2919"},{"id":"1:452","name":"Confirmation — Mobile (390)","y":"2785->2919"},{"id":"1:508","name":"Interactive States & Light Theme Strip","y":"2785->2919"}],"autoResizeCounts":{"HEIGHT":91,"WIDTH_AND_HEIGHT":199,"NONE":0,"TRUNCATE":0},"heroHeadlines":[{"id":"1:4","characters":"Walk in curious and leave with a story only your table knows.","w":560,"h":162,"ar":"HEIGHT","vSize":"HUG"},{"id":"1:340","characters":"Walk in curious and leave with a story only your table knows.","w":342,"h":108,"ar":"HEIGHT","vSize":"HUG"},{"id":"1:743","characters":"Walk in curious and leave with a story only your table knows.","w":760,"h":32,"ar":"HEIGHT","vSize":"HUG"}],"clippedChildrenCount":0,"clippedChildren":[],"siblingOverlapsCount":0,"siblingOverlaps":[],"topFrameBounds":[{"id":"1:2","name":"Home — Desktop (1440)","x":0,"y":0,"w":1440,"h":2759},{"id":"1:120","name":"Weddings Experience — Desktop (1440)","x":1560,"y":0,"w":1440,"h":2388},{"id":"1:211","name":"Contact — Desktop (1440)","x":3120,"y":0,"w":1440,"h":966},{"id":"1:282","name":"Home — Mobile (390)","x":0,"y":2919,"w":390,"h":3050},{"id":"1:360","name":"Enquiry Form — Mobile (390)","x":490,"y":2919,"w":390,"h":1376},{"id":"1:452","name":"Confirmation — Mobile (390)","x":980,"y":2919,"w":390,"h":1078},{"id":"1:508","name":"Interactive States & Light Theme Strip","x":1560,"y":2919,"w":1440,"h":1729}],"mutatedTextIdsCount":72,"mutatedNodeIds":["1:4","1:5","1:94","1:13","1:14","1:18","1:19","1:23","1:24","1:98","1:33","1:40","1:47","1:54","1:59","1:62","1:65","1:68","1:104","1:122","1:123","1:182","1:184","1:185","1:130","1:133","1:136","1:191","1:140","1:141","1:144","1:145","1:148","1:149","1:152","1:153","1:156","1:157","1:195","1:264","1:265","1:266","1:340","1:341","1:284","1:287","1:288","1:292","1:293","1:297","1:298","1:301","1:304","1:309","1:314","1:319","1:346","1:416","1:417","1:429","1:444","1:457","1:458","1:470","1:472","1:473","1:475","1:476","1:478","1:479","1:743","1:744","1:282","1:360","1:452","1:508"],"report":["1:4 Walk in curious and leave with a \"Walk in curious and leave with a sto\" w:560->560 h:20->162","1:5 Lanternmoor is a stone hall and  \"Lanternmoor is a stone hall and wall\" w:520->520 h:20->84","1:94 Every evening is arranged around \"Every evening is arranged around the\" w:620->620 h:20->50","1:13 Weddings \"Weddings\" w:405->405 h:20->28","1:14 Ceremonies under garden wildflow \"Ceremonies under garden wildflowers \" w:405->405 h:20->48","1:18 Private celebrations \"Private celebrations\" w:405->405 h:20->28","1:19 Birthdays, anniversaries, and fa \"Birthdays, anniversaries, and family\" w:405->405 h:20->48","1:23 Corporate evenings \"Corporate evenings\" w:405->405 h:20->28","1:24 Long communal tables in our loft \"Long communal tables in our loft din\" w:405->405 h:20->48","1:98 Seasonal open-table suppers, gar \"Seasonal open-table suppers, garden \" w:520->520 h:20->48","1:33 Candlelit seasonal dinner in the \"Candlelit seasonal dinner in the sto\" w:780->780 h:20->22","1:40 Guided afternoon walk through th \"Guided afternoon walk through the cu\" w:780->780 h:20->22","1:47 Evening acoustic music under han \"Evening acoustic music under hanging\" w:780->780 h:20->22","1:54 Botanical arranging followed by  \"Botanical arranging followed by a wa\" w:780->780 h:20->22","1:59 The converted stone barn at twil \"The converted stone barn at twilight\" w:302->302 h:20->21","1:62 Paper lanterns strung along the  \"Paper lanterns strung along the gard\" w:302->302 h:20->21","1:65 Linen, brass cutlery, and candle \"Linen, brass cutlery, and candleligh\" w:302->302 h:20->42","1:68 The lantern-lit path to the main \"The lantern-lit path to the main doo\" w:302->302 h:20->21","1:104 Tell us what you are picturing a \"Tell us what you are picturing and w\" w:640->640 h:20->50","1:122 Weddings at Lanternmoor \"Weddings at Lanternmoor\" w:520->520 h:20->104","1:123 From quiet afternoon vows in the \"From quiet afternoon vows in the wal\" w:500->500 h:20->84","1:182 What the evening feels like \"What the evening feels like\" w:380->380 h:20->36","1:184 Guests arrive through the garden \"Guests arrive through the garden gat\" w:780->780 h:20->84","1:185 As dusk settles, paper lanterns  \"As dusk settles, paper lanterns come\" w:780->780 h:20->84","1:130 The converted stone barn lit for \"The converted stone barn lit for twi\" w:410->410 h:20->22","1:133 Paper lanterns glowing in the ga \"Paper lanterns glowing in the garden\" w:410->410 h:20->22","1:136 Linen, brass cutlery, greenery,  \"Linen, brass cutlery, greenery, and \" w:410->410 h:20->22","1:191 Every wedding booking includes t \"Every wedding booking includes the s\" w:360->360 h:20->50","1:140 Exclusive use of the stone hall  \"Exclusive use of the stone hall and \" w:820->820 h:20->24","1:141 The ceremony lawn, dining hall,  \"The ceremony lawn, dining hall, and \" w:780->780 h:20->22","1:144 Long wooden tables, chairs, line \"Long wooden tables, chairs, linen, a\" w:820->820 h:20->24","1:145 Set ahead of arrival with hangin \"Set ahead of arrival with hanging pa\" w:780->780 h:20->22","1:148 On-the-day venue hosts \"On-the-day venue hosts\" w:820->820 h:20->24","1:149 Quiet coordination with your cel \"Quiet coordination with your celebra\" w:780->780 h:20->22","1:152 Indoor wet-weather ceremony opti \"Indoor wet-weather ceremony option\" w:820->820 h:20->24","1:153 The stone barn and timber loft r \"The stone barn and timber loft remai\" w:780->780 h:20->22","1:156 Garden access for photographs \"Garden access for photographs\" w:820->820 h:20->24","1:157 Time along the walled flower bed \"Time along the walled flower beds an\" w:780->780 h:20->22","1:195 Share your preferred season and  \"Share your preferred season and appr\" w:640->640 h:20->50","1:264 Get in touch \"Get in touch\" w:480->480 h:20->50","1:265 Whether you are planning a weddi \"Whether you are planning a wedding, \" w:460->460 h:20->130","1:266 Visits to the stone hall and wal \"Visits to the stone hall and walled \" w:460->460 h:20->48","1:340 Walk in curious and leave with a \"Walk in curious and leave with a sto\" w:342->342 h:20->108","1:341 A stone hall and walled garden m \"A stone hall and walled garden made \" w:342->342 h:20->69","1:284 Gatherings we host \"Gatherings we host\" w:342->342 h:20->30","1:287 Weddings \"Weddings\" w:342->342 h:20->24","1:288 Ceremonies under garden wildflow \"Ceremonies under garden wildflowers \" w:342->342 h:20->42","1:292 Private celebrations \"Private celebrations\" w:342->342 h:20->24","1:293 Birthdays, anniversaries, and fa \"Birthdays, anniversaries, and family\" w:342->342 h:20->42","1:297 Corporate evenings \"Corporate evenings\" w:342->342 h:20->24","1:298 Long communal tables in our loft \"Long communal tables in our loft din\" w:342->342 h:20->42","1:301 Upcoming events \"Upcoming events\" w:342->342 h:20->30","1:304 Dusk Long-Table Supper \"Dusk Long-Table Supper\" w:342->342 h:20->22","1:309 Walled Garden Flower Walk and Te \"Walled Garden Flower Walk and Tea\" w:342->342 h:20->22","1:314 Lantern Walk and Courtyard Music \"Lantern Walk and Courtyard Music\" w:342->342 h:20->22","1:319 Autumn Wreath and Table Workshop \"Autumn Wreath and Table Workshop\" w:342->342 h:20->22","1:346 Around the hall and garden \"Around the hall and garden\" w:342->342 h:20->30","1:416 Plan your event \"Plan your event\" w:342->342 h:20->34","1:417 Tell us about the gathering you  \"Tell us about the gathering you have\" w:342->342 h:20->66","1:429 An approximate number is complet \"An approximate number is completely \" w:342->342 h:20->18","1:444 No deposit or commitment at this \"No deposit or commitment at this sta\" w:342->342 h:20->38","1:457 Thank you — your enquiry is with \"Thank you — your enquiry is with us\" w:294->294 h:20->60","1:458 We have received your note about \"We have received your note about a w\" w:294->294 h:20->69","1:470 What happens next \"What happens next\" w:342->342 h:20->26","1:472 1. We check open dates \"1. We check open dates\" w:342->342 h:20->22","1:473 Our venue hosts look over the ha \"Our venue hosts look over the hall a\" w:342->342 h:20->42","1:475 2. We send a personal reply \"2. We send a personal reply\" w:342->342 h:20->22","1:476 You will hear back by email with \"You will hear back by email with ava\" w:342->342 h:20->42","1:478 3. Walk the hall together \"3. Walk the hall together\" w:342->342 h:20->22","1:479 When you are ready, we arrange a \"When you are ready, we arrange a qui\" w:342->342 h:20->42","1:743 Walk in curious and leave with a \"Walk in curious and leave with a sto\" w:760->760 h:20->32","1:744 Lanternmoor is a stone hall and  \"Lanternmoor is a stone hall and wall\" w:720->720 h:20->46"]}
```
