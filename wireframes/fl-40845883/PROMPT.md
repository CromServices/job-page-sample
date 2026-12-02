# PROMPT.md — FL 40845883 Enhance Static Website (Virgin Gorda Car Rental, BVI)

Bespoke prompt for this lead only. Built from the Freelancer post, the client's attachment "Site Improvements UPDATED2.docx" (text in Director's pack) and a read-only look at the public text of virgingordacar.com (header, fleet sizes, staff phone lines) on 2 Dec 2026. Nothing of theirs was cloned, installed or run. The gate-ready skeleton was used for file names and mechanics only; layout and visuals are new.

## The build

From the Freelancer post (job 40845883):

> "I need edits and changes to my static website to be more engaging and appealing with WhatsApp graphics and information added"

From the attachment (copy used word for word on screen): five hero banners with new graphics, Partners replaced by "Why Book Direct with Virgin Gorda Car Rental?", WhatsApp in the header, as a small floating button and by each staff number, darker booking boxes, a favicon from the logo, an "I'm not a robot" check on the quote, newsletter and contact forms, and a new FAQ page.

## Coverage checklist

| Requirement | Location |
|-------------|----------|
| More engaging and appealing static website | full-bleed photo carousel `#home`, banner strip, sunlit turquoise art direction across every section |
| Banner 1 Location, Location, Location → Learn More (FAQ) | `#home` slide 1 + strip tile 1, button to `?view=faq` |
| Banner 2 Late-Night & Early-Morning Travel Covered → Reserve Your Vehicle Today (booking) | `#home` opening slide (h1), ferry + waiting 4x4 photo, button to `#book` |
| Banner 3 Explore Virgin Gorda Your Way → View Our Fleet | `#home` slide 3 + strip tile 3, button to `#fleet` |
| Banner 4 You Relax. We'll Come to You! → Check Availability Now | `#home` slide 4 + strip tile 4 (The Baths), button to `#book` |
| Banner 5 (optional) FAQ → Read FAQs | `#home` slide 5 + strip tile 5, button to `?view=faq` |
| WhatsApp graphics and information: header line "WhatsApp or Call: +1 (284) 540-2222" | nav (replaces Contact), phone top bar |
| WhatsApp floating button, small, prefilled message | `.wa-float` bottom right on every view |
| WhatsApp icon by each staff number | `#contact` three staff lines, call + WhatsApp icons |
| Partners → Why Book Direct tick list (10 ticks) | `#why` |
| Darker booking engine boxes | `#book` inputs with 2px deep-sea borders |
| Favicon from logo | `assets/favicon.svg` (tab icon + header mark; swap for their logo crop) |
| Captcha on quote, newsletter and contact forms | `#contact` "I'm not a robot" tick on quote request and newsletter |
| New FAQ page | `screens.html?view=faq` with the client's FAQ wording |
| Fleet section | `#fleet` their five vehicle sizes, no prices |

## Feeling from the scope

The owner's own words set it: "Arriving by Ferry, Water Taxi, Ship, Yacht or Plane? We've Got You Covered" and "Your Car at port on Arrival". The visitor is planning an island trip and wants the arrival to be easy: step off the ferry, the car is already there, someone answers on WhatsApp.

## Emotion of the scope

Client wants customers to feel: welcomed, reassured, free, cared for.

**Late-Night & Early-Morning Travel Covered**

Register: warm late-afternoon sun on turquoise water, crisp white cars, a deep-sea navy for text and a sun-yellow for the one action. Relaxed and holiday-bright, never corporate.

### Feeling journey

#### First view — welcomed
Inner voice: "That's the dock, and that's my car, waiting before the ferry has even tied up."
Levers: full-bleed photo of the ferry coming in with the white 4x4 parked on the quay; the client's banner 2 copy as the headline; one sun-yellow "Reserve Your Vehicle Today"; small green WhatsApp button that pulses twice

#### Booking box — reassured
Inner voice: "Late ferry, early flight, they've thought about it. Pay when I land."
Levers: booking box overlapping the photo with darker boxes; "Arriving by" and ferry departure fields from their FAQ; "Reserve now, pay on arrival" heading; the ten Why Book Direct ticks

#### Banners and fleet — free
Inner voice: "The Baths, Leverick Bay, a 4x4 for all eight of us. The whole island opens up."
Levers: five-tile banner strip (harbour, dock, lookout, The Baths, sunrise) that switches the hero; fleet table with seats and luggage

#### Contact and FAQ — cared
Inner voice: "Real people on the island, and one tap gets me to them."
Levers: staff lines with call and WhatsApp icons; quote form with the familiar "I'm not a robot" tick; FAQ page in the owner's own words with a WhatsApp button beside it

### Never feel

- stuck at the port waiting for a shuttle
- unsure who to call when the ferry runs late
- told invented prices, reviews or ratings
- handed beige, earthy or gloomy visuals

## Standout moment

The opening slide: the ferry pulls into Spanish Town and the rental 4x4 is already parked on the dock, with "Your Car at port on Arrival" under the headline, while the small WhatsApp button in the corner nudges twice so booking feels one tap away.

## Art direction

Layout family: full-bleed travel-photo carousel with an overlapping booking box and a photo filmstrip of the banners (not the split phone hero of JanRinse, the email flows of Lumi or the browser-framed clip of Harbour Thread). Photos are one generated set (same warm sun, turquoise grade, no people, no text, parked cars only, no badges or readable plates) because the client sent none: swap in their own when supplied.

## Locks

Outfit (no serif, not Bricolage). Ink #062F3F, deep #04212D, sea #0A5C7A, turquoise #19C3C9 (icons and accents only), foam #E6F8F9, sun #FFC83D (button fill with ink text), WhatsApp green #25D366 (icon fill only). No earth colours. Body 18px desktop, 17px phone. AA: white on sea 7.4:1, ink on sun 9.1:1, sea on foam 6.8:1, white on the hero shade above 8:1.
