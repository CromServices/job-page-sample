# PROMPT.md — FL 40846584 Physical Goods E-Commerce Website (Likho, a stationery shop that takes card or cash on delivery)

Bespoke design prompt for this lead only, written from Director's pack (`director/wireframe-2026-12-02/fl-40846584-physical-goods-shop/`: post.md, scope.md, HANDOFF.txt, attachments). The gate-ready skeleton was used for file names and mechanics only. Brand, layout, palette, type and every image are new for this client.

## The build

From the Freelancer post (job 40846584), verbatim:

> "I need a clean, fully-functional e-commerce site for selling physical products that require shipping. The core flow should let shoppers browse, add items to a cart, and check out smoothly using either credit or debit cards or a cash-on-delivery option."

> "I care most about a friction-free shopping cart and secure online payment gateway integration."

> "Shipping rules (zones, rates, automated labels) must be configurable so I can adjust pricing as my catalogue grows."

> "While product reviews or order-tracking pages are not essential for launch, please structure the build so those modules can be switched on later without major re-work."

> "Responsive storefront (desktop & mobile) with branded theme installed"

> "Product, cart, and checkout pages connected to credit/debit processing and cash-on-delivery workflow"

> "Admin dashboard set up for inventory, order management, and basic shipping calculations"

> "Clear hand-over notes or a brief video walkthrough showing me how to add new products and change rates"

Platform we recommended in the bid: WooCommerce (Director's bid). The wireframe shows the shop the client's customers see and the screens the client uses, with no platform jargon on screen. The budget is in rupees, so prices are in ₹ and delivery zones follow Indian geography.

The client gave no brand, product type or photos, so the page uses a stand-in brand ("Likho", Hindi for "write": notebooks, planners, brush pens, washi tape, gift boxes) chosen because light, giftable goods suit both card and cash on delivery and ship cheaply across zones. Swap in the client's own products and photos when supplied.

## Coverage checklist

| Requirement | Location |
|-------------|----------|
| Clean, fully working shop for physical products | home (hero, "Pick your paper" grid with category filters), `?view=product`, bag drawer on every shop view |
| Browse, add to cart, check out smoothly | category filter buttons, Add to bag on every product (bag count and drawer update), drawer "Go to checkout", one-page `?view=checkout` |
| Credit or debit cards or cash on delivery | `?view=checkout` "How do you want to pay?": Pay by card and Cash on delivery side by side; card fields with a secure-page line, or the cash note with the exact amount to keep ready; button changes to "Place order, pay ₹X on delivery"; order placed screen names the amount |
| Friction-free cart, secure payment | single checkout page, delivery charge shown from the PIN code before paying, lock line "Card details go straight to the bank's secure page" |
| Shipping zones and rates configurable | `?view=zones`: editable table (charge, free-above, delivery time, cash on delivery allowed) for Within Jaipur, Rest of Rajasthan, Rest of India; Add a zone (North-east and islands); cash on delivery charge and limit; live preview of what a bag costs in each zone by card and by cash; Save. Home spread: the same editor drives the checkout beside it |
| Automated labels | `?view=admin` orders table: Print label on each order |
| Reviews and order tracking switchable later | `?view=later`: Product reviews and Order tracking page, each with a switch, "Off for launch" or "On: shoppers can see this now", and a preview that comes alive when on |
| Responsive storefront with branded theme | Likho wordmark, ruled-notebook theme, built and checked at 390 and 1440 |
| Admin for inventory, orders, basic shipping calculations | `?view=admin`: orders with payment (card paid / cash to collect) and status; stock list with steppers and "running low"; Add a product; delivery rates in `?view=zones` |
| Hand-over notes or video walkthrough | how-to video tiles: home owner band (2) and `?view=admin` (3: add a product, change delivery rates, pack and mark shipped) |
| Test orders then a live transaction | the views chain product, bag, checkout, order placed, so a test order can be walked through end to end |
| Platform advice, low fees, scales | Director's bid text |

## Feeling from the scope

The post's own words: check out "smoothly", a "friction-free" cart, "secure" payment, rules the owner can "adjust" as the catalogue grows, modules "switched on later without major re-work". The client wants shoppers to trust paying either way and wants to feel in charge of rates and stock without help.

## Emotion of the scope

Client wants customers to feel: sure of the total before paying, whether by card or cash, and wants the owner to feel in control of every rate.

**Notebooks you'll want to fill, at your door this week.**

Register: a bright Indian stationery brand. White ruled paper, rani pink for every action, marigold as the happy accent, ink for weight. A rounded, friendly display face with a clean Indian-designed body face. Daylight through a jaali window. Never beige, never kraft-brown, never a template grid on grey.

### Feeling journey

#### First view — desire
Inner voice: "That's me opening the parcel. I want that pink notebook."
Levers: hero photo taped into a ruled page (marigold and pink tape strips), a woman in a white kurta lifting a rani-pink notebook out of a parcel; headline right of a pink margin rule; one action "Shop notebooks"; "Pay by card or cash on delivery" under it

#### Checkout — sure
Inner voice: "Rest of India, ₹119. Cash is thirty more. ₹1,397, fine, I'll pay at the door."
Levers: zone line from the PIN code, two equal pay choices, totals that flash marigold as they change, button that states the amount and how it's paid

#### Owner screens — confident
Inner voice: "I type 99 and the checkout shows 99. Stock, orders, labels, all here."
Levers: plain editable table with ₹ inputs, live preview per zone and payment, Save with a clear "Saved" line, orders table showing card paid or cash to collect, steppers for stock

#### Switch on later — calm
Inner voice: "Reviews and tracking are already there. I'll turn them on when I'm ready."
Levers: big switches, plain states, greyed previews that come alive

### Never feel

- surprised by a delivery or cash charge at the last step
- that cash on delivery is second-class
- that changing a rate needs a developer
- shown invented reviews, sales numbers or client details

## Standout moment

The home page spread: a two-page notebook opened flat on blush, spiral rings down the spine. On the left leaf, the shopper's checkout (bag, three delivery zones, Pay by card or Cash on delivery, total). On the right leaf, the owner's delivery-rate table with ₹ inputs and the cash on delivery charge, and an ink strip saying what the shopper now pays. Pick a zone or a way to pay and the total updates; type a new rate on the right and the left leaf's price and total change as you type, flashing marigold. The same rates reach `?view=checkout`.

## Art direction

Layout family: "open notebook". Ruled-paper backgrounds, a rani margin rule through the hero, a taped-in photo, and fixed notebook index tabs on the right edge linking all six screens (a tab strip on phone). The wow is a spiral-bound two-page spread. Different from fl-40846500 Vela Home (photo-and-panel hero, graphite rates stage, vermilion and sky, Archivo), fl-40846124 Meridian (department store, globe band, navy, cobalt and lime) and fl-40846151 After Class (magazine cover, violet, Anybody). Fonts avoid Archivo, Anybody and Instrument Sans; no serif, Bricolage or Syne.

Images: one matched generated set in soft daylight, white, rani pink and marigold: hero (a young woman in a crisp white cotton kurta lifting a pink notebook from a white parcel with pink tissue, jaali window, marigolds), owner (a man in a pressed pink shirt packing a notebook in a bright studio), desk (open pink dot-grid notebook, hand with a brush pen), and six products on a blush seamless. Checked every frame for text, logos, hands, faces and creased garments. Known minor items: the washi tape cores are small kraft-coloured circles and the desk photo includes a cup of chai; both are small and kept. "Likho" is a stand-in brand; Ananya Sharma, the Pune address, order names and the Jaipur rates are walk-through shop values, not client data.

## Real copy

Plain shop language in Indian English. Prices include GST. Rates, delivery times and orders are walk-through shop settings, not client data or claims. No reviews, ratings, sales figures or testimonials (the reviews preview holds placeholder words only and stays off). No platform jargon: "Delivery rates", "Free above", "Cash on delivery charge", "How many you have", "Print label", "Off for launch".

## Type & spacing scale

Baloo 2 (500 to 800, one variable file) for display; Mukta 400 and 700 for body and UI. Both are latin subsets with a separate tiny ₹ subset. Desktop: body 18, small 16 / 14, h3 22, h2 40, h1 66, totals 28. Phone: body 17, h2 28, h1 40. Spacing 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80. Ruled lines every 32px.

## Locks

Ink #1C1622, rani pink #C2185B (button fill with white text), deep pink #9E1149 (hover, cash to collect), bright rani #D81B6A (wordmark, margin rule, decorative only), marigold #FFC233 (tape, flash, totals on ink), blush #FDEBF2, rule #F6C9DA, muted #5E5163, line #E9D3DD, green #187A4A, white. No browns, rust, tan, sand or beige. AA: white on pink 5.87:1, pink on white 5.87:1, pink on blush 5.13:1, ink on marigold 10.96:1, marigold on ink 10.96:1, muted on white 7.41:1, muted on blush 6.47:1, green on white 5.36:1, ink on white 17.7:1. Body 18px desktop, 17px phone. One clear action per screen. Phone first view under 300 KB: 720px phone hero, 360px product images on phone, everything below the fold lazy.
