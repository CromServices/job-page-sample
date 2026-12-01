# PROMPT.md — FL 40845002 Cleaning Service SEO & Marketing (JanRinse)

Bespoke emotive prompt for this job only (publish-gate format). Built from the Freelancer post as relayed by the parent (JanRinse, janrinse.com: SEO plus Google and Meta ads to bring in cleaning bookings, starting with an audit and a 30/60/90-day plan) and a read-only check of janrinse.com's public HTML on 1 Dec 2026. JanRinse is a real brand: no claims about it beyond what that check found. The ck-fresh skeleton was used for mechanics only.

## The build

From the Freelancer post (job 40845002):

> "turn that traffic into real-world cleaning bookings"
> "I'm ready to reach a wider regional or even national audience"
> "Google and social media ads: campaign set-up, creatives, optimisation, and weekly reporting focused on conversions"
> "an engaging calendar that supports the ads and funnels users back to the booking form"
> "A concise audit of JanRinse.com highlighting quick wins and longer-term fixes"
> "Quality leads and measurable bookings are the success metric here"

The concept shows the outcome the client wants (more booked cleans they can trace back to the ad): a phone that runs from a Meta ad tap to a confirmed booking with tracking lighting up at each step, a funnel showing where bookings leak today and what we fix first, starter ad creatives for Meta and Google, and the 30/60/90 plan.

## Tracking check (read-only, curl of public HTML and two first-party JS chunks; nothing run)

- Pages: `/`, `/booking-preview`, `/bookings`, `/for-businesses`. No `gtag`, `G-` measurement ID, `googletagmanager.com`, `GTM-`, `AW-`, `fbq` or `connect.facebook.net` found. ("Segment" hits are the Next.js layout segment, not Segment analytics.)
- First-party tracker: `GrowthTracker` + `growth-client` POST `{event, page, source}` to `/api/growth`; events seen: `page_view`, `setup_clicked`; source is the utm_source name or a referrer class (search, social, referral). No booking-complete event in those chunks; no campaign or keyword captured.
- Page copy states only this: no Google tag, Tag Manager or Meta pixel loads; own counter logs visit and source but not ad or keyword; no event marks a finished booking in the code read.

## Coverage checklist

| Requirement | Location |
|-------------|----------|
| Search engine improvement: on-page and technical review, keyword roadmap, authority building | `#plan` 30 (audit), 60 (service and city pages, keyword roadmap), 90 (guides and links) |
| Google and social ads: set-up, creatives, optimisation, weekly reporting on conversions | `#ads` Meta feed, story and Google search creatives; `#plan` weekly conversion reporting; hero phone + tracking rail |
| Social posts and content calendar that funnels back to the booking form | `#plan` 60 content calendar pointing at the booking form |
| Concise audit with quick wins and longer-term fixes | `#funnel` findings from the public-page check; fix first / then cards |
| 30/60/90 growth timeline | `#plan` three steps |
| Tools | `#plan` line: GA4, Search Console, Google Ads, Meta Ads Manager, SEMrush or Ahrefs |
| Regional or national scale | `#plan` city and region pages built as a repeatable set |
| Measurable bookings as the metric | hero headline; booking-confirmed event to Google and Meta |

## Feeling from the scope

The owner wants bookings, not clicks: "bring in cleaning bookings". Fresh, bright and trustworthy: a spotless place booked in two taps, and every booking traced to the ad that won it.

## Emotion of the scope

Client wants customers to feel: clear, understood, fresh, confident.

**More booked cleans, each one traced back to the ad that won it.**

Register: crisp morning light, white and sea-teal with a lime "tracked" signal; clean like a just-polished floor.

### Feeling journey

#### First view — clear
Inner voice: "That's it: an ad tap that ends in a booked clean, and I can see every step."
Levers: spotless sunlit office photo; HTML phone runs Meta ad → landing page → booking form → "Clean booked · Came from Meta ad"; tracking rail lights lime at each step; the found-today line

#### Funnel — understood
Inner voice: "So that's where my bookings disappear, and what gets fixed first."
Levers: four-stage funnel with red leak notes taken only from the tracking check; two fix cards: tracking first, then the pages closest to a booking

#### Ad ideas — fresh
Inner voice: "Those look like ads I'd actually run, and they don't promise anything silly."
Levers: Meta feed ad (glass wipe), Meta/Instagram story (shining lobby), two Google search ads; no prices, ratings or stats

#### Plan — confident
Inner voice: "Thirty, sixty, ninety. I know what happens when."
Levers: three short steps on one ruled line: audit and tracking, first ads and pages, back what books

### Never feel

- told invented numbers, prices, reviews or results
- misled about what their site has today
- sold clicks instead of bookings
- handed beige, earthy or dark gloomy visuals

## Standout moment

First view: the phone over the spotless office plays the whole path in under three seconds (ad tap pulse, landing page, booking form, "Clean booked"), while the rail beside it lights Ad click, Landing page view, Booking started and Booking confirmed, sent to Google and Meta.

## Locks

Onest (no serif). Ink #06343A, teal #0A6E6C, sea #0E8C88, lime #C8F25A (highlight and lights only), lime text #4E7A00, sky #EAF8FB, alert #B42318 on #FFEDEB. No earth colours. Body 18px desktop, 17px phone. Distinct from the eye clinic (dark cinematic) and Lumi (lavender night): bright white daylight.
