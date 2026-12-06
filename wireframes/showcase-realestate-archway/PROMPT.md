---
slug: showcase-realestate-archway
kind: showcase
industry: real-estate
platform_look: webflow
interaction: property-search
palette: midnight-bloom
font: Mona Sans
layout_family: archway-gallery
status: built, not published (waiting for Nate's yes)
---
# PROMPT.md: real estate showcase with property search (showcase-realestate-archway)

Bespoke emotive prompt for Crom's real estate showcase piece (PRO-73, second of ten), written by Production. It is a reusable shelf piece for real estate and property bids, not a reply to one post. The Figma board and this page were built from the same prompt and spec. No prospect files were opened.

## The build

The buyer brief, in the plain words agency owners use when they post this job on Upwork and Freelancer:

> We're a small real estate agency and our website is a template that looks like every other agent's. Buyers want to search our listings properly: by suburb, price range, bedrooms, bathrooms and property type, sorted by newest or price, and to see where the homes are on a map. They should be able to save the ones they like, open a listing with a proper photo gallery, and register for an open inspection or send us a question without ringing the office. It has to look premium and modern, feel calm rather than pushy, and work well on a phone because that's where most people browse. We'd like it on Webflow so our team can add listings.

The brief names no agency, agent, licence or listings, so the page uses "Your Agency", "Your agent's name", "Licence 0000", "ABN 00 000 000 000", "0000 000 000", "Your office address" and "No reviews yet". No reviews, ratings, testimonials, sales counts or years in business are invented. The eight homes, the six areas and the inspection times are clearly made-up sample data held in the page script; the search, map, saved list, inspection sign-up and questions run entirely in the browser and send nothing, and "Add to my calendar" saves a calendar file to the visitor's own device. The photographs are one generated set in the same soft dawn light (eight homes, a living room, kitchen, bedroom, bathroom, dining room and balcony). No people appear.

## Emotion of the scope

Client wants customers to feel: hopeful, curious, confident, excited, reassured.

Feeling tags: hopeful, curious, confident, excited, reassured.

Someone is scrolling listings at night, tired of photos that all look the same. The first screen shows the feeling they are chasing: the first morning in a home that fits, sunlight across a pale floor and the garden through the glass, seen through an arched window. That is the wow: as they scroll, the arch opens out to the full screen as if they are stepping inside, and a second line says "Start with where you want to wake up". Then the search: plain filters with results that rearrange as they choose, a drawn map that shows where each home sits, and a heart to keep the ones they love. Opening a home brings a gallery that turns in 3D like walking from room to room, the facts in plain words, and a few taps to put their name down for Saturday's inspection.

**Picture your first morning in a home that fits**

### Feeling journey

#### First view — hopeful
Inner voice: That is the morning I want.
Levers: A sunlit living room seen through a tall arched window, a wide heavy headline, a quick search (area, type, top price) right under it, and a quiet line of facts: Licence 0000, Your office address, No reviews yet. On desktop the arch opens to full bleed on scroll; with reduced motion it stays a still arch.

#### The search — curious
Inner voice: Let me see what is actually out there in my price.
Levers: Arched photo cards with price first, address and specs with icons, a "New" tag for fresh listings and the next inspection time. Results rearrange as filters change, with the count spoken in words, removable filter chips and a list or map toggle.

#### The filters — confident
Inner voice: I can narrow this down without getting lost.
Levers: A filter rail with an area search that lists how many homes each area has, from and up to prices, bedroom and bathroom pills, type toggles, a Saved only switch and Clear all. Errors in words: an unknown area, and a lowest price above the highest. No-match states suggest exactly which filter to widen.

#### The listing — excited
Inner voice: I can walk through it from here.
Levers: A 3D coverflow gallery that turns like moving from room to room (arrow keys, buttons, thumbnails and swipe), price, address and specs, a plain description and features, a heart and a Copy link button.

#### Inspection booked — reassured
Inner voice: My name is down for Saturday and it is in my calendar.
Levers: Real upcoming inspection times computed from today, name, email and optional mobile with errors in words, "You are on the list", Add to my calendar and Change time. A second tab sends a question with topic ticks. Land with no open times says so and offers the question tab.

### Never feel

- pushed by a hard sell or a pop-up asking for details before they can look
- lost in filters with no idea why nothing shows
- sold to with invented reviews, ratings or sales claims

## Look

Mona Sans (self hosted, one variable file with width 100 to 125 and weight 400 to 800): wide extra bold for headings at 118 percent width, normal width for text, 18px body on desktop and 17px on phone. The accent is the colour library's midnight-bloom set: midnight #160E2B, bloom pink #E05297 for buttons and selected states (always with midnight text on top), violet #7B2CBF for icons and details, and a deep raspberry #A61E64 for links and focus in the light theme. Light theme is lilac white #FAF8FF with white surfaces; dark theme is night #0A0A1F with #15132E surfaces, pink #FF8CC3 links and lavender details. A visible toggle in the header switches themes and is remembered. The layout family is the archway gallery: an arched window hero that opens to full bleed, arched photo cards, a faint repeating arch pattern behind the search, a drawn map with water, parks and contours, and a 3D gallery. Texture is a fine film grain over the whole page plus the arch pattern and the map contours. Motion is the scroll-driven arch opening, scroll reveals, cards that settle in when results change, pins that drop onto the map, a heart that pops and the turning gallery. With reduced motion turned on, nothing moves on its own: the hero is a still arch, cards and pins appear at once and the gallery slides flat. Breakpoints at 1100, 980, 900, 860 and 700 pixels.

## Source

Generated by `scripts/modules/wireframe/figma_wireframe.py` from Production's emotive prompt (`EMOTIVE-PROMPT.md`) and `figma/spec.json`. Figma board on the standing Crom wireframes file (page 33:2, board 33:3, frames 33:5 search light 1440, 33:62 listing dark 1440, 33:90 search light 390). The page is built from the same spec.

## Coverage checklist

| Requirement (buyer brief) | Where |
|---|---|
| Search by suburb | Area search in the hero and the filter rail, with home counts per area, keyboard support and an unknown-area error |
| Price range | From and up to prices, with an error when the lowest is above the highest |
| Bedrooms and bathrooms | Any, 1+ to 5+ bedroom pills and Any, 1+ to 3+ bathroom pills |
| Property type | House, Townhouse, Apartment and Land toggles, combinable |
| Sort by newest or price | Newest first, lowest price, highest price, largest land |
| See where homes are on a map | List or map toggle; a drawn map with price pins, a preview card and View home; it follows the filters and has its own no-match state |
| Save the ones they like | Heart on every card, map preview and listing; Saved count in the header; Saved only switch; remembered on the device |
| Listing with a proper gallery | 3D coverflow gallery with buttons, thumbnails, arrow keys and swipe; description and features; shareable link to each home |
| Register for an open inspection | Upcoming times from today, name, email and optional mobile, errors in words, confirmation, calendar file and Change time; a no-times state for land |
| Send a question without ringing | Ask a question tab with topic ticks, message, name and email, errors in words and a sent state |
| Premium, modern, calm | Archway gallery layout, arch-to-full-bleed hero, midnight-bloom palette, light and dark themes |
| Works on a phone | 390px layout, filters in a panel with a Show homes button, full-width listing sheet, swipe gallery |
| Webflow | Drawn as a Webflow-style site; the build would run on the client's Webflow with listings as a CMS collection and a small search and map script |
| No invented proof | Agency, agent, licence and reviews are all slots; listings and times are clearly sample data |
