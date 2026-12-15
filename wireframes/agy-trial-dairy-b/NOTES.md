# Alderbrook Dairy — Concept Page Pack Notes

## What was built
Built a finished, self-contained HTML/CSS/vanilla-JS concept page pack for a made-up pasture-raised dairy e-commerce brand (**Alderbrook Dairy**) inside `wireframes/agy-trial-dairy-b/`, preserving the skeleton's `data-slot` structure and `?view=` routing (`home`, `services`, `contact`):

- **`?view=home` (Shop & Delivery Estimator):**
  - Split hero (`<= 1200px` canvas width) pairing the hero media frame with the customer-outcome headline (*"Fresh milk and cultured butter, still cold when you lift the lid."*) and direct CTAs to Checkout & Shipping and Account & Tracking.
  - Four chilled dairy staples (Whole Pasture Milk, Cultured Table Butter, Pot-Set Natural Yoghurt, Farmhouse Aged Cheddar) with interactive box selection toggles (no invented prices) synced to the delivery estimator beside them.
  - Live **Delivery Cost Estimator** using a destination input, delivery area custom chips, and package size custom chip buttons (`Small cooler`, `Standard cooler`, `Family crate`, with no native `<select>`). Displays matched destination, package size, and wool/gel cold-chain packing while stating that exact shipping cost is calculated live at checkout (no invented prices).
  - Three-card overview linking directly to Account & Tracking, Payment Choices, and the Shipping Calculator.
- **`?view=services` (Checkout, Payment Choices & Shipping Calculator):**
  - Split hero introducing flexible checkout and chilled shipping.
  - Interactive **Payment Method** screen supporting **Card** (debit/credit fields), **Digital wallet** (`Apple Pay` / `Google Pay` chips), and **Cash on delivery** (doorstep handover details), all switched via custom radio chips with inline confirmation feedback.
  - Full **Chilled Shipping Calculator** combining postcode/town input, delivery area chips, package size custom chip buttons, and chilled courier tier chips without inventing prices.
- **`?view=contact` (Customer Account & Order Tracking):**
  - Compact single-column header band (avoiding an empty split-hero column) above a two-column Account + Tracking workspace.
  - **Customer Account** panel with `Create account` / `Sign in` tab chips, saved delivery location, preferred package size chips, and preferred payment method chips.
  - **Order Tracking** panel with reference lookup, stage selector chips, a four-stage chilled delivery tracker (*Order received → Chilled pack sealed → With chilled courier → Delivered to door*), and live summary synced with account preferences (no invented dates, addresses, reviews, or prices).
- **Theme toggle & accessibility:**
  - Single small sun/moon icon button in the top navigation bar; no visible "System" option; defaults to `prefers-color-scheme` and persists manual toggle in `localStorage`.
  - Sans-serif stack only (`Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`), zero serif fallbacks, zero external requests, zero native `<select>` elements.

## Palette used
- **`matcha-latte`** from the palette library: `#F7F3E3`, `#DCE6B8`, `#A9C97A`, `#5E8F4A`, `#24452C`.
- **Light theme:** `#F7F3E3` ground, `#FCFBF4` card surface, `#DCE6B8` secondary bands, `#24452C` primary ink and primary buttons (with `#F7F3E3` text, 9.6:1 contrast), `#A9C97A` soft tags with `#24452C` ink (5.7:1).
- **Dark theme:** `#24452C` ground, `#1B3622` / `#2C5235` card and band surfaces, `#F7F3E3` / `#DCE6B8` ink (7.9:1–11.9:1), `#A9C97A` primary action/selected chip background with `#152B1B` ink (8.0:1).
- `#5E8F4A` is used exclusively for borders and non-text UI accents (never as text color or text background) so every text, chip, input, label, selected, and focus state exceeds WCAG AA 4.5:1 in both themes.

## How images were handled
- Two 4:3 natural-light editorial mood photos (no text, no hands, no people, no smudges) were generated as JPGs using the `image-generator` subagent and visually inspected:
  1. Hero dairy still life: `/home/box/.gemini/antigravity-cli/brain/705c7e60-b9d4-4eee-b599-8a97b785d4a6/hero_dairy_1796869722574.jpg`
  2. Chilled delivery box still life: `/home/box/.gemini/antigravity-cli/brain/705c7e60-b9d4-4eee-b599-8a97b785d4a6/chilled_pack_1796869724093.jpg`
- However, the `image-generator` subagent saves binary JPG files only into the session artifact directory, and in this headless session shell commands are auto-denied with no binary file-copy tool available. Because those JPGs could not be copied into `wireframes/agy-trial-dairy-b/images/`, referencing `images/*.jpg` would have produced broken images when served from the repository.
- Following the brief's fallback rule, `screens.html` therefore renders clearly marked 4:3 framed image slots (`Image slot: <what the photo shows>`) in both hero media panels, with no illustrations used as heroes. If the two generated JPGs are copied into `wireframes/agy-trial-dairy-b/images/hero-dairy.jpg` and `wireframes/agy-trial-dairy-b/images/chilled-pack.jpg`, each `<figure class="image-slot">` can be replaced directly with the corresponding `<img>`.

## What could not be done
- **Copying generated JPGs into `images/`:** Blocked by auto-denied shell commands and lack of a binary file-copy tool in headless mode; handled cleanly with the prescribed framed image slots and artifact paths documented above.
- **Browser screenshot proofing (`1440x900` and `390x844` at DPR 2) and `slop_check.py`:** Could not be executed because shell commands are auto-denied in headless mode and `scripts/modules/wireframe/checks/slop_check.py` is not present in this checkout. Contrast ratios, responsive breakpoints (`1440`, `1024`, `960`, `600`, `390`), and copy rules were audited manually against the code.
