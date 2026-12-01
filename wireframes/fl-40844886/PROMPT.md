# PROMPT.md — FL 40844886 cinematic eye clinic landing

Bespoke emotive prompt for this job only (publish-gate format). Built from the Freelancer post, Director's card and scope, and the 1 Dec 20:18 AWST scope update. The skeleton was used for mechanics only.

## The build

From the Freelancer post (job 40844886):

> "a premium, cinematic site with strong visual art direction"
> "feels more like a movie trailer than a website"
> "drive visitors to book a call or request a quote"
> "full-width hero video that fades seamlessly into the next section, text that glides in sync with the scroll, and subtle parallax moments"
> "graceful fallbacks on mobile"

Build stack (for the build, not the page copy): Next.js + React + TypeScript, Tailwind CSS, GSAP + ScrollTrigger and Lenis for the scroll timeline, Framer Motion for element motion, compressed MP4/WebM with lazy-loading, still-frame poster fallback on phone, hosted on Vercel. In this wireframe a light vanilla script sketches the same timeline; the hero still is the poster frame the client's clip replaces.

## Coverage checklist

| Requirement | Location |
|-------------|----------|
| Full-width cinematic hero (video backdrop) fading into the next section | `#home` poster frame with focus-pull intro and bottom fade into `.clear` |
| Text that glides with the scroll, subtle parallax | `.glide` blocks and the `.clear` parallax film strip |
| Every section flows to one action | "Book a consultation" in hero, sticky button, `#book` form |
| Book a consultation kept in reach (sticky) | `#sticky` fixed button after the hero, hidden at the form |
| Treatments | `#treatments` six-item list (suggested; the clinic confirms its own) |
| Doctor / clinic trust | `#doctor` Dr. [Name] portrait slot, sample text, qualifications slot |
| Booking section | `#book` name, contact, reason, Book a consultation |
| Mobile fallback with still frames | phone gets 720px stills, no video, motion off with reduced-motion |

## Feeling from the scope

Awe and calm confidence: "this is the most premium care I could get for my eyes", and I want to book.

## Emotion of the scope

Client wants customers to feel: awed, calm, understood, hopeful, trusting, reassured, ready to book.

**Wake up and see clearly again.**

Register: film-trailer opening frame, hushed and luminous (midnight blue, ice light, one glowing action).

### Feeling journey

#### First view — awed
Inner voice: "That light in her eye... that's what I want my mornings to feel like."
Levers: full-frame close-up of a calm eye catching a streak of morning light, focus-pull intro from soft to sharp, thin huge sans headline, glowing Book a consultation button

#### Clear view — calm
Inner voice: "Imagine seeing every ridge on that mountain, with my daughter beside me."
Levers: parallax film strip of a mother and daughter at an alpine lake, text gliding in with the scroll

#### Treatments — understood
Inner voice: "They have care for exactly my kind of problem, in words I understand."
Levers: treatment list in plain words, one line of benefit each (a suggested list for the clinic to confirm)

#### Little moments — hopeful
Inner voice: "I could read her card without hunting for my glasses."
Levers: grandfather laughing over his granddaughter's card at a night-lit window; four small moments listed; Book a consultation

#### Doctor — trusting
Inner voice: "One doctor who will actually explain it to me."
Levers: Dr. [Name] portrait slot, plain-words promise, qualifications in the doctor's own words, nothing invented

#### Your visit — reassured
Inner voice: "I know what happens at the appointment, and there's no pressure."
Levers: three calm steps on a thin glowing timeline, "about an hour, at your pace"

#### Booking — ready
Inner voice: "This is the best care I could get. Let's book it."
Levers: glowing ultramarine panel, three short fields, one Book a consultation button, sticky button throughout

### Never feel

- shown a cold clinic, equipment or a procedure pose
- rushed or sold to
- told invented credentials, reviews or stats
- handed warm earthy spa tones or a serif "luxury" cliché

## Standout moment

Desktop and phone: the page opens like a film's first frame. The eye image pulls from soft to sharp focus as the three headline lines rise in, the light streak runs across the frame into the iris, and the glowing Book a consultation button sits under the beam. On scroll the frame drifts, fades into the lake film strip and the text glides in sync.

## Locks

Plus Jakarta Sans (200 display / 600 accent) + Manrope, no serif. Midnight #060A1C, deep #0B1433, ultramarine #2C4BFF, glow cyan #7FE9FF, ice #EEF4FF, mist #B4C3EA; no earth colours. Body 18px desktop, 17px phone. Placeholders exactly "Your Eye Clinic" and "Dr. [Name]"; no credentials, reviews or stats invented.
