---
slug: showcase-finance-shoebox
kind: showcase
industry: finance-accountants
platform_look: framer
interaction: shoebox-sorter-book-call
palette: peacock
font: Funnel Display + Funnel Sans
layout_family: ledger-columns
status: built, published as a live preview for Nate's review (not in the catalogue or bids until he says yes)
---
# PROMPT.md: accountant showcase with a shoebox sorter, services and a free first call (showcase-finance-shoebox)

Bespoke emotive prompt for Crom's finance and accountants showcase piece (gap #4), written by Production. It is a reusable shelf piece for accountant, tax agent, bookkeeper and small-practice bids, not a reply to one post. The Figma board and this page were built from the same prompt and spec. No prospect files were opened.

## The build

The buyer brief, in the plain words small accounting and tax practices use when they post this job on Upwork and Freelancer:

> We are a small accounting practice doing tax returns, BAS, bookkeeping and business advice for individuals, sole traders, small companies and property investors. Our website is old and just lists our services, so clients ring us asking what documents to bring, and new people never book. We want a modern, trustworthy site that explains our services in plain English for each type of client, shows that our fees are quoted up front, and lets people book a free first call online by phone, video or in the office, picking a day and time. A simple tool that tells clients exactly which documents to bring, based on whether they are an employee, sole trader, company owner or have a rental or shares, would save us hours. It must look professional, work well on phones and be easy for us to update.

The brief names no firm, address, owner or tax agent number, so the page uses "Your Firm", "Your street address", "Your email address", "0000 000 000", "ABN 00 000 000 000", "Tax agent number 00 000 000" and "No reviews yet". No reviews, ratings, client counts, refund amounts, testimonials or years in practice are invented. Every service shows "Fee set by the firm"; the only price on the page is the first 15-minute call at $0.00. The document lists, services and booking times are clearly sample data held in the page script, for the firm to set. Booking and the checklist run entirely in the browser and send nothing; the checklist and the calendar file are saved to the visitor's own device. The two photographs are one generated set (a calm white office at blue hour with emerald chairs and an emerald folder), with no people, so there are no partial figures.

## Emotion of the scope

Client wants customers to feel: relieved, curious, clear, confident, reassured.

Feeling tags: relieved, curious, clear, confident, reassured.

It is the end of the financial year and someone has a shoebox of receipts, statements and letters they have been avoiding. They expect a stern, grey accounting site that makes them feel behind. Instead the first screen exhales: a calm white desk at blue hour, city lights, one emerald folder squared away, and a big plain line, "Tax time, without the shoebox". The wow is the shoebox itself, in 3D: they tap who they are this year (employee, sole trader, company owner, rental property, shares or crypto) and torn thermal-paper slips pile into an open emerald box. One press of "Sort my shoebox" sends every slip flying in an arc into four colour-coded folders whose flaps open to catch them and count up, then a ledger-ruled checklist appears with where to find each document, a Ready bar, a download and "Book a call with this list". Services read like a clean ledger, one row per job, and the booking is three short steps that end with a rubber stamp: BOOKED.

**Tax time, without the shoebox**

### Feeling journey

#### First view — relieved
Inner voice: Oh, this looks calm. Maybe this won't be painful.
Levers: A calm white desk at blue hour with an emerald folder and chair and the city lit behind, white space on the left, a heavy grotesk headline with "without the shoebox" in emerald (cerulean at night), a mono section index "01 Tax and accounting" on a ruled line, Sort my shoebox and Book a free call side by side, and a quiet mono line of facts: Individuals, sole traders and companies, First call $0.00, No reviews yet.

#### The shoebox — curious
Inner voice: Wait, it tells me exactly what to bring? Let me try mine.
Levers: A ledger-grid stage holding an open 3D shoebox with a linen-stripe finish and a TAX STUFF label, situation chips that fill the box with torn-edge slips naming each document and where to get it, a count in words, an error in words if the box is empty, the sort itself (slips arc into Income, Claims, Property, and Business and investments folders whose flaps open and count up), "Sorted: 8 documents into 3 folders", then a checklist grouped by folder with tick boxes, Ready: x of n, a double-ruled total, Save my checklist and Book a call with this list. Changing who you are after sorting says "Box changed. Sort it again." With reduced motion the sort is instant.

#### Services — clear
Inner voice: I can see what they do for someone like me, and nothing is hidden.
Levers: Tabs for Individuals, Sole traders, Companies and Property investors, ledger rows with a service name, one-line summary and "Fee set by the firm" in mono, each row opening to What is included and What to bring with Book a call about this, a double-ruled total line "First call, 15 minutes $0.00", and "No lock-in. You see the fee before you say yes."

#### Booking — confident
Inner voice: Fifteen minutes, free, at a time that suits me. Easy.
Levers: The calm consult-room photo beside a three-step card (Call, Your details, Check and book), topic, phone, video or in the office, the next ten weekdays with a full day striped, free times with taken ones striped, errors in words that name exactly what is missing, a mobile that is only required for a phone call, a check screen with Change buttons that says nothing is sent until you book, then the BOOKED stamp with a reference, what happens next and a calendar file. Change time keeps the reference; Cancel call shows a CANCELLED stamp and Book another time.

#### Questions — reassured
Inner voice: They have thought about the things I was worried about.
Levers: Four plain questions (what to bring, doing it all online, how fees are set, being behind on earlier years) that open one at a time, the first linking back to the shoebox, then an emerald footer with every contact slot and the ABN and tax agent slots.

### Never feel

- behind, judged or lectured about their records
- surprised by a fee after the first call
- sold to with invented reviews, refund promises or client numbers

## Look

Funnel Display for headings and Funnel Sans for body text (self hosted variable files, latin subset), with DM Mono 500 for receipts, indexes, fees and figures: a modern, slightly characterful grotesk that reads as precise without the cold bank feel. Headings run 800 weight, body 17px. The accent is the colour library's peacock set: emerald #0B3D2E fills with white text and deep green ink #0B2A20 on white in the light theme, jade #0F7B6C, cerulean #1C9BB8 and royal #3E5FD9 for the folders and ledger marks, and an indigo #2A1E7A rubber stamp; the dark theme is an emerald night #04150F with pale mint ink, cerulean accents and pale fills with dark text. No earth tones, beige, brown or serif. A visible toggle in the header switches themes and is remembered. The layout family is ledger columns: numbered mono section indexes on ruled lines, ledger-line paper bands, a wide stage for the 3D shoebox and folders, ledger-row services with double-ruled totals, and a split booking card. It is drawn as a clean Framer-style practice site. Texture is the ledger lines and grid, torn thermal-paper slips with a mono print, the linen stripe on the box and the striped full days and taken times. Motion is the hero lines rising, a slow drift on the hero photo, the box sway, slips dropping in, the sort arcs, the folder flap and count bump, the stamp pop, section reveals and the accordions. With reduced motion turned on, nothing moves on its own and every change is instant. Breakpoints at 1100, 980, 860 and 700 pixels.

## Source

Generated by `scripts/modules/wireframe/figma_wireframe.py` from Production's emotive prompt (`EMOTIVE-PROMPT.md`) and `figma/spec.json`. Figma board on the standing Crom wireframes file (page 36:2, board 36:3, frames 36:5 sort and services light 1440, 36:105 sorted and book dark 1440, 36:204 sort light 390). The page is built from the same spec.

## Coverage checklist

| Requirement (buyer brief) | Where |
|---|---|
| Services in plain English for each type of client | Four client tabs (Individuals, Sole traders, Companies, Property investors), ledger rows with a one-line summary, each opening to What is included and What to bring |
| Fees quoted up front | "Fee set by the firm" on every row, "No lock-in. You see the fee before you say yes.", FAQ on how fees are set; first call $0.00 |
| Book a free first call online | Three-step booking: topic, phone, video or in the office, day, time; details with errors in words; check screen; BOOKED with a reference and a calendar file |
| Day and time picking | Next ten weekdays from today, a full day and taken times striped and disabled |
| Tell clients which documents to bring | 3D shoebox sorter by situation (employee, sole trader, company owner, rental property, shares or crypto), checklist grouped by folder with where to find each document, Ready bar and download |
| Stop clients ringing to ask | Checklist saved to the device and carried into the booking note with Book a call with this list; FAQ on what to bring |
| Modern and trustworthy | Calm blue-hour office photography, emerald peacock palette, ledger layout, no invented proof, ABN and tax agent slots in the footer |
| Works well on phones | 390px layout with a menu, folders 2 by 2, booking times in a tidy grid, phone first view under 300 KB |
| Easy for the firm to update | Drawn as a Framer-style site; services, document lists and times are plain data the firm edits in one place |
| No invented proof | Firm name, address, phone, ABN, tax agent number and reviews are slots; services, documents and times are clearly sample data |
