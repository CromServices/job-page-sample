# PROMPT.md: Academy enrolment website (Freelancer 40851859)

Bespoke emotive prompt for this lead only, written by Production from Director's card and the verbatim post. The Figma board and this page were built from the same prompt and spec. Nothing was cloned or run from the client. The client attached no files, so no brand or copy was supplied.

## The build

From the Freelancer post (project 40851859), verbatim. The client asks for "a clean, modern website that lets prospective students move smoothly from browsing to enrollment" and for visitors to "explore the right course and then complete an online admission form":

> I need a clean, modern website that lets prospective students move smoothly from browsing to enrollment. The site will present all of our programs—Foundation (Classes 8, 9, 10), Senior Secondary (11 & 12 across all streams), and our specialised tracks for NEET, JEE, UPSC and other competitive exams—on a single, easy-to-navigate platform.
>
> Core purpose  
> The primary goal is to help visitors explore the right course and then complete an online admission form. Clear calls-to-action should guide them through each step.
>
> What every course page must show  
> • Course fees, duration, and the regular class schedule  
> • Syllabus outline, teacher profiles, and the study material included  
>
> Key features I’m looking for  
> – Responsive design that feels equally intuitive on phone, tablet, and desktop  
> – A CMS so my team can add new batches, adjust fees, or update faculty profiles without touching code  
> – Search or filter to let users sort courses by class, stream, or exam (NEET, JEE, UPSC)  
> – Secure online admission form that feeds data to our email and an Excel/CSV download  
> – Optional space for demo videos, testimonials, or result highlights I can switch on when ready
>
> Deliverables  
> 1. Fully functional website deployed on our hosting  
> 2. Admin guide or short video showing how to update courses and review form submissions  
> 3. Source files and credentials handed over on completion
>
> If you’re comfortable with standard stacks like WordPress + Elementor, Django, or a lightweight React front end tied to a simple backend, let me know what you’d prefer and why. Clean code, fast load times, and a straightforward user journey are the priorities.

The client names no academy, fees, faculty, batches or results, so the page uses "Your Academy", fees and duration that "Set by the academy", "Faculty member" with a silhouette and "Name and subject", batches as "Days set by the academy, 00:00 to 00:00", and syllabus units reading "topics to be added". No fees, results, toppers, teacher names, ranks or counts are invented.

## Emotion of the scope

Client wants customers to feel: ambitious, confident, guided, ready.

Feeling tags: ambitious, confident, guided, ready.

The customers are students and their parents. A Class 9 student, or the parent beside them, opens the site with one question: which of these is mine, and can I really do this? The first screen shows one young person facing a tall bright doorway from the top of a wide staircase: ambition, not a classroom. Three tall doors split the page into Foundation (Classes 8 to 10), Senior Secondary (Classes 11 and 12) and NEET, JEE, UPSC and other exams. The way on is a staircase of four plain steps: browse, choose, apply, hear from us. Every course page shows fees, duration, the regular schedule, the syllabus, the faculty and the study material included, and one clear button to apply. The admission form tells them in words that the team has been emailed. The team side shows the same applications as a plain sheet that downloads as a spreadsheet file.

**Aim high. We will map the climb.**

### Feeling journey

#### First view — ambitious
Inner voice: Someone like me is going somewhere, and this is how I start.
Levers: A photograph of a student at the top of a wide staircase facing a bright doorway, one plain headline, and two clear buttons, Find your course and Apply now.

#### Choosing a track — confident
Inner voice: I can see exactly which door is mine.
Levers: Three tall doors in three tones (8 to 10, 11 to 12, NEET JEE UPSC) that each open the matching group of courses.

#### Finding a course — guided
Inner voice: The list shrinks to what fits me, and I know what happens at each step.
Levers: Filters by class, stream and exam that narrow the list at once, a plain empty state when nothing matches, course pages with fees, duration, schedule, syllabus, faculty and study material, and a four-step staircase from Browse to Hear from us.

#### Applying — ready
Inner voice: I know exactly what happens after I press send.
Levers: One short admission form with errors in words, a confirmation that says the team has been emailed and a confirmation is on its way, a team area with applications as rows and a spreadsheet download, and switches for demo videos, student stories and result highlights.

### Never feel

- sold to with invented toppers, results, ranks or fees
- lost among courses that do not fit their class or exam
- unsure whether the application reached anyone

## Look

Space Grotesk (self hosted, one variable file) for headings and body, 18px body on desktop and 17px on phone. One colour: violet #5B21B6 (with #4A1A9A on hover and a deep #2A1466 for the second door, the call to action and the footer), on white, pale lilac surfaces #F3EEFC and #E2D8F8, near-black violet ink #1B1230 and muted text #4B4560. Today's live sets used navy, azure with rose, ink-black and electric green, so a saturated violet is the most distant treatment. 6px corners. Triptych layout: three full-width tall doors under the hero, a staircase of four rising steps instead of a list, and plain ruled rows for courses. One matched four-image set (hero: a student seen from behind at the top of a staircase; s1 to s3: a hand writing in a notebook, a stack of books beside a lamp, a bright corridor), no faces. 4px steps declared once in :root.

## Source

Generated by `scripts/modules/wireframe/figma_wireframe.py` from Production's emotive prompt (`-sources/EMOTIVE-PROMPT.md`) and `spec.json`. Figma board on the standing Crom wireframes file (page 26:2, board 26:3). The page is built from the same spec.

## Coverage checklist

| Requirement (client post) | Where |
|---|---|
| A clean, modern site that moves students smoothly from browsing to enrolment | Home hero, three tracks, a four-step staircase, then Courses, a course page and Apply |
| Present Foundation (Classes 8, 9, 10), Senior Secondary (11 and 12, all streams) and NEET, JEE, UPSC and other exams on one platform | Three tall doors on Home and three groups on Courses, thirteen courses listed from the post's own tracks |
| Explore the right course, then complete an online admission form | Courses with filters, a course page with Apply for this course that preselects the course, and the Apply form |
| Clear calls to action at each step | Find your course, View course, Apply for this course, Send application, Download as spreadsheet |
| Every course page shows fees, duration and regular class schedule | Four facts at the top (Fees, Duration, Schedule, Study material) and a Regular class schedule list |
| Syllabus outline, teacher profiles and study material included | Syllabus units, Faculty slots (Faculty member, Name and subject, silhouette) and Study material included |
| Responsive on phone, tablet and desktop | Desktop 1440 and phone 390 proofs, breakpoints at 1000 and 700 pixels |
| A CMS so the team can add batches, adjust fees and update faculty without code | Team area, Update a course: fees, duration, new batch, new faculty member, saved to the course page at once |
| Search or filter by class, stream or exam (NEET, JEE, UPSC) | Courses: Class 8 to 12, Stream (Science, Commerce, Humanities) and Exam (NEET, JEE, UPSC, Other), with a count and an empty state |
| Secure online admission form feeding the team's email and an Excel or CSV download | The Apply form says the team is emailed and shows the confirmation; the Team area shows each application as a row with Download as spreadsheet (CSV) |
| Optional demo videos, testimonials or result highlights to switch on | Team area, Extras for the home page: three switches that add neutral spaces to Home |
| Deliverables: deployed site; admin guide; source and credentials handed over | The site is the page; the Team area shows what the guide would cover; hosting, guide and handover are delivered with the build, not drawn here |
| Hosting stack (WordPress with Elementor, Django or light React) | Not drawn: delivered with the build once the client chooses |
| No invented proof | No fees, results, toppers, ranks, teacher names or counts: every value is one the academy sets |
