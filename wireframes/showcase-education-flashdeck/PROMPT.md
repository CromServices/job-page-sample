---
slug: showcase-education-flashdeck
kind: showcase
industry: education-academy
platform_look: wix
interaction: course-browser-enrol
palette: deep-ocean
font: Atkinson Hyperlegible Next
layout_family: flashcard-deck
status: built, not published (waiting for Nate's yes)
---
# PROMPT.md: academy showcase with course browser, level cards and enrolment (showcase-education-flashdeck)

Bespoke emotive prompt for Crom's education and academy showcase piece (gap #3), written by Production. It is a reusable shelf piece for tutoring, short-course, language-school and academy bids, not a reply to one post. The Figma board and this page were built from the same prompt and spec. No prospect files were opened.

## The build

The buyer brief, in the plain words academy and short-course owners use when they post this job on Upwork and Freelancer:

> We run a small academy with short courses in coding, design, languages, creative arts and business, online and in person. Our site is a list of course names and a contact form, and people email us asking which course is right for them. We want a course catalogue students can filter by level, subject, format and schedule, with search, and a clear message when nothing matches. Each course needs its own page with what you will learn, a week-by-week syllabus, the upcoming intakes and the fee, which we set ourselves and sometimes is free for taster sessions. Students should be able to enrol online: pick an intake, enter their details, check and confirm, and get the first class in their calendar. A short quiz that tells beginners where to start would be great. It must work well on phones and we'd like it on Wix.

The brief names no academy, address or owner, so the page uses "Your Academy", "Your street address", "Your email address", "0000 000 000", "ABN 00 000 000 000" and "No reviews yet". No reviews, ratings, pass rates, student counts, testimonials or years running are invented. The ten courses, their outcomes, syllabus weeks, intakes and full intakes are clearly made-up sample data held in the page script, for the academy to set. Every fee shows "Fee set by the academy" except the free taster at $0.00. Enrolment runs entirely in the browser and sends nothing; "Add the first class to my calendar" saves a calendar file to the visitor's own device. The study-object photographs are one generated set on the same pale blue paper in the same morning light. No people appear, so there are no partial figures.

## Emotion of the scope

Client wants customers to feel: hopeful, curious, in-control, confident, reassured.

Feeling tags: hopeful, curious, in-control, confident, reassured.

It is a Sunday night and someone has been meaning to learn something for years: to code, to speak Spanish, to finally pick up that ukulele. They are half hopeful, half sure they will be out of their depth. The first screen lifts them: bright study things floating on pale blue paper in morning sun, and a big plain-spoken line with "finally start" swiped in highlighter. The wow is a deck of flashcards in 3D: four quick cards ask what they want to learn, whether they have done it before, how they like to learn and when they are free; each answered card flips to "Noted" and flies off the deck, and the last turn shows their level and the courses that fit, with one button that sets the course list for them. The catalogue is calm and honest, like a well-kept index with binder tabs. Opening a course shows the weeks one by one, the intakes and a short enrolment that ends with the first class in their calendar.

**This is the term you finally start**

### Feeling journey

#### First view — hopeful
Inner voice: Maybe this is the one I actually stick with.
Levers: Floating study objects (laptop, ukulele, globe, camera, books) on pale blue paper in morning sun, a heavy, highly legible headline with "finally start" swept in highlighter yellow, Browse courses and Find my level side by side, and a quiet line of facts: Beginner to advanced, Online, in person or blended, No reviews yet.

#### The level cards — curious
Inner voice: Four questions? Fine, let's see where I land.
Levers: A 3D deck of ruled index cards on graph paper, four quick questions with big answer buttons, each answered card flipping to a highlighter "Noted" face and flying off, a progress bar, a Back link, then a result card: start at this level, up to three courses with their next intake, plain notes when nothing fits exactly (closest level, any format or any time), Show these courses in the list and Start again. With reduced motion the cards change instantly.

#### The catalogue — in-control
Inner voice: I can see exactly what is on, when, and at what level.
Levers: Binder tabs for subjects with counts, level, format and schedule chips that combine, a labelled search that matches every word, the count in words, removable active filters with Clear all, an empty state that names what was searched with Clear the search, Clear the filters and Find my level instead, sort by start date, A to Z or shortest, and calm rows with outcome, next intake and the fee slot. On a phone the filters are a bottom sheet with a live Show N courses button.

#### The course — confident
Inner voice: I know what I will learn each week, and I can do this.
Levers: A course sheet with subject, level, format, schedule and length, the fee slot ("Fee set by the academy" or $0.00 free taster), You will be able to, Who it suits, a week-by-week syllabus accordion with Open all, three intakes with a full one struck through, and an error in words if they try to enrol without choosing an intake.

#### Enrolled — reassured
Inner voice: Done. I'm in, and it's in my calendar.
Levers: A three-step bar (Intake, Your details, Check and confirm), details with errors in words and entries kept, an optional mobile, experience and learning-needs field, a check screen with Change buttons that says nothing is sent until you confirm, then You are enrolled with a reference, the first class date and time, how the fee is emailed, and a calendar file.

### Never feel

- out of their depth or put into the wrong level
- surprised by a fee or a full class after filling in a form
- sold to with invented reviews, pass rates or student numbers

## Look

Atkinson Hyperlegible Next (self hosted, one variable file with weight 200 to 800, latin subset), a typeface designed for legibility, which earns its place on a learning site: heavy 800 headings and an 18px body on desktop, 17px on phone. The accent is the colour library's deep-ocean set: cobalt #1446A0 fills with white text and navy ink #0A1A4A in the light theme, sky #7FD4F5 fills with navy text and a deep navy #06112C night in the dark theme, a pale #E0F7FF wash, plus highlighter yellow #F4FF61 (always with navy text) for the headline sweep, the Noted card face and the result level. No violet, orange, pink or teal, and no earth tones. A visible toggle in the header switches themes and is remembered. The layout family is the flashcard deck: a split hero with floating objects, a graph-paper band holding the 3D card deck, then an index-style catalogue with a sticky binder-tab rail beside plain course rows, and a course sheet that rises as a dialog. It is drawn as a clean Wix-style academy site. Texture is the graph-paper grid behind the deck, the ruled lines on each card and a striped full intake. Motion is the highlighter sweep, a slow float on the hero objects, the card flip and fly, the result pop, rows settling in when the list changes, the accordion, the rising course sheet and the enrolled seal. With reduced motion turned on, nothing moves on its own and every change is instant. Breakpoints at 1100, 980, 860 and 700 pixels.

## Source

Generated by `scripts/modules/wireframe/figma_wireframe.py` from Production's emotive prompt (`EMOTIVE-PROMPT.md`) and `figma/spec.json`. Figma board on the standing Crom wireframes file (page 35:2, board 35:3, frames 35:5 courses light 1440, 35:104 quiz and course dark 1440, 35:217 courses light 390). The page is built from the same spec.

## Coverage checklist

| Requirement (buyer brief) | Where |
|---|---|
| Filter by level, subject, format and schedule | Binder tabs for five subjects with counts; level, format and schedule chips that combine; count in words; removable active filters and Clear all |
| Search | Labelled search across title, subject, outcome and keywords, matching every word, with a clear button |
| Clear message when nothing matches | Empty state naming the search or filters, with Clear the search, Clear the filters and Find my level instead |
| Course page with what you will learn | Course sheet with You will be able to, Who it suits, level, format, schedule and length; deep link per course |
| Week-by-week syllabus | Syllabus accordion, week 1 open, each week opens on its own, Open all and Close all |
| Upcoming intakes | Three intakes per course from today's date, a full one shown struck through and disabled |
| Fee the academy sets, free tasters | Fee slot on every row and sheet: "Fee set by the academy", or $0.00 for the free taster |
| Enrol online: intake, details, check and confirm | Three-step bar; intake error; name, email, optional mobile with errors in words; check screen with Change; You are enrolled with a reference |
| First class in their calendar | Calendar file of the first class saved to the visitor's own device |
| Quiz that tells beginners where to start | Four-card 3D level finder with Back, a result level, matching courses, notes when relaxed, and one button that sets the catalogue |
| Works well on phones | 390px layout, filters as a bottom sheet with Show N courses, course sheet full height, phone first view under 300 KB |
| Wix | Drawn as a Wix-style site; the build would run on the client's Wix with courses in a CMS collection and enrolment through Wix Forms or Bookings |
| No invented proof | Academy name, address, phone, ABN and reviews are slots; courses, intakes and fees are clearly sample data |
