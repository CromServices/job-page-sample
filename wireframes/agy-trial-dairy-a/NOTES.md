# Larkmead Dairy — Concept Pack Notes

## What was built
- Entry page: `screens.html` paired with restyled `skeleton.css` and the existing `images/hero.jpg` and `images/doorstep.jpg` assets (untouched).
- Preserved the skeleton `data-layout="split-hero"`, `data-slot` structure, and `?view=home|services|contact` navigation:
  - **Home (`?view=home`)**: Split hero using `images/hero.jpg` beside the exact required headline (*"Open the door to milk that still tastes like morning."*), a two-column produce and cold-pack delivery section featuring `images/doorstep.jpg`, and a matcha-tinted summary band linking to accounts/order tracking, payment choices, and the delivery estimator.
  - **Ordering (`?view=services`)**: Split hero with `images/doorstep.jpg` leading into three interactive sections covering all core requirements:
    1. **Delivery cost estimator** (`#estimator`): town/postcode text input and custom radio-button chip group for package sizes (`Small chilled box`, `Family crate`, `Large larder box`) with live plain-words explanation of how shipping is worked out (no invented prices, no native `<select>`).
    2. **Payment choices** (`#payment`): card payment, digital wallet, and cash on delivery with inline SVG icons.
    3. **Customer account and order tracking** (`#account`): Create account / Sign in tab switcher with doorstep note input, paired with a four-stage cold-chain order tracking visual (no invented dates, prices, or statistics).
  - **Contact (`?view=contact`)**: Compact single-column hero, inquiry form using custom radio chips for topic selection (no native `<select>`), and concise delivery/payment notes without invented phone numbers, addresses, GST, or ABN.
- Theme toggle: single sun/moon icon button in the navigation bar following `prefers-color-scheme` by default, switching light/dark on click and saving to `localStorage` with no visible "System" option.
- Zero external requests and sans-only typography (`Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`).

## Palette usage (matcha-latte)
- **Light theme**:
  - `#F7F3E3` (cream): page ground and primary button / selected chip text (`9.62:1` against `#24452C`).
  - `#FFFDF5` (lifted cream tint): card and input surfaces (`10.4:1` against `#24452C`).
  - `#DCE6B8` (pale matcha): accent bands and tinted cards (`8.18:1` against `#24452C`).
  - `#A9C97A` (warm matcha): active order-tracking marker accent.
  - `#5E8F4A` / `#3E6636` (mid matcha / deepened control border): subtle decorative token and high-contrast input/chip borders.
  - `#24452C` (deep green): headings, primary text, links, focus ring, and the single primary action colour for buttons and selected chips; secondary prose uses `#34573A` (`7.35:1` on `#F7F3E3`, `6.25:1` on `#DCE6B8`).
- **Dark theme** (derived from `#24452C` and darker):
  - `#142619`: page ground and primary action button text (`8.58:1` on `#A9C97A`, `14.3:1` against `#F7F3E3`).
  - `#1C3422` / `#101E14`: elevated card surface and recessed input background.
  - `#24452C`: accent bands and tinted cards (`9.62:1` against `#F7F3E3`, `8.18:1` against `#DCE6B8`).
  - `#F7F3E3` and `#DCE6B8`: primary and secondary text plus focus ring (`#DCE6B8`).
  - `#A9C97A` (hover `#DCE6B8`): single primary action fill for buttons and selected chips, plus high-contrast control borders.

## Anything left undone
- Browser rendering and live screenshot inspection could not be run in headless mode because shell commands are disabled in this environment; responsive behaviour (390px, 1024px, 1440px) and WCAG AA contrast ratios were verified mathematically and by static audit.
