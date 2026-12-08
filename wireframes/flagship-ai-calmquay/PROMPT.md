---
slug: flagship-ai-calmquay
kind: flagship
industry: apps-saas-ai
platform_look: nextjs
interaction: self-sorting-question-pile
palette: aurora-night
font: Space Grotesk
layout_family: triptych
status: built, published as a live preview for review (not in the catalogue or bids until Nate says yes)
---
# PROMPT.md: Calmquay, a help desk page where the question pile sorts itself (flagship-ai-calmquay)

Bespoke emotive prompt for the apps, SaaS and AI catalogue flagship. Calmquay is a made-up business name; the collision check is in NOTES.md.

## The build

The buyer brief, in the words small shops use when they post chatbot jobs:

> We run a small online shop and our inbox is the same few questions over and over: where is my order, can I change my address, what is your returns policy. We want an AI support chatbot that answers customers from our own help pages and policies, at any hour, and hands anything it is not sure about to one of us with the whole conversation. We need a clean, modern product page that explains how it answers, what it will not do and how setup works, answers common questions, and lets a shop owner book a walkthrough. It must work well on phones.

The page shows no customers, logos, statistics, prices, plan names, integrations or reviews. Product behaviour is limited to what the brief asks for: answer from the shop's own pages, show where the answer came from, hand over anything uncertain with the whole thread. The question cards use generic shop questions with no brand, order number or person. The walkthrough form runs in the browser and sends nothing.

## Coverage checklist

| Requirement (buyer brief) | Where |
|---|---|
| Answers customers from our own help pages and policies | The sort: seven questions land in Answered, each with a one-line reply and a "From:" chip naming the page it came from; How it answers, step 1 and 2 |
| At any hour | Question cards carry late-night and early-morning times (web chat 2:14 am, email 11:52 pm) |
| Hands anything it is not sure about to one of us with the whole conversation | Passed to you lane (violet) with "Passed to you with the whole thread"; How it answers, step 3; FAQ "What happens when it isn't sure?" |
| Same few questions over and over | Hero pile of repeat questions settling and three sorting on load; the pinned sort with nine questions |
| Explains how it answers | How it answers: three steps |
| What it will not do | What it won't do: four limits (won't guess, won't promise refunds or exceptions, won't pretend to be a person, won't see anything not connected) |
| How setup works | Set up in three steps: connect your help pages, read the first answers, switch it on |
| Answers common questions | FAQ: four native details elements (what it reads, when it isn't sure, who owns the conversations, how to switch it off) |
| Lets a shop owner book a walkthrough | Header and hero buttons, walkthrough form (name, work email, shop address) with errors in words |
| Clean, modern product page | Next.js style dark product site, aurora-night palette, one mint accent, Space Grotesk |
| Work well on phones | 390 layout: menu, single-column sort with six cards sliding from the pile block into the answered block, no pinning, no sideways scroll |

## Emotion of the scope

Client wants customers to feel: relieved, curious, confident, reassured, calm.

Feeling tags: relieved, curious, confident, reassured, calm.

It is late and a shop owner opens the support inbox expecting the same pile as yesterday. The first screen exhales: deep midnight blue, a big plain line, "Your inbox, sorted before you open it.", and beside it a loose pile of real customer questions tilted at different depths like paper slips in dark water. They settle, and three of them lift out, glide down through a thin blue slot and lay themselves flat as answered rows, each with a reply. Scroll on and the whole pile sorts: seven questions arc across into Answered with the page each answer came from, and the two that need a person drift to a separate lane with a soft violet edge. Nothing flashes, nothing blinks, no robot imagery. Mint appears only where you act.

**Your inbox, sorted before you open it.**

### Feeling journey

#### First view — relieved
Inner voice: Oh. The pile is already getting smaller.
Levers: dark night-shift calm, a 72px headline, the tilted 3D pile beside it settling in, three cards sorting into Answered on load, one mint button "Book a walkthrough".

#### The sort — curious
Inner voice: Wait, which ones did it keep for me, and why?
Levers: the pinned triptych (Inbox, slot, Answered, Passed to you), cards arcing through the slot with tilt and blur easing out, faint ghosts left behind, the "From:" chip on each answer, the Raw inbox / Sorted switch.

#### How it answers — confident
Inner voice: Every reply points at a page I wrote. That's mine to control.
Levers: three plain steps on ruled lines, no claims, no numbers.

#### What it won't do — reassured
Inner voice: Good, it won't promise a refund I never offered.
Levers: a violet band, four short limits in large type.

#### Walkthrough — calm
Inner voice: Fine, let me see it on my own questions.
Levers: three fields, one mint button, errors in words.

### Never feel

- tricked into thinking a person replied
- sold to with invented customers, statistics or logos
- rushed by flashing, blinking or robot imagery

## Look

Space Grotesk at 400, 500 and 700 (self-hosted variable file). Five sizes at 1440: 14, 18, 22, 30, 72 (body 18 desktop, 17 phone; the hero clamps to 40 on phone). Palette aurora-night, dark first: page #0B1033, ink #D6FFE9, muted ink at 72%, mint #4FF0B4 only for buttons, the focus ring and the thin answered tick, violet #3B1E8A for the Passed to you lane and one band, slot glow #2E8BC0. Cards are an opaque night card #171E3E with a 14% line. 8px spacing scale, section padding 96 desktop and 64 phone.

## Motion

Added in code after the Figma layout, self-hosted in motion/ (no CDN, no Spline): kernel plus reveal, scroll-story and flow-cards, 1.8 KB gzipped JS and 0.3 KB CSS. The sorted state is the default markup; the script moves each card back onto its pile pose (3D translateZ, rotateX 8deg, rotation and blur) and plays it forward: on load the pile settles (900 ms, 60 ms stagger) and three hero cards sort over 1800 ms from 600 ms; the sort section pins for 200% of a viewport on desktop (when the window is at least 860 px tall) and scroll progress drives the nine cards (card i starts at i/9 x 0.7, takes 0.3, easeInOutCubic, arc through the slot, reply fades in on arrival, ghost fades to 12%). Phone: six cards, no pinning, scroll-driven. Reduced motion or ?motion=off: the sorted state, no pinning, no settle, no auto-sort; the 3D pile still renders statically.

## Source

Figma board on the standing Crom wireframes file (page 39:2; frames 39:3 desktop 1440 dark, 39:76 phone 390 dark), 2 of 5 calls. The page is built from the same layout.
