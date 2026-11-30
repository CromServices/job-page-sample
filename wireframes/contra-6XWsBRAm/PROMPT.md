# Design prompt: Telltale homepage hero (Contra 6XWsBRAm)

Written before any building. No section library, no composer layout. This page is designed from this prompt only.

## Who is buying, and what they feel
- **Adult children (35–60) buying for a mom or dad.** They are not buying a book. They are buying the stories they always wanted to hear, while there is still time to hear them. The feeling is tender and a little urgent: love, nostalgia, legacy, "give this before it's too late". At Christmas it is also relief: a gift that finally means something.
- **Partners, friends and family of a new or expecting mom.** The feeling is protective and sweet: the first laugh, the long nights, the moments she'll never want to forget, kept on a shelf instead of outgrown.
- Both buyers arrive in December wondering three things: *What is it, really? Who is it for? Will it arrive in time?* The hero must answer all three in the first view.

## Signature concept
**"Show them the page."** The hero shows the gift itself: a real-looking keepsake page — an old snapshot, a caption in their own words, and one of the guided questions — laid over the Christmas-Eve moment a father and daughter open the book together. The buyer sees the finished gift and feels the ending before they read a word.

## The hero, element by element (desktop 1440)
1. **Offer strip** (cranberry, white text): their current wording, "Black Friday deal: 20% off, applied at checkout".
2. **Nav** on midnight: wordmark "Telltale" left; right: "How the gift works", "Redeem a gift code", "Sign in".
3. **Full-bleed photo** on the right ~60%: father and daughter on the sofa, open photo book, tree lights, snow at the window. A midnight gradient melts the photo into the copy column so it reads as one scene.
4. **Copy column** (left, 560 wide): eyebrow "Gifts for the holidays" → headline "The stories you always wanted to hear." (their own line, promoted from the Life Story card) → sub "Their story, in their own words and photos, printed as a beautiful book for the whole family."
5. **Two choice cards instead of two identical buttons** — each with a small photo, who it's for, the price as their site shows it ("$80, was $99, includes their printed book"), and an arrow. Life Story (for your mom or dad) is first and visually primary; First Year (for a new or expecting mom) is second.
6. **Reassurance line** under the cards: "Giving it on Christmas Eve? It isn't too late. The gift code comes the moment you pay." (their wording, moved up from the bottom of the page).
7. **Signature keepsake page**: a white page card, slightly rotated, overlapping the photo's lower left: the 1970s wedding snapshot, caption "Our wedding day, October 1974.", rule, the question "What do you hope your children remember about you?", page number "42". Real text, not part of the photo.

**Phone 390**: offer strip, nav (wordmark + Sign in), photo 390×300 with the keepsake page overlapping its bottom edge, then eyebrow, headline, sub, the two choice cards stacked, and the reassurance line. Choosing a book is visible without scrolling far.

## Type
- No serif anywhere. Display: a warm geometric sans (Plus Jakarta Sans / Outfit, falling back to DM Sans), 72/76 desktop, 40/44 phone, weight 700, tight tracking.
- Body: DM Sans, 18px desktop / 17px phone, 1.5 line height. Captions 15–16px only on the keepsake page.

## Colour (no browns, tan, sand, beige or cream)
- Midnight `#0E1A3A` (night sky, base), Snow `#FFFFFF`, Frost `#DCE7FA` (secondary text on midnight, AA), Cranberry `#B5173F` (one action colour and the strip), Rose `#F9DCE5` (soft card tint), Ink `#121826` on white.
- Warmth comes from cranberry, rose, skin tones and the tree lights, not from paper colours.
- All text pairs checked for WCAG AA.

## Imagery
- One matched concept set, different people in every frame, no readable text: father and daughter at Christmas (hero), a 1970s wedding snapshot (keepsake page), a new mom with her newborn (First Year card), a grandmother laughing at an old photo (Life Story card and memoir step). Concept imagery only, never presented as Telltale's own photographs.

## Copy (from telltalestories.com, not invented)
- "Gifts for the holidays", "The stories you always wanted to hear.", "Their story, in their own words and photos, printed as a beautiful book for the whole family.", "For your mom or dad", "For a new or expecting mom", "$80, was $99, includes their printed book", "Giving it on Christmas Eve? It isn't too late.", "The gift code comes the moment you pay", "Our wedding day, October 1974.", "What do you hope your children remember about you?", "One question at a time, with help when they're stuck."

## The build
Built bespoke for this page, with new layout code written for it (`scripts/build_telltale.js`). Library code was used only for mechanics: the image upload and export.

### Scope notes
- "Auditing the homepage and identifying key opportunities for improvement" → four audit callouts: what we found, fix first and why, flag for later.
- "Redesigning the homepage hero section" → current vs redesigned hero at desktop 1440 and phone 390.
- "Evaluating one core application flow (guided memoir) and recommending improvements" → one improved question step (phone).
- "Walking the team through your findings and design decisions" → this page is the walkthrough, ordered the way we'd present it.


## Coverage checklist

| Requirement | Screen / section |
|-------------|------------------|
| Auditing the homepage and identifying key opportunities for improvement | What we found on the homepage: three fix-first callouts and two flag-for-later callouts |
| Redesigning the homepage hero section | Redesigned hero, desktop 1440 and phone 390, side by side with today's hero |
| Evaluating one core application flow (guided memoir) and recommending improvements | The guided memoir: one question step, redesigned, with five recommendations |
| Walking the team through your findings and design decisions | How we'd walk your team through it |
| Visual quality, usability, accessibility, and conversion | Body 18px desktop, 17px phone; WCAG AA contrast; one clear choice with the price beside it |

## Emotion of the scope

Client wants customers to feel the tender, slightly urgent love of giving a parent's story before it's too late, and to feel sure, in the first view, that this gift will mean something on Christmas morning.

**Headline feeling: These are the stories you always wanted to hear, and there is still time to hear them.**

**Register: tender and warm, never sentimental.** A Christmas Eve midnight scene with one cranberry action colour and a real page of the book on top. Not cream paper, not a template, not a sale banner.

**Sell / hook**
- Desire: an adult child who wants their mom's or dad's stories kept, in their own words, for the whole family.
- Hook: "The stories you always wanted to hear."
- The one conversion action: choose Life Story or First Year.

### Feeling journey

#### Arrive — longing
- Feeling word: longing
- Inner voice: "That could be me and Dad, by the tree."
- Design levers: full-bleed Christmas Eve photo melting into midnight, the keepsake page with an old wedding snapshot and the question "What do you hope your children remember about you?"

#### Look — recognition
- Feeling word: recognition
- Inner voice: "Oh, it's a real book, with their photos and their words."
- Design levers: today's hero next to the redesign, so the team sees the gift appear in the first view.

#### Trust — trust
- Feeling word: trust
- Inner voice: "I know which one to give, what it costs, and that it will arrive in time."
- Design levers: two choice cards with who it's for and $80, was $99; "It isn't too late" moved up under the choices; plain audit callouts.

#### Tell — tenderness
- Feeling word: tenderness
- Inner voice: "Mom could do this. It's just one question, and a photo."
- Design levers: the question step with big type over a warm photo, three gentle starting prompts, "Short is fine", the photo and caption beside the answer.

#### Act — confidence
- Feeling word: confidence
- Inner voice: "I'll give the Life Story book."
- Design levers: one cranberry choice, a short walkthrough plan for the team.

Never feel: a stock template, earth or paper colours, a serif heading, invented reviews or prices, or a pushy sale.

## Notes for this pack

- Boards were exported at 2x through the file's own export, so proofs are DPR 2.
- Today's hero screenshots are a headless browser render of the public homepage at 1440x900 and 390x844 (DPR 2), viewed only.
