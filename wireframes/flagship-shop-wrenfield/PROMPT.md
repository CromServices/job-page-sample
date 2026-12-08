---
slug: flagship-shop-wrenfield
kind: catalogue-flagship
industry: online-shop
platform_look: shopify
interaction: product-turntable
palette: sea-glass
font: Epilogue
layout_family: shop-first
status: preview for Nate's review (not in the catalogue or bids)
---
# PROMPT.md: online shop flagship with a product turntable (flagship-shop-wrenfield)

Bespoke emotive prompt for Crom's online-shop catalogue flagship (Flagship 1 of 3, approved by Nate 8 Dec 2026 15:20 AWST), written by Production from Advisor's brief. It rebuilds the structure of fl-40851473 (search, filters, six-product grid, order lookup, account) with a new hero and no prices. The Figma board and this page come from the same prompt. No prospect files were opened.

## The build

The buyer brief, in the words shop owners use when they post this job:

> We need a Shopify store for our physical products. Customers should be able to search and filter products, create customer accounts, track their orders, and leave product reviews and ratings. We are launching with 1 to 20 products and want it to look clean and premium on a phone.

Wrenfield Ceramics is a made-up shop name (collision check in NOTES.md). The six pieces are one rendered matched set on the same studio sweep, same light and same camera; the turntable is 36 rendered frames of one dipped mug (24 on phones). No people appear. No prices, reviews, ratings, counts of customers, delivery times, stock levels, materials or origin claims are shown: cards say View, the sheet says Price shown at checkout, and reviews read No reviews yet.

## Coverage checklist

| Requirement (buyer brief) | Where |
|---|---|
| Shopify store for physical products | Shopify-style storefront: header with Shop, Delivery, Account and Bag, a product shelf, a product sheet with Add to bag |
| Launching with 1 to 20 products | Six-piece shelf grid that holds up to 20 products, two columns on phones; each product opens its own product sheet |
| Product search | Search box on the shelf that filters as you type |
| Filters | Type filter (Mugs, Bowls, Plates, Vases, Jugs, Planters) and Colour filter (Cream, Sea glass, Charcoal); result count in words; Nothing matches that state with Clear filters |
| Customer accounts | Account section: Sign in and Create an account cards, each opening its own short form |
| Order tracking | Delivery section: four-step tracker (Packed, Posted, On its way, Delivered) and a guest lookup by order number and email with Find my order |
| Product reviews and ratings | Empty five-star row and No reviews yet on the product sheet, and a Reviews section: No reviews yet. Be the first once your order arrives. No invented reviews or ratings |
| Clean and premium on a phone | 390 layout, swipe to turn, tap targets 48 px, phone first view about 180 KB |
| See every side before buying | Product turntable: auto turn on load, drag with inertia, scroll turns it on desktop, arrow keys, angle buttons with reduced motion |

## Emotion of the scope

Client wants customers to feel: curious, trusting, assured, cared for.

Feeling tags: curious, assured, in-control, cared-for.

A shopper wants to hold the thing before it arrives. The first screen is one dipped mug on a cool studio sweep, already turning: slowly, the way a cup is passed across a table, then settling at three-quarters with the handle towards them. Curious, trusting, assured, cared for. Pale sea-glass light, deep teal ink, a lot of quiet space, nothing shouting. The turn has weight: it slows to rest like a real object, a drag carries on a little and glides to a stop, buttons press in, the bag count ticks up. Nothing moves unless it is the thing they came to look at. Then the shelf answers plain questions fast: search, two filters, six matched pieces that show a second angle when you hover, and honest blanks where a new shop has no reviews and no prices to show yet.

Never: loud, decorated, earthy, fake proof, or a single flat photo.

### Feeling journey

#### First view — curious
Inner voice: Wait, what does the other side look like?
Levers: One dipped mug turning once on a cool studio sweep and settling with the handle towards me, a big plain headline, one button that says where it goes.

#### The showroom scroll — assured
Inner voice: Good, nothing is hidden. That is the mug I would actually get.
Levers: The stage stays put on desktop while three short notes scroll past (the handle, the rim, the far side) and the scroll turns the mug a full circle; a swipe turns it on a phone.

#### The shelf — in-control
Inner voice: Just the jugs. Only the cream ones. There.
Levers: Search that filters as I type, Type and Colour filters, a count in words, a second angle on hover, and a plain way back when nothing matches.

#### Delivery and account — cared-for
Inner voice: Someone has thought about what happens after I pay.
Levers: Four plain order steps, a guest lookup with just an order number and an email, two clear account doors, and honest No reviews yet instead of invented stars.

### Never feel

- tricked by a price, review or rating that is not real
- rushed by animation that moves for its own sake
- unsure what the back of a piece looks like

## Look

Epilogue (self hosted, one variable file, weights 400, 500 and 700), five sizes at 1440: 14, 18, 22, 30 and 72 (hero clamps to 40 on phones); 18px body on desktop and 17px on phone. Colour is the library sea-glass set on a light surface: page #F2FFF9, bands #C7F2E3, ink #173A3E, muted ink #3D5C5A, one accent #2F5D62 for buttons, selected chips, links and focus (white on it is about 7.5:1). The brief's desert-sand palette is an earth palette, and earth colours are out (Nate, 24 Nov 2026), so sea-glass replaces it. The studio sweep behind the pieces is a cool grey #E0E3E2. Buttons have a 6 px radius, lift 1 px on hover and press to 0.96. Layout family shop-first: a two-pane showroom with a sticky stage on desktop. Spacing sits on the 8 px scale; sections are padded 96 on desktop and 64 on phones.

## Motion

Added in code after the Figma layout, from the self-hosted motion library (scripts/modules/wireframe/motion/, module turntable; kernel plus turntable is about 2.8 KB gzipped). One signature moment: the turntable. One automatic turn of 2400 ms with easeOutQuart once the frames are loaded, landing on the three-quarter view; drag at 1 frame per 12 px with inertia decaying 0.92 per frame; on desktop the showroom section maps scroll to a full turn (the page is never locked and the wheel is never intercepted); arrow keys step one frame. Secondary: tactile buttons, a 160 ms tick on the bag count, card lift with a 220 ms second-angle cross-fade on hover devices, and a 160 ms grid re-flow when filters change. With reduced motion nothing moves on its own: the three-quarter frame shows straight away and Front, Side, Back and Top buttons switch views instantly. Without script the first frame is a normal image.

## Source

Figma board on the standing Crom wireframes file (page 41:2, desktop board 41:3, phone board 41:160), composed in one use_figma call (2 of 5 Figma calls used). The page is built from the same layout.
