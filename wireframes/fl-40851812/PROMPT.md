# PROMPT.md: Trust-first service business website revamp (Freelancer 40851812)

Bespoke emotive prompt for this lead only, written by Production from Director's card and the verbatim post. The Figma board and this page were built from the same prompt and spec. Nothing was cloned or run from the client. The client attached no files and named no live site, so no brand or copy was supplied.

## The build

From the Freelancer post (project 40851812), verbatim:

> "My current site needs a full-scale refresh so it instantly builds trust and clearly showcases our services. I want you to redesign the layout for a polished, high-end look, replace outdated photos, and expand each page with strong visuals, team bios, and our company story."

> Key upgrades I'm after: Service pages and customer reviews rewritten and laid out for credibility. Fresh, optimized images across the site plus a dedicated "Meet the Team" and company-history section. Modern contact options: an easy web form, live chat, and smart follow-ups that (a) book a call or generate a quote request, (b) confirm receipt with the visitor, and (c) automatically forward every submission to our legal assistant for tracking.

> Please weave an SEO builder into the CMS so I can adjust keywords and meta data myself later, and set up any necessary client automations in tools like Mailchimp, HubSpot, or similar, whichever integrates cleanly with our stack.

> Deliverables will be: 1. Fully redesigned, mobile-responsive site deployed to our hosting. 2. Automated workflows tested and documented. 3. SEO toolkit enabled with a quick start guide.

The client names no company, people, services or history, so the page uses "Your Company", "Service One, Two and Three", "Team member" with a silhouette, "Name and role", "Your story here" and the number 0000 000 000. No reviews, team members, dates or counts are invented: stars start empty with "No reviews yet".

## Emotion of the scope

Client wants customers to feel: reassured, respected, confident, cared.

Feeling tags: reassured, respected, confident, cared.

A visitor lands on a service business site wondering whether these are people she can trust. The first screen answers with a calm handshake and one plain promise, not a sales pitch. She can see the services, read what customers say, meet the people and read the company's story, in that order, as one steady path down the page. When she gets in touch, by form or by chat, she is told in plain words what happens next: she gets a confirmation straight away, a call is booked or a quote is prepared, and the legal assistant is kept in the loop so nothing is lost.

**Help you can trust, from the very first call**

### Feeling journey

#### First view — reassured
Inner voice: These people are calm and straightforward, and I am in good hands.
Levers: A deep navy band with one plain headline, a photograph of a handshake across a desk with no faces, and two clear buttons, Book a call and Ask for a quote.

#### Seeing the work — confident
Inner voice: Each service is named and explained, so I know what I would get.
Levers: A spine down the page that walks through Services, Reviews, Your team and Our story, three matched service photos, a page per service with What is included and two ways to get in touch.

#### Meeting the people — respected
Inner voice: Real people will read my message, and what other customers say is honest.
Levers: Meet the Team slots with a silhouette, a name and role line and a short bio line, a company story timeline, an empty review summary that says No reviews yet, and a review form whose entries wait for approval.

#### Getting in touch — cared
Inner voice: I know exactly what happens after I press send.
Levers: A form that switches between Book a call and Request a quote, a live chat that asks name and email, a confirmation that lists three plain steps including the legal assistant, a What happens next list in everyday words, and a Search settings page where the team edits titles, descriptions and keywords with a Google preview.

### Never feel

- sold to with invented reviews, awards, counts or team members
- unsure whether the message arrived or who will answer
- confused by technical words about how the follow-up works

## Look

Plus Jakarta Sans (self hosted, one variable file) for headings and body, 18px body on desktop and 17px on phone. One colour: deep navy #0F2742 (with #17355A on hover) for the hero, buttons, spine dots, stars and footer, on white, cool slate #EEF2F6 and #DDE5EE surfaces, with slate text #475569. A dark navy trust surface is the most distant treatment from today's live sets (lime, ink-black, and azure with rose). 8px corners. Spine layout: a vertical line with a dot and label for each section runs down the page, content sits to its right. One matched four-image set made from a single reference (a handshake across a pale desk, with hands, a laptop and notebook, and empty chairs), no faces. No invented numbers. 4px steps declared once in :root.

## Source

Generated by `scripts/modules/wireframe/figma_wireframe.py` from Production's emotive prompt (`-sources/EMOTIVE-PROMPT.md`) and `spec.json`. Figma board on the standing Crom wireframes file (page 25:2, board 25:3). The page is built from the same spec.

## Coverage checklist

| Requirement (client post) | Where |
|---|---|
| A refresh that instantly builds trust and clearly showcases the services | Home hero with one plain promise and a handshake photograph, then Services as the first stop on the spine |
| Polished, high-end layout; replace outdated photos; strong visuals | Navy and slate system, a matched set of four photographs, one h1 per page, desktop 1440 and phone 390 |
| Service pages and customer reviews laid out for credibility | Services list, one page per service with What is included, an empty-state review summary, a rating form whose reviews wait for approval, and the reviews block on Home |
| Fresh, optimised images | Four webp photographs from one reference, lazy-loaded below the first view, phone first view 99 KB |
| A dedicated Meet the Team section | Meet the Team page and a Home preview, each member a silhouette with name, role and a short bio line the client fills |
| A company-history section | Our story page, a three-step timeline of Your story here slots, and a Home preview |
| An easy web form | Get in touch: Book a call or Request a quote, with name, email, phone and time or service, errors in words |
| Live chat | Chat with us on every page: asks for name and email, books a call or a quote, confirms in words |
| Smart follow-ups: (a) book a call or generate a quote request | The form and the chat both branch into a booked call or a quote request |
| (b) confirm receipt with the visitor | Every confirmation names the address a message was sent to |
| (c) forward every submission to the legal assistant | The confirmation and the What happens next list both say a copy is passed to the legal assistant so nothing gets lost |
| An SEO builder in the CMS to adjust keywords and meta data | Search settings: pick a page, edit its title, description, web address ending and keywords, see a Google preview, save |
| Client automations in Mailchimp, HubSpot or similar | Delivered with the build, not drawn here: the follow-ups are set up in whichever tool fits the client's stack and tested |
| Deliverables: redesigned responsive site deployed to hosting; workflows tested and documented; toolkit with a quick start guide | The site is the page; a three-step quick start sits at the top of Search settings; testing and the workflow notes are delivered with the build |
| No invented proof | No reviews, awards, counts, names, dates or history; every name, number and story line is a value the client sets |
