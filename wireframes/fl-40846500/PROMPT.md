# PROMPT.md — FL 40846500 Ecommerce Website With Shipping Integration (Vela Home, a physical-goods store that ships with live carrier rates)

Bespoke design prompt for this lead only, written from Director's pack (`director/wireframe-2026-12-02/fl-40846500-ecommerce-shipping/`: post.md, scope.md, HANDOFF.txt, attachments/MANIFEST.md, which lists no client files). The gate-ready skeleton was used for file names and mechanics only. Brand, layout, palette, type and every image are new for this client.

## The build

From the Freelancer post (job 40846500), verbatim:

> "I’m ready to take my product line online and need a full-featured ecommerce website that makes buying—and shipping—straightforward for my customers."

> "The store will sell only physical goods, so every order must flow seamlessly from secure checkout to real-time shipping calculation and post-purchase tracking updates."

> "Shopping cart with secure online payment (major cards, PayPal or Stripe—open to your recommendation)"

> "Automatic shipping cost calculation at checkout, linked to USPS, FedEx, DHL or a comparable carrier API"

> "Tracking-number generation and status updates visible in the customer’s account and sent by email"

> "The design should load quickly, look polished on mobile and desktop, and include an easy-to-use admin area where I can add new products, upload photos, set inventory, and print packing slips without touching code."

> "The project is complete once I can process a test order from product page through payment, shipping label creation, and customer tracking email without errors."

Platform we recommended in the bid: Shopify (Director's bid). The wireframe shows the store the client's customers see and the admin the client uses, with no platform jargon on screen.

The client gave no brand, product type or photos, so the page uses a stand-in brand ("Vela Home", glazed stoneware: mugs, plates, bowls, vases) chosen because fragile goods make the shipping story matter. Swap in the client's own products and photos when supplied.

## Coverage checklist

| Requirement | Location |
|-------------|----------|
| Full ecommerce site for physical goods | home (hero, shop shelf), `?view=product`, cart drawer on every store view |
| Shopping cart with secure payment: cards, PayPal or Stripe | cart drawer; `?view=checkout` Card and PayPal tabs, card number / expiry / security code, encrypted-payment line, Pay button, order placed screen |
| Automatic shipping cost at checkout from USPS, FedEx, DHL | `?view=checkout` "Live rates for 78704, checked just now": USPS Ground Advantage, USPS Priority Mail, FedEx Home Delivery, FedEx 2Day, DHL Express, each with price and delivery days; picking one updates shipping, total and arrival date. Home wow band shows the same list. Product page "When will it arrive?" ZIP check |
| Tracking number and status visible in the customer's account | `?view=account`: "On its way", arrival day, carrier, Track on USPS, six-step progress line, dated scan history, items, address, past delivered order with Buy again |
| Tracking sent by email | `?view=email`: inbox with three emails (confirmed, on its way, delivered); on-its-way email with packing photo, arrival day, carrier, Track your parcel button; delivered email with doorstep photo |
| Loads quickly, polished on mobile and desktop | one variable font, 720px phone hero, everything below the fold lazy; built at 390 and 1440 |
| Easy admin: add products, upload photos, set inventory | `?view=admin`: product list with price fields and stock steppers, "Running low" flag, Add a product (photo drop, name, price, how many, packed weight for shipping rates, Save and show in shop) |
| Print packing slips without code | `?view=admin&tab=orders`: Orders to pack row, Print packing slip, slip preview (order, ship to, items, packed ticks, thank-you note) |
| Shipping label creation | Orders to pack: "Buy label and email tracking" confirms the label and the tracking email in one step |
| Done = a test order from product page through payment, label and tracking email | the views chain in that order: product, cart, checkout, order placed, account tracking, admin label, tracking email |
| Platform recommendation and timeline | Director's bid text |
| Examples of similar stores | Director's bid text; this page is the example |

## Feeling from the scope

The post's own words: buying and shipping should be "straightforward", every order should "flow" from checkout to tracking, and the site should "load quickly, look polished". The client wants a store that feels trustworthy and effortless to a buyer, and an admin that never needs code.

## Emotion of the scope

Client wants customers to feel: sure what they'll pay for shipping, confident the parcel is coming, and delighted when it arrives in one piece.

**Order tonight and watch it travel to your door.**

Register: a bright, calm direct-to-consumer homeware store. Pale sky blue and white with one confident vermilion for every action, a graphite stage for the delivery moment, wide expanded sans display type. Cool morning daylight. Never beige, never kraft-brown boxes, never a template grid on white.

### Feeling journey

#### First view — desire
Inner voice: "That's exactly the moment I want: the box open, the new mug in my hands."
Levers: diptych hero with the photo of a woman lifting a red mug out of a white box of new plates at her kitchen table; headline on a sky panel; one vermilion action "Choose your mug"; three plain promises (Card or PayPal, live carrier rates, broken on arrival replaced)

#### Checkout — sure
Inner voice: "Nine eighty-five, here by Friday. I know what I'm paying."
Levers: live rate list with carrier, service, days and price; the chosen row lifts in sky with a vermilion edge; totals and arrival date update as you pick; PayPal or card; encryption line

#### Tracking — calm
Inner voice: "It left Portland last night, it's in Denver, it's on time."
Levers: "On its way" set big in vermilion, arrival day, a progress line with done steps in green and the current step pulsing, dated scans, tracking email with the same promise

#### Admin — confident
Inner voice: "Photo, price, how many. Print the slip, buy the label, done."
Levers: list with stock steppers, add-product form with a photo drop, Orders to pack with the slip preview and one button that buys the label and emails tracking

### Never feel

- surprised by the shipping cost at the last step
- unsure where the parcel is
- that the admin needs a developer
- shown invented reviews, sales numbers or client details

## Standout moment

The wow band on the home page: on a graphite stage, the checkout's live carrier rate list sits on the left and a phone saying "On its way" sits on the right, floating over a photo of the parcel waiting at a pale blue front door. A dotted vermilion route runs from the chosen rate to the phone with a small parcel riding along it, and picking a different carrier changes the phone's carrier and arrival day straight away.

## Art direction

Layout family: photo diptych hero (photo bleeding left, sky copy column right) followed by a graphite "rate to doorstep" stage (rate sheet, route line, phone over doorstep photo), a four-up shelf on white, a mist owner band with a packing photo and a floating packing slip, then app-style views for checkout, account, inbox and admin. Different from fl-40846124 Meridian (dense department-store storefront, globe band, midnight navy, cobalt and lime, Sora) and fl-40846151 After Class (magazine cover with giant wordmark, violet and lilac, Anybody). Also different from Moroccan B2B (editorial split with zellige seam), Virgin Gorda (photo carousel with booking box) and Harbour Thread (browser-framed clip).

Images: one matched generated set in cool morning light, white, pale sky blue and vermilion only: hero (woman unboxing a red mug and sky plates), breakfast table, single products on a pale sky seamless (red mug, sky mug, plate stack, serving bowl, bud vase and jug), a packing table (mug wrapped in tissue, white boxes) and a white parcel on a doorstep at a pale blue door. Checked every frame for text, logos, hands, faces and creased garments. Rejected: first hero (creased shirt sleeves), its near-copy, and a doorstep frame with an open ribbon box. The packing photo is cropped to drop a paper roll with a brown core. "Vela Home" is a stand-in brand; "Maya Reyes" and the Austin address are walk-through values, not client data.

## Real copy

Plain shop language. Prices, carrier rates, dates and scan places are walk-through store values, not client data or claims. No reviews, ratings, sales figures, testimonials or client names. No platform jargon on screen: "Buy label and email tracking", "How many you have", "Packed weight, for shipping rates", "Running low". Order numbers are short ("Order 1048"); no long IDs on screen.

## Type & spacing scale

Archivo (one variable file, width 62 to 125): display at 125% width, weight 800; body and UI at normal width. No serif, not Bricolage, not Syne. Desktop: body 18, small 16 / 14, h3 22, h2 40, h1 56, price 28. Phone: body 17, h2 28, h1 32. Spacing 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96.

## Locks

Ink #14171F, vermilion #C9301A (button fill with white text), hot vermilion #FF6A4D (route line and admin wordmark on ink only), sky #D9ECFA, sky 2 #A9D3F2, mist #EEF6FC, muted #4A5463, delivered green #1F7A4D, white. No browns, rust, tan, sand or beige. AA: ink on white 17.9:1, ink on sky 14.8:1, white on vermilion 5.4:1, muted on white 7.7:1, on sky 6.3:1 and on mist 7.0:1, vermilion on white 5.4:1, hot vermilion on ink 6.3:1, white on ink 17.9:1, green on white 5.3:1. Body 18px desktop, 17px phone. One clear action per screen. Phone first view under 300 KB: 720px phone hero, one 90 KB font file, everything below the fold lazy.
