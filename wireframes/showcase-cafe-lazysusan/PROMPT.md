---
slug: showcase-cafe-lazysusan
kind: showcase
industry: restaurant-cafe
platform_look: squarespace
interaction: menu-order-booking
palette: mango-tango
font: Gabarito
layout_family: lazy-susan
status: built, not published (waiting for Nate's yes)
---
# PROMPT.md: cafe showcase with menu, order-ahead and table booking (showcase-cafe-lazysusan)

Bespoke emotive prompt for Crom's restaurant and cafe showcase piece (PRO-73, third of ten), written by Production. It is a reusable shelf piece for cafe, restaurant and hospitality bids, not a reply to one post. The Figma board and this page were built from the same prompt and spec. No prospect files were opened.

## The build

The buyer brief, in the plain words cafe owners use when they post this job on Upwork and Freelancer:

> We run a busy brunch cafe and our website is just a PDF menu and a phone number. We want customers to browse the menu on their phone, filter for vegan, vegetarian, gluten-free and dairy-free, add dishes to an order with options like milk, size and extras, choose a pickup time and pay when they collect. We also want table bookings: party size, date and a time slot, with a confirmation, and big groups told to call us. It has to look fresh and appetising with great food photos, work perfectly on a phone, and be easy for us to update. We'd like it on Squarespace.

The brief names no cafe, address or owner, so the page uses "Your Cafe", "Your street address", "Your email address", "0000 000 000", "ABN 00 000 000 000" and "No reviews yet". No reviews, ratings, testimonials, order counts or years in business are invented. The eleven dishes and drinks, their prices and options, the pickup times and the table availability are clearly made-up sample data held in the page script, for the cafe to set; ordering and booking run entirely in the browser and send nothing, and "Add to my calendar" saves a calendar file to the visitor's own device. The food photographs are one generated set shot from overhead on the same pale terrazzo in the same morning light. No people appear.

## Emotion of the scope

Client wants customers to feel: craving, curious, in-control, welcomed, reassured.

Feeling tags: craving, curious, in-control, welcomed, reassured.

It is Saturday morning and someone is still in bed scrolling for brunch. The first screen should make them hungry: a long terrazzo table seen from above, smashed avocado, shakshuka, pancakes and flat whites in warm sun, with a heavy rounded headline that says brunch is ready when they are. That is the pull. The wow is the turning table: a lazy susan of plates in 3D that turns as they scroll, that they can spin with a finger, and whatever dish lands at the front can be added in one tap. Then the menu answers the real questions fast: filter for vegan or gluten-free and the list changes at once, tap + to choose milk, size or extras with the price updating as they go, and watch the order print onto a paper docket with a pickup time. If they would rather sit down, a table for four on Saturday at 9:30 takes three taps.

**Brunch is ready when you are**

### Feeling journey

#### First view — craving
Inner voice: I want all of that, right now.
Levers: An overhead brunch table in warm sun across the full width, a heavy rounded headline with the second line in the accent colour, Order ahead and Book a table side by side, and a quiet line of facts: opening hours, Your street address, No reviews yet.

#### The turning table — curious
Inner voice: What else is on here? Ooh, that one.
Levers: Eight overhead plates on a tilted terrazzo lazy susan that turns as the section scrolls past, spins with a drag and snaps a dish to the front, lifted and named with price, dietary marks and description, plus arrows, arrow keys and Add to order. With reduced motion nothing turns on its own.

#### The menu — in-control
Inner voice: I can see exactly what I can eat and what it costs.
Levers: Category and dietary filters that combine and change the list at once with the count in words, a clear empty state with one-tap fixes, every dish marked Vegan, Vegetarian, Gluten-free, Dairy-free or an option, a + that quick-adds simple items and opens choices for the rest, with required choices, live price, quantity and a note.

#### Booking — welcomed
Inner voice: They have a table for us, and they want us there.
Levers: A photo of the window table, party size 1 to 8 with a call-us state for 9 or more, fourteen days with Mondays closed and a fully booked day that points to the next free one, time slots with full ones shown, details with errors in words, a summary line, then You are booked in with a calendar file, Change booking and Cancel booking.

#### The order — reassured
Inner voice: It is ordered, it is ready at 9:15, I pay when I get there.
Levers: A paper docket with a torn edge where lines print in, quantity and remove controls, a total, real pickup times from now (or the next open day), name and mobile with errors in words, then the order number, ready time and a pickup calendar file. On a phone the docket is a bottom sheet opened from a bar that always shows the count and total.

### Never feel

- tricked by a price that changes at the counter
- unsure whether a dish is safe for their diet
- sold to with invented reviews, ratings or busy-cafe claims

## Look

Gabarito (self hosted, one variable file with weight 400 to 900, latin subset): heavy rounded geometric headings at 800 to 900, 18px body on desktop and 17px on phone. The accent is the colour library's mango-tango set: mango #FF8A3D for buttons and selected states (always with ink #24101B text on top), saffron #FFC24B for highlights, and a deep berry #8E1F4A for links, the headline accent and focus in the light theme. Light theme is white #FFFFFF with a cool grey #F4F5F6 surface so the food carries the warmth; dark theme is a plum night #170A12 with #24131D surfaces and saffron links. The order docket stays paper white in both themes. A visible toggle in the header switches themes and is remembered. The layout family is the lazy susan: a full-width overhead table hero, a tilted turning table of plates, an unboxed menu list with round plate photos beside a sticky paper docket, and a split booking block with a window-table photo. It is drawn as a clean, image-led Squarespace-style site with generous space. Texture is a fine grain over the page, the terrazzo top of the turning table and the docket's torn edge and stripe. Motion is the scroll and drag driven turning table, a slow hero zoom, scroll reveals, order lines printing into the docket, a pop on the confirmation seal and a sliding options sheet. With reduced motion turned on, nothing moves on its own: the table only turns when asked and does so instantly. Breakpoints at 1100, 980, 860 and 700 pixels.

## Source

Generated by `scripts/modules/wireframe/figma_wireframe.py` from Production's emotive prompt (`EMOTIVE-PROMPT.md`) and `figma/spec.json`. Figma board on the standing Crom wireframes file (page 34:2, board 34:3, frames 34:5 menu light 1440, 34:114 booking dark 1440, 34:174 menu light 390). The page is built from the same spec.

## Coverage checklist

| Requirement (buyer brief) | Where |
|---|---|
| Browse the menu on a phone | 390px layout with round plate photos, dietary marks and a + on every dish; the turning table works with a finger |
| Filter for vegan, vegetarian, gluten-free and dairy-free | Four dietary filters that combine, plus Plates, Bakery and Drinks; count in words; empty state with Show every category and Clear dietary choices |
| Add dishes with options like milk, size and extras | Options sheet with required choices (milk, base), size, extras with prices, leave-outs, quantity 1 to 10, a note and a live price; simple items add in one tap |
| Choose a pickup time | Pickup chips from now in 15-minute steps (or as soon as possible), or the next open day when closed; error when none is chosen |
| Pay when they collect | Docket total, Pay when you collect, name and mobile with errors in words, order number, ready time and pickup calendar file |
| Table bookings: party size, date and time slot | 1 to 8 people, fourteen days with Mondays closed and a fully booked day, time slots with full ones shown and more full for big groups |
| Confirmation | You are booked in, summary, 15-minute hold note, calendar file, Change booking and Cancel booking with Book again |
| Big groups told to call | 9 or more shows a call-us state with the phone slot |
| Fresh and appetising with great food photos | One matched overhead food set on terrazzo in morning light, mango-tango palette, light and dark themes |
| Works perfectly on a phone | Bottom bar with count and total, docket as a bottom sheet with focus kept inside, options as a bottom sheet, phone first view under 300 KB |
| Squarespace, easy to update | Drawn as a Squarespace-style site; the build would run on the client's Squarespace with the menu in its commerce or menu blocks and a booking tool they already use |
| No invented proof | Cafe name, address, phone, ABN and reviews are all slots; dishes, prices and times are clearly sample data |
