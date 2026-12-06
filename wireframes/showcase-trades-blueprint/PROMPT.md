---
slug: showcase-trades-blueprint
kind: showcase
industry: trades-home-services
platform_look: wordpress
interaction: booking-picker
palette: aurora-night
font: Encode Sans
layout_family: blueprint-sheet
status: built, not published (waiting for Nate's yes)
---
# PROMPT.md: trades and home services showcase with a booking picker (showcase-trades-blueprint)

Bespoke emotive prompt for Crom's trades showcase piece (PRO-73), written by Production. It is a reusable shelf piece for trades and home-services bids, not a reply to one post. The Figma board and this page were built from the same prompt and spec. No prospect files were opened.

## The build

The buyer brief, in the plain words trades owners use when they post this job on Upwork and Freelancer:

> I run a small plumbing and electrical business, a few vans, mostly residential. Our WordPress site is old, looks like every other tradie site and is hard to use on a phone. Customers ring at 9pm or fill in a contact form that just says "call me". I want people to be able to book a job online: pick what's wrong, say how urgent it is, choose a day and a time that's actually free, and leave their address and number. Show our services (plumbing, electrical, bathrooms, roofing and gutters), our licence and insurance, and make it look modern and trustworthy. Most of our customers will book from their phone.

The brief names no business, licence, prices or reviews, so the page uses "Your Business Name", "Licence 0000", "ABN 00 000 000 000", "Call-out fee $0.00", "0000 000 000", "Your opening hours" and "No reviews yet". No reviews, ratings, testimonials, job counts or years in business are invented. The booking picker runs on clearly made-up sample data (job types, fully booked days, taken time windows) and runs entirely in the browser: it sends nothing, and "Add to my calendar" saves a calendar file to the visitor's own device. The photographs are one generated set from the same blue-hour palette: a home at dusk, a kitchen, a bathroom, a switchboard and a gutter. No people appear.

## Emotion of the scope

Client wants customers to feel: relieved, curious, confident, in-control, reassured.

Feeling tags: relieved, curious, confident, in-control, reassured.

It is late, something in the house has stopped working, and the homeowner is on their phone. The first screen shows the evening they want back: their home at blue hour after rain, every window warm, a tidy van in the drive, and one plain line about getting everything working again. Then the wow: a blueprint of their house drawn in 3D, whose roof lifts away as they scroll and which turns under the pointer. They tap the room with the problem and the booking opens with that trade already chosen. Each step is short and shown on screen, and nothing is final until they confirm.

**Everything working again, booked in a few taps**

### Feeling journey

#### First view — relieved
Inner voice: That is what I want tonight, a house where everything just works.
Levers: A full-bleed photograph of a home at blue hour after rain with every window lit, a heavy condensed headline, one mint Book a job button, and a quiet line of facts: Licence 0000, the insurer, Call-out fee $0.00, No reviews yet.

#### The house — curious
Inner voice: Oh, I can just tap the kitchen.
Levers: An exploded CSS 3D plan of the house on blueprint grid paper. The roof lifts away as the visitor scrolls, the plan turns under the pointer, rooms rise and light up in mint on hover, and a legend beside it mirrors each room. A drawing title block reads Drawn for: Your home.

#### The trades — confident
Inner voice: They do all of it, and I can see exactly what each trade covers.
Levers: Four photographs that tilt in 3D under the pointer, each with three common jobs and its own Book button. A four-step line explains how booking works.

#### Booking — in-control
Inner voice: I can see every step, I can change anything, and only free times are offered.
Levers: A five-step picker (job, urgency, day and time, details, check and confirm) with a live summary beside it, search with a clear no-match state, striped fully booked days with a jump to the next free day, taken windows struck through, and errors written in words beside the field.

#### Booked — reassured
Inner voice: Done. I know when they are coming and it is in my calendar.
Levers: A mint seal that turns once, "You are booked in", the job and time in a sentence, a booking reference, Add to my calendar, Change this booking and Book another job.

### Never feel

- stuck on hold, or unsure whether the form went anywhere
- tricked into a time that is not really free
- sold to with invented reviews, ratings or claims

## Look

Encode Sans (self hosted, one variable file with width 75 to 100 and weight 400 to 800): condensed extra bold for headings, normal width for text, 18px body on desktop and 17px on phone. The accent is the colour library's aurora-night set: midnight #0B1033, aurora mint #4FF0B4 for buttons and selected states (always with midnight text on top), blue #2E8BC0 for the roof and lines, and a deep blue #1F5F8B for links and focus in the light theme. Light theme is ice #F3F6FC with white surfaces; dark theme is midnight with #141A45 surfaces and mint links. A visible toggle in the header switches themes and is remembered. The layout family is the blueprint sheet: grid paper behind the plan and the steps, dimension lines and a drawing title block on the 3D plan, and quiet lists instead of boxed cards. Texture is a fine film grain over the whole page plus the grid paper. Motion is scroll reveals, a slow hero parallax, the roof lift, pointer tilt on the plan and the photographs, and a sliding step change. With reduced motion turned on, nothing moves on its own, there is no parallax, and the house is shown still with the roof already lifted. Breakpoints at 1100, 900, 860 and 700 pixels.

## Source

Generated by `scripts/modules/wireframe/figma_wireframe.py` from Production's emotive prompt (`EMOTIVE-PROMPT.md`) and `figma/spec.json`. Figma board on the standing Crom wireframes file (page 31:2, board 31:3, frames 31:5 light 1440, 31:184 dark 1440, 31:364 phone 390). The page is built from the same spec.

## Coverage checklist

| Requirement (buyer brief) | Where |
|---|---|
| Book a job online instead of ringing | Five-step booking picker, reachable from the header, hero, the 3D house, each trade and the phone bar |
| Pick what's wrong | Step 1: trade chips, four jobs per trade, search with a no-match state, or tap the room on the 3D house |
| Say how urgent it is | Step 2: emergency today, soon, or flexible; emergency switches to today-only windows with a rate note |
| Choose a day and a time that's actually free | Step 3: fourteen days, Sundays closed, fully booked days striped with a jump to the next free day, taken windows struck through |
| Leave address and number | Step 4: name, mobile, optional email, street, suburb, postcode, notes, with errors in words |
| Check before sending | Step 5: summary with Change links, a tick to confirm, then a booked state with a reference and a calendar file |
| Show services | Four trades with photographs and common jobs |
| Licence and insurance | Facts line under the hero and the footer: Licence 0000, insurer slot, ABN slot |
| Modern, trustworthy, not like every other tradie site | Blueprint sheet layout, exploded 3D house, aurora-night palette, light and dark themes |
| Works on a phone | 390px layout, fixed Book a job and Call bar, step counter and collapsible summary |
| WordPress | Drawn as a WordPress-style single page; the build would run on the client's WordPress with a booking plugin or a small custom block |
| No invented proof | Business name, licence, prices and reviews are all slots; booking data is clearly sample data |
