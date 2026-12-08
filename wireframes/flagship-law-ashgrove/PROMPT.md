---
slug: flagship-law-ashgrove
kind: flagship
industry: professional-services-law
platform_look: wix
interaction: self-drawing-case-steps
palette: coral-reef
font: Libre Franklin
layout_family: spine
status: built for review (preview only; out of the catalogue and bids until Nate says yes)
---
# PROMPT.md: Ashgrove Immigration flagship (flagship-law-ashgrove)

Catalogue flagship for law and professional services (rebuild of up-022129390342029267872), built by Production from Advisor's flagship brief of 8 Dec 2026 and Nate's approval that day (keep Ashgrove warm coral). Ashgrove Immigration is a made-up practice. No city or country is named, so the page works for buyers in Australia, the UK or the US.

## The build

The buyer brief, in the plain words firm owners use when they post this job:

> We're a small immigration law practice and our website doesn't explain anything. People are anxious about getting a visa decision wrong and want to know the order of things before they ring us. We want a calm, trustworthy site that shows how a case moves step by step, answers the questions people ask before they call, says who they'll be speaking to, and lets them book a first consultation online. It needs to work well on phones and be something we can run on Wix.

No outcomes, success rates, years, client counts, testimonials, named lawyers, credentials, awards, fees, timeframes, addresses or phone numbers appear. Answers stay general and never name a visa class or a country's rules. The footer carries a visitor-facing line: General information only. Not legal advice.

## Coverage checklist

| Requirement (buyer brief) | Where |
|---|---|
| Calm, trustworthy site | Warm coral-reef palette on a blush page, one accent, morning-light photography, short plain sentences, nothing legal-looking |
| Shows how a case moves step by step | The path: four steps down the drawn spine (First conversation, Your options, The application, The decision), each lit as the line reaches it |
| What each step needs from them | "What we'll ask of you" on every step, opening on tap with a short list |
| Questions people ask before they call | Four native accordions with general answers |
| Who they'll be speaking to | A short block: one person through every step, plain language, no jargon (no names, photos of people or credentials) |
| Book a first consultation online | Header button, hero button and the booking form (name, email, a few lines), with errors in words and a thank-you message; After you book lists what happens next |
| Works well on phones | 390 layout: the line runs 16 px in from the left edge, steps stack to its right, a menu button opens the links, no sideways scroll, tap targets 44 px or more |
| Wix | Drawn as a Wix site: sections, accordions and a form map to Wix blocks; the line is one small self-hosted script and an SVG in a custom element |
| Honest | No invented reviews, ratings, outcomes, counts, fees or timeframes; the business is made up |

## Emotion of the scope

Client wants customers to feel: trusted, reassured, calm, respected.

Feeling tags: trusted, reassured, calm, respected.

A person afraid of getting it wrong wants to know the order of things. The first screen opens in morning light, and a warm coral line draws itself down the page as if someone is marking the way, lighting each step as it reaches it and finishing with a small tick at the decision.

**Know your next step, and the one after.**

### Feeling journey

#### First view — reassured
Inner voice: Someone has laid this out for me.
Levers: A large plain headline, one line of lede, one button that says where it goes, a morning reception room in a framed photo that settles in, and the coral line starting to draw from a small ring at the top.

#### The path — calm
Inner voice: Four steps. That is not as frightening as I thought.
Levers: The line follows the scroll and lights each step as it arrives (opacity and an 8 px rise), the node fills, and a tick draws at the decision. No pinning and no scroll-jacking.

#### What we'll ask of you — trusted
Inner voice: They are telling me what they need before I have to ask.
Levers: Each step opens a short list in 220 ms; the node rings once. Plain words, no jargon.

#### Questions and who you'll speak to — respected
Inner voice: They answer the awkward questions plainly, and one person stays with me.
Levers: Four accordions with general answers, one-contact promise in short lines, a quiet desk photo.

#### Booking — reassured
Inner voice: Booking is just a conversation, not a commitment.
Levers: Three fields, errors in words, a thank-you line, and After you book: we email to find a time, the first conversation is for listening, no papers needed yet.

### Never feel

- rushed or pushed into booking
- talked down to with legal jargon
- sold to with invented outcomes, success rates or reviews

## Look

Libre Franklin (self-hosted variable file), weights 400, 500 and 600, no serif. Five sizes at 1440: 14 / 18 / 22 / 30 / 72 (body 18 on desktop, 17 on phone; phone hero 40). Palette coral-reef, kept warm per Nate (8 Dec 2026 15:20 AWST): page #FFE5D9, band #FFB4A2 at 25%, ink #6B1E4F, muted ink #874468, accent and button fill #B32B53 (coral-reef 4 darkened; white text 6.2:1; the library stop #E63E6D gives white only 3.98:1). One accent: it fills buttons only and draws the thin line, nodes and tick. 8 px spacing scale; section padding 96 desktop, 64 phone. Layout family: spine.

## Motion

Signature moment: the line draws itself (draw-path, with the scroll-story progress helper), self-hosted in motion/crom-motion.js and motion/crom-motion.css. On load, after 400 ms, the line draws from the ring at the top of the hero to the first step over 1400 ms with cubic-bezier(0.2, 0, 0, 1); the hero photo settles in (900 ms, 24 px rise). After that the drawn length follows the reading line (62% of the viewport) through the path; each step lights when the line reaches its node, and a tick draws over 260 ms at the end. A small tip with a soft halo leads the line. Secondary: step detail opens in 220 ms with a single node ring pulse; a 2 px nav underline slides between items in 160 ms and marks the active section; buttons lift 1 px, press to 0.96 and the arrow shifts 2 px. Reduced motion (or ?motion=off): the line is fully drawn, every step is at full opacity, nothing moves. Without script the same finished state shows.

## Source

Figma board on the standing Crom wireframes file (page 40:2, frames 40:3 desktop 1440 and 40:67 phone 390), composed from this prompt; the page is built from the same layout, then motion is added in code.
