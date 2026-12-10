DIGEST md5: 2d39f31420b4e723f0ac9ca6f4a2d8e8

# Grevillea Fitness Co — Figma Wireframe Record

- **Status:** BLOCKED on Figma MCP server timeout (`context deadline exceeded` after 3m0s on `create_new_file` and subsequent `whoami` calls).
- **data-library-palette:** `coral-reef` (`#FFE5D9`, `#FFB4A2`, `#FF6F61`, `#E63E6D`, `#6B1E4F`, plus dark plum ground `#2B0A20` and crisp form surface `#FFFFFF`; primary light CTA uses `#6B1E4F` with `#FFFFFF` text at 11.10:1 because `#E63E6D` with white text fails WCAG AA at 3.98:1).
- **Font:** `Inter` only (`Regular`, `Medium`, `Semi Bold`, `Bold`).
- **Figma File URL:** Not created — `create_new_file` timed out twice after 3m0s each, and the `figma` MCP server became unresponsive to subsequent `whoami` calls.
- **Page ID:** Pending Figma file creation (`payload.js` targets `figma.root.children[0]` renamed to `Grevillea Fitness Co — Wireframes` via `await figma.setCurrentPageAsync(page)`).

## Planned Frame Node IDs (defined in `payload.js`, pending execution)

| Frame | Width | Node ID |
| --- | --- | --- |
| Home — Desktop 1440 | 1440 | Pending (`frames.homeDesktop`) |
| Home — Mobile 390 | 390 | Pending (`frames.homeMobile`) |
| Classes — Desktop 1440 | 1440 | Pending (`frames.classesDesktop`) |
| Booking Form — Mobile 390 | 390 | Pending (`frames.bookingMobile`) |
| Confirmation — Mobile 390 | 390 | Pending (`frames.confirmMobile`) |
| Contact — Desktop 1440 | 1440 | Pending (`frames.contactDesktop`) |
| Interactive States & Theme Strip | 1440 | Pending (`frames.statesStrip`) |

## Image Slot Mapping (defined in `payload.js`, pending `upload_assets`)

| Slot Name | Frame | Existing Photo / Placeholder | Node ID |
| --- | --- | --- | --- |
| `slot-img-studio-home-desktop` | Home — Desktop 1440 | `images/img-studio.webp` | Pending (`imageSlots.homeDesktopHero`) |
| `slot-img-welcome-home-desktop` | Home — Desktop 1440 | `images/img-welcome.webp` | Pending (`imageSlots.homeDesktopWelcome`) |
| `slot-img-studio-home-mobile` | Home — Mobile 390 | `images/img-studio.webp` | Pending (`imageSlots.homeMobileHero`) |
| `slot-img-welcome-home-mobile` | Home — Mobile 390 | `images/img-welcome.webp` | Pending (`imageSlots.homeMobileWelcome`) |
| `slot-img-welcome-contact-desktop` | Contact — Desktop 1440 | `images/img-welcome.webp` | Pending (`imageSlots.contactDesktopWelcome`) |

## Figma MCP Call Log (5 calls attempted, 1 succeeded, 4 timed out)

1. `whoami` — **OK** (authenticated as `Crom`, `team::1707757492580390820`, `tier: pro`).
2. `create_new_file` (`fileName: "catalogue gap fitness Grevillea Fitness Co"`, `editorType: "figma"`) — **ERROR**: timed out after 3m0s (`context deadline exceeded`).
3. `create_new_file` (`fileName: "catalogue gap fitness Grevillea Fitness Co"`, `editorType: "figma"`, `planKey: "team::1707757492580390820"`) — **ERROR**: timed out after 3m0s (`context deadline exceeded`).
4. `whoami` — **ERROR**: timed out after 3m0s (`context deadline exceeded`).
5. `whoami` (after writing `payload.js`) — **ERROR**: timed out after 3m0s (`context deadline exceeded`).

## Screenshot Checks & Fixes

- **Screenshots checked:** None yet — blocked before `create_new_file` / `use_figma` / `upload_assets` / `get_screenshot` could execute due to the `figma` MCP server hanging on `context deadline exceeded`.
- **Pre-flight fixes made in `payload.js`:**
  - Moved `f.resize(...)` before `primaryAxisSizingMode` / `counterAxisSizingMode` assignments in `makeFrame` so vertical auto-layout frames hug their content instead of locking to fixed height.
  - Replaced text-on-swatch-colour chips in the palette swatch bar with colour dots inside `#FFFFFF` chips with `#6B1E4F` labels (11.10:1 AA pass) so mid-ramp swatches (`#FF6F61`, `#E63E6D`) never hold low-contrast small text.
  - Verified `textAutoResize` is set AFTER `resize()` on every text node (`HEIGHT` for wrapping text, `WIDTH_AND_HEIGHT` for single-line labels), no `figma.currentPage = ...`, no `figma.commitUndo()`, no `createImageAsync`, and no `setPluginData`.

## Left Undone (Blocked by Figma MCP Timeout)

1. Create the Figma design file `"catalogue gap fitness Grevillea Fitness Co"` via `create_new_file` once the Figma MCP server/connection is healthy.
2. Execute `wireframes/catalogue-gap-fitness-grevillea/payload.js` via `use_figma`.
3. Upload `images/img-studio.webp` and `images/img-welcome.webp` to the five returned image slot node IDs via `upload_assets`.
4. Capture and visually inspect `get_screenshot` stills for all desktop 1440 and mobile 390 frames (plus the states strip), fix any visual issues found, and update this `FIGMA.md` with the final URL and node IDs.


---

## Update (Grok, after the Gemini run)

The Gemini run was blocked by Figma MCP timeouts, so Grok created the file and ran payload.js (whitespace-minified to fit the 50,000 character limit) via use_figma.

- **Figma file URL:** https://www.figma.com/design/aLCbnU5jzo4mLVIS1UkheC
- **File name:** catalogue gap fitness Grevillea Fitness Co
- Frames: Home Desktop 1:2, Home Mobile 1:84, Classes Desktop 1:150, Booking Mobile 1:275, Confirmation Mobile 1:362, Contact Desktop 1:408, States strip 1:476
- Photo slots are still plain placeholders in Figma; the existing photos are used in screens.html
- screens.html (Home, Classes, Contact) was rendered from the same copy
