# Devkit Design Database — Business & Archetype Index

Before generating or unslopping any landing page, **identify the user's business category and search this index first**.

## Mandatory Pre-Build Workflow

1. **Identify Business Type & Main Website Purpose First**: Extract what kind of business/product this is and the website's main conversion or product goal. **If missing from the user's prompt, ask that clarifying question first** before showing visual styles or asking what "premium" feels like.
2. **Search Database Before Presenting Options**: Match the business category below and open **only the matched `<category>.md` blueprint** (or `saas-app-workspace.md` for Product/Cockpit UI) plus `../references/art-direction-and-assets.md`.
3. **Show Best-Suited Business Style Options**: Unless the user already uploaded a reference image, present **only the visual directions whose domain AND brand tone fit that business**—pairing matching previews from `../references/style-gallery/` (see `style-gallery/README.md`) with the category's variants (never blindly dump unrelated `01..05` presets or default to warm beige paper `#F6F4EF`/`#F6F3EA`).
4. **Adapt Authentically (Anti-Cloning Rule)**: Use blueprints as structural principles, **never as copy-paste stencils**. Do not transplant another product's signature visual gimmick (e.g., ZoomSphere's 4 corner spot characters, yellow `#Hashtag` marker pill, or Mon–Thu calendar grid) onto a calm editorial community, coaching platform, or unrelated app. If an invite-only professional community calls for editorial serif authority and monochrome ink-sketch + photo collages (*Shape*), drop SaaS bentos and dashboard chrome altogether. If no category matches, execute the Custom Art Direction protocol in `../references/art-direction-and-assets.md`.

---

## Business Category Lookup Table

| User Business / Domain Keywords | Database Blueprint File | Primary Copy Formula | Signature Visual & Art Pattern |
| :--- | :--- | :--- | :--- |
| **Social media management, scheduling, creator suite, remote wiki, team messaging, hangout app** | [social-collaboration-saas.md](social-collaboration-saas.md) | `Empower/Share + #Hashtag Marker` or `Possessive Parallelism` (`4–8` words) | Crisp white hero split, custom 2px-ink geometric characters, hero app window + pastel feature stages (`#C48BFF`, `#FCEBF4`, `#FDF2CA`) with frame-breaking UI chips |
| **Creative agency, branding studio, web/UI agency, video/content agency** | [creative-digital-agency.md](creative-digital-agency.md) | `Craft Promise / Category + Bold Outcome` (`Your Story, Beautifully Told`) | Upright+italic editorial serif, physical sticky notes/drafting grid, inline photo tiles in H1, or bold alternating full-bleed color bands |
| **B2B CRM, sales pipeline, task/project management, email marketing, AI agents, tool hubs** | [b2b-crm-productivity-saas.md](b2b-crm-productivity-saas.md) | `Turn [Input] Into [Outcome]` / `Em-Dash Adverb` / `AI Built For [Role]` | Crisp white canvas with blueprint dashed rails + multiplayer cursors, serene italic-serif brushstroke, Bezier convergence diagram, or graph-paper mosaic |
| **Fintech, personal banking, e-wallet, budgeting, expense tracking, B2B finance** | [fintech-banking.md](fintech-banking.md) | `Manage/Empower/Carry [Outcome]` | Crisp `#FFFFFF` + layered card & bar chart + staggered pastel bento (*Monterey*), luminous indigo glass dashboard (*Finseer*), or pastel triad + dark card (*Flora/MOFIN*) |
| **Online courses, EdTech, LMS, tutoring, design communities, cohort fellowships, language apps** | [education-edtech.md](education-edtech.md) | `Learn What It Takes` (*Shape*) / `Find Right [X]` / `~~months~~ weeks` | Editorial serif + `#FFFFFF`/`#F5F5F7` bands + black-ink wireframe & cutout-photo collages (*Shape*), selection bounding-box (`helper`/`language`), coral strikethrough, or ink-line + yellow/lavender cards |
| **Healthcare, telehealth, dental clinic, AI diagnostics, supplements, yoga/fitness** | [healthcare-wellness.md](healthcare-wellness.md) | `Comfortable Care` / `AI Health` / `Revitalize [Body & Spirit]` | Full-bleed calm patient photography + frosted proof pills, 3D/telemetry vitals overlays, or electric lime wellness bento on stone |
| **Real estate brokerage, property management, landlord SaaS, home search** | [real-estate-proptech.md](real-estate-proptech.md) | `Buy, Rent & Sell` / `Maximize Property Potential` / `Place to Grow` | Serif over dark architectural hero + floating search, warm espresso + vermilion photo fan, or pastel skyline illustration |
| **Travel planning, itinerary apps, hotels, flights, local discovery** | [travel-hospitality.md](travel-hospitality.md) | `Rediscover Joy of [Journey]` / `Book [Hotels] Online` | Sweeping vector S-ribbons weaving behind tilted travel photos + iPhone, inline icon in H1, monoline cityscape + tabbed search bar |
| **Modular bento grids, feature cards, template cards, pricing tiers** | [bento-card-architecture.md](bento-card-architecture.md) | `2–5` word title + `0–1` short line (`<= 12` words) | `20–24px` outer radius, `24–28px` padding, `16–20px` bento gap, pastel + dark-anchor surfaces, whisper `1px` hairlines, edge-cropped UI & full-bleed charts |
| **Any embedded mini-UI inside a landing page (calendars, Kanban, chat, maps, charts)** | [dashboard-ui-vignettes.md](dashboard-ui-vignettes.md) | Real domain titles, plausible metrics, micro status chips (`Approved`, `In review`) | Cropped `1px`-hairline app windows, tilted micro-cards, full-bleed SVG area waves, edge-cropped boards, realistic avatars |
| **Product / App workspace, admin console, issue tracker, dense dashboard (`Cockpit Mode`)** | [saas-app-workspace.md](saas-app-workspace.md) | Actionable view headers + terse row/badge status (`2–4` words) | `220–248px` rail + sticky scrim bar, `1px` `divide-y` structural rows (zero card bloat), `tabular-nums`, inline `<kbd>` hints, all 5 data states |

---

## Training Data Audit Summary (59 Inspected Files)

Inspection of `training data/` revealed **50 Marketing Landing Pages** and **9 Dashboard-Only UI Screens**, with **14 files misnamed or cross-filed** relative to their folder name:

- **Re-classified into Social / Collaboration SaaS (5)**: *ZoomSphere* (was `Level Up Your Design_...`), *Buffer*, *Slite* (was in `CRM`), *Honk*, *Abode* (was `Branding Kit_...` in `other`).
- **Re-classified into Creative / Digital Agency (4)**: *Lab-site* (was in `EdTech`), *Muse.Studio*, *Woogency*, *Cydrix*.
- **Re-classified into B2B CRM & Ops SaaS (10)**: *Flowen*, *Mixland*, *Zelora* (was `No DIY builders_...` without extension), *StellarSync*, *Taskible* (was `Clients don't all hang out...`), *Fast Mail* (was in `Social`), *ChronoTask* (was in `Social`), *Focus* (was in `other`), *Tools AI* (was in `other`), *Jasper AI* (was in `Social`).
- **Re-classified into Fintech (3)**: *Finseer/Wealthio* (was in `CRM`), *Flora* (was in `other`), *MOFIN* (was in `Social`).
- **Re-classified into EdTech & Learning Communities (11)**: *Shape* (`shape landing page.jpg` in `other`), *Focotech* (×2 views), *Edumex*, *Learnify* (was `Free Cold Call Script...`), *mondly* (was `How to Create a Great Website Hero Section`), *Albus* (was `Web site design_...` in `other`), *eŠkolica*, *New School*, *Univet University* (was `10 Best Premium WordPress Themes...`), *Ruang Edit* (`Desain UI.jpg`), *Code-in-Weeks* (`download.jpg` in `Social`).
- **Re-classified into Healthcare & Wellness (7)**: *Detach* (`detach landing page.jpg` in `other` — digital wellness / mascot utility), *Medicare Telehealth*, *Medicare SaaS*, *Meditalk AI*, *UNTU CARE Dental*, *More Labs DTC*, *Momentus Yoga*.
- **Re-classified into Real Estate & Proptech (5)**: *Proply*, *Realnest*, *Omah.mu*, *Myna Neighborhoods*, *Find Your Perfect Place*.
- **Re-classified into Travel & Hospitality (3)**: *Travelwise* (in `other`), *Travexa* (`e855ee1b...` in `other`), *PicnicGo* (was in `Real Estate`).
- **Extracted as Dashboard UI Vignettes (9)**: *Zentra*, *INVE*, *FindHome*, *EstateVista*, *Nova Residence* (all in `Real Estate`), *Store Ops* (`CRM UI_UX design.jpg`), *TimeFrame Fitness* (`Dashboard Design Template...`), *Hireism HR* (`Employee Onboarding...`), *Jenny Wilson LMS* (`Lms Dashboard...`).
