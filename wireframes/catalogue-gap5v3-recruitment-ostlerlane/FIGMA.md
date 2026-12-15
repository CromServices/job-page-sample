# Ostler Lane Recruitment — Cherry Cola v2

- **Figma URL:** https://www.figma.com/design/XiirgfRcxLDQzSF30c9IAk
- **File key:** `XiirgfRcxLDQzSF30c9IAk`
- **Page ID:** `0:1` (`Cherry Cola — Ostler Lane Recruitment`)
- **data-library-palette:** `cherry-cola`

## Frame Node IDs

| Frame | Node ID |
|---|---|
| Interactive States Strip | `2:2` |
| F1 Home — Desktop 1440 | `2:31` |
| F1 Home — Phone 390 | `2:281` |
| F2 Jobs Board — Desktop 1440 | `2:347` |
| F2 Jobs Board — Phone 390 | `2:550` |
| F3 Job Detail — Desktop 1440 | `3:2` |
| F3 Job Detail — Phone 390 | `3:50` |
| F4 Application Confirmation — Desktop 1440 | `3:82` |
| F4 Application Confirmation — Phone 390 | `3:161` |
| F5 Employers — Desktop 1440 | `3:191` |
| F5 Employers — Phone 390 | `3:247` |
| F6 Employer Board — Desktop 1440 | `3:281` |
| F6 Employer Board — Phone 390 | `3:357` |

## Image Slots

| Slot | Source File | Node ID |
|---|---|---|
| F1 Home Desktop Hero | `images/recruitment-hero.jpg` | `2:45` |
| F1 Home Desktop Employer Desk | `images/recruitment-desk.jpg` | `2:208` |
| F1 Home Phone Hero | `images/recruitment-hero.jpg` | `2:288` |
| F1 Home Phone Employer Desk | `images/recruitment-desk.jpg` | `2:332` |
| F2 Jobs Board Desktop Meeting | `images/recruitment-meeting.jpg` | `2:360` |
| F4 Confirmation Desktop Hero | `images/recruitment-hero.jpg` | `3:94` |
| F4 Confirmation Phone Hero | `images/recruitment-hero.jpg` | `3:168` |

## Figma MCP Calls Used

1. `whoami` (resolve team plan key `team::1707757492580390820`)
2. `create_new_file` (create `XiirgfRcxLDQzSF30c9IAk`)
3. `use_figma` (build States Strip, F1 Home Desktop & Phone, F2 Jobs Board Desktop & Phone)
4. `use_figma` (build F3 Job Detail, F4 Confirmation + 3 stamp variants + Step 1, F5 Employers, F6 Employer Board Desktop & Phone)
5. `upload_assets` (generate upload URLs for all 7 image slots; uploaded `recruitment-hero.jpg`, `recruitment-desk.jpg`, `recruitment-meeting.jpg`)
6. `get_screenshot` (4 initial stills: `2:31`, `2:281`, `3:82`, `3:281`)
7. `use_figma` (fix F1 Desktop hero subtitle overlap, button hug sizing, search chip wrapping, and desk card stamp spacing)
8. `get_screenshot` (2 verification stills: `2:31`, `2:281`)

## Left Undone

- Secondary routes listed in Section 9 of the brief (`/candidates`, `/account`, `/employers/brief`, `/specialisms`, `/consultants`, `/guides`, `/about`, `/contact`, `/privacy`, `/desk`, `/404`) were not designed as separate Figma frames in this 12-frame pass, per Section 3 of the brief.
