# PROMPT.md: Wix Studio rebuild of a sales-mindset consultancy site, pricing page first (Upwork 2129384636605617056)

Bespoke emotive prompt for this lead only, written by Production from Director's card and the verbatim post. The Figma board and this page were built from the same prompt and spec. Nothing was cloned, downloaded or run from the client: his HTML attachment was not opened, and his live site was read on the web only for wording, colours and fonts.

## The build

From the Upwork post, verbatim. The client wants a pricing page rebuilt in Wix Studio from its real specifications, "using native, editable Wix elements", with "Avenir for anything that looks bold and Avenir Light for everything else":

> I'm simply looking to bring that exact design into Wix Studio Two using native, editable Wix elements.
>
> I understand that all of the design specifications—colors, fonts, font sizes and weights, spacing, proportions, etc.—are contained in the HTML file itself.  I want to avoid matching anything by eye. I'd like it built from the actual specifications.

His attached pricing file was not opened, so no prices, plan names or copy from it appear here. The pricing page uses "Your plan name", "$0.00", "Your billing period", "Your plan feature one" and "Your value". The home page uses his live site's own wording ("Sales is old.", the three questions, "From the battlefield, not from books."), and "Your leader's quote, in their own words." and "Name, title, company" stand where a quote would go. No reviews, counts, prices or people's names are invented. His brand overrides the usual reuse locks: ink #222222, white, grey #5F6360, lime #ADC743 and slate blue #2B5672, all read from his live site's theme and pages. The type is Nunito Sans standing in for his licensed Avenir (Light and Heavy).

## Emotion of the scope

Client wants customers to feel: curious, understood, clear, trusted, ready.

Feeling tags: curious, understood, clear, trusted, ready.

The customers are sales leaders who have long sensed something is incomplete about the way their team sells and have never been able to say why. The first screen is quiet and sure of itself: a very large light line, "Sales is old.", then one question that makes them lean in. Nothing sells at them. Three numbered questions walk down the page like a conversation, each answered in a sentence with a "Read more" for the next sentence. The pricing page keeps the same calm: three plan columns with plenty of air, the real parts of the Journey (leaders travel first, mentoring, the Signals Lab) named in his words, a plain table to compare, and a short form that asks only for a name, an email, a company and a message. Every section is a native, editable Studio container on a twelve column grid that stacks cleanly from desktop to phone.

**Sales is old. Is it possible our thinking about it is even older?**

### Feeling journey

#### First view — curious
Inner voice: Is it possible our thinking about this really is older than the results we are getting?
Levers: A very large light "Sales is old." with a lime rule, two plain questions in his own words, and two buttons: See the plans and Explore the Fit.

#### Three questions — understood
Inner voice: Someone has described exactly what I have sensed but could not say.
Levers: Three numbered cards, each with a question, a one sentence answer and a Read more that opens the next sentence, then on the pricing page three plain steps, Leaders go first, Mentoring grows and We step away.

#### Choosing a plan — clear
Inner voice: I can see what each plan is, what it costs and what I get, without being pushed.
Levers: Three plan columns with a plan name, a price, a billing period and four features, one column picked out with a lime border, and a Choose this plan button on each that carries the plan into the form.

#### From the battlefield — trusted
Inner voice: This comes from real work with real teams, not from a book.
Levers: A slate band with his line "From the battlefield, not from books.", one sentence of his own wording and a quote slot for a leader's words, and a table of what each plan includes that names the content, Mentoring and the Signals Lab.

#### Getting in touch — ready
Inner voice: One short message and I have started.
Levers: A form of four fields (Name, Email, Company, Message) with errors written in words, the chosen plan shown above Submit and a clear reply on the page after it is sent.

### Never feel

- like this is a generic pricing template
- pushed, hurried or sold to
- unsure what a plan includes

## Look

Nunito Sans (self hosted, one variable file) at weight 300 for text and 800 for anything bold, standing in for his Avenir Light and Avenir Heavy, which are licensed. Body is 18px on desktop and 17px on phone. Colours are his: ink #222222 for text, white page, light grey #F0F0F0 bands, muted text #5F6360, lime #ADC743 for rules, numbers, ticks and buttons (always with ink text on top), a soft lime tint #F1F6DC behind the picked plan, and slate blue #2B5672 for one band with white text. The layout is a centred statement stack on a twelve column grid: sections are plain containers that stack from three columns on desktop to one on phone at 1000 pixels, the menu folds at 860 and the table becomes labelled rows at 700.

## Source

Generated by `scripts/modules/wireframe/figma_wireframe.py` from Production's emotive prompt (`-sources/EMOTIVE-PROMPT.md`) and `spec.json`. Figma board on the standing Crom wireframes file (page 29:2, board 29:3). The page is built from the same spec.

## Coverage checklist

| Requirement (client post) | Where |
|---|---|
| One pricing page rebuilt first in Wix Studio, using native, editable elements | Pricing view: plain containers on a twelve column grid, one text element per line, buttons, a table and a form, each one a native Studio element |
| Reproduce the design exactly, built from the actual specifications, not by eye | Colours, fonts and weights taken from the live site's own theme; his attached file was not opened, so its own values are applied in the build once he shares it |
| Avenir for anything bold and Avenir Light for everything else | Weight 800 for bold and 300 for text, Nunito Sans standing in until his licensed Avenir is set up in Studio |
| Home page, so the full project is clear | Home view: "Sales is old.", three questions, "From the battlefield, not from books." and a closing action |
| Possible full project after the first page | Navigation links to his four live pages and a Contact action; the rest of the site follows the same containers |
| Responsive design | Desktop 1440 and phone 390 proofs, breakpoints at 1000, 860 and 700 pixels |
| Moving a Classic site into Studio | Not drawn: done in the build once access is given |
| No invented proof | No prices, plan names, reviews, counts or people's names: every value is one he supplies |
