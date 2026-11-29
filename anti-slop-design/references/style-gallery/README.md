# Devkit Visual Style Gallery (Domain-First Visual Intake)

Never ask *"What does premium feel like?"* with abstract words alone, and **never show unrelated generic presets to every business**. Route from the user's business first, search `database/`, then present only the best-suited options.

## Mandatory 3-Step Visual Intake

1. **Identify Business Type & Main Website Purpose First**:
   - Extract (a) what kind of business/product this is and (b) the main purpose of the site (e.g. e-wallet onboarding, B2B CRM pipeline conversion, booking appointments, ecommerce sales, editorial portfolio).
   - **If missing from the user's prompt, ask THAT short question first** before presenting visual styles.
   - If the user already uploaded a target reference image, follow their uploaded image directly and skip showing generic options.
2. **Search `database/` for Matching Archetypes**:
   - Read `../database/INDEX.md` and open the matching `../database/<category>.md` blueprint before choosing any style.
3. **Present ONLY the Options Best Suited to That Business**:
   - Use the routing table below + the matched `database/<category>.md` variants.
   - Stage only the `style-gallery/` thumbnail(s) that genuinely fit that business (do NOT dump all 5 unrelated thumbnails for e.g. a dental clinic or real estate brokerage), alongside the matched database variants (`Variant A / B / C`) so the user chooses what looks best for *their* business.

## Business Category -> Best-Suited Style Options

| Business Domain | Matched Database Blueprint | Best-Suited Options to Show the User | Matching Gallery Previews |
| :--- | :--- | :--- | :--- |
| **Fintech, E-Wallets & Banking** | `fintech-banking.md` | **A)** Crisp White + Pastel Bento (*Monterey*), **B)** Luminous Iris + Glass Dock (*Finseer*), **C)** Warm Pastel Mobile Fan (*Flora/MOFIN*) | `01-crisp-pastel-bento.jpg`, `05-luminous-hero-glass-dock.jpg` |
| **B2B CRM, Dev Tools & AI Ops** | `b2b-crm-productivity-saas.md` | **A)** Blueprint Grid Precision (*Flowen*), **B)** Luminous Glass Platform (*Finseer* analytics dock), **C)** Serene Serif/Bezier AI Workflow (*Tools AI/Zelora*) | `02-blueprint-grid-saas.jpg`, `05-luminous-hero-glass-dock.jpg` |
| **Social, Creators & Team Collab Tools** | `social-collaboration-saas.md` | **A)** Playful Illustrated Stage (*ZoomSphere/Buffer*), **B)** Crisp White + Pastel Bento Stages | `03-playful-illustrated-stage.jpg`, `01-crisp-pastel-bento.jpg` |
| **Healthcare, Clinics & Digital Wellness** | `healthcare-wellness.md` | **A)** Daylight Photography + Lime/Ice Bento (*Momentus*), **B)** Mascot + Single-Accent Feature Bento (*Detach*), **C)** Local Clinic / Clinical Telemetry (*UNTU CARE/Meditalk*) | `04-daylight-photo-bento.jpg` *(or generate clinic/mascot previews matching `healthcare-wellness.md`)* |
| **Real Estate, PropTech & Architecture** | `real-estate-proptech.md` | **A)** Luxury Editorial Photography + Tangerine (*Realnest*), **B)** Architectural Navy Search (*Find Your Perfect Place*), **C)** Warm Landlord Card Mosaic (*Proply*) | Present `real-estate-proptech.md` variants *(do not force fintech/social gallery images)* |
| **Creative Agencies & Studios** | `creative-digital-agency.md` | **A)** Expressive Boutique Coral/Periwinkle Gallery (*Muse.Studio*), **B)** Bold Cobalt/Lime Banded Contrast (*Woogency*), **C)** Tactile Emerald/Drafting Editorial (*Lab-site*) | Present `creative-digital-agency.md` directions |
| **EdTech, Courses, Bootcamps & Design Communities** | `education-edtech.md` | **A)** Editorial Serif + Monochrome Ink-Sketch & Photo Collage (*Shape* — senior/invite-only communities), **B)** Crisp Pastel Bento / Bounding-Box Courses (*Focotech/Learnify*), **C)** Playful Illustrated Course Stages (*Edumex*) or Academic Serif (*Univet*) | `education-edtech.md` *Shape* editorial collage *(never force ZoomSphere `03` onto senior/invite-only communities)*; `01-crisp-pastel-bento.jpg`, `03-playful-illustrated-stage.jpg` for K–12/SaaS |
| **Travel, Hospitality & DTC Lifestyle** | `travel-hospitality.md` | **A)** Daylight Photography + Bento (*Momentus* lifestyle), **B)** Sweeping S-Ribbon Itinerary (*Travelwise*), **C)** Clean Skyline Booking (*PicnicGo*) | `04-daylight-photo-bento.jpg` *(+ `travel-hospitality.md` variants)* |
| **App Workspace / Cockpit (`Product`)** | `saas-app-workspace.md` | Left `220–248px` nav rail + sticky scrim topbar + `1px` `divide-y` structural rows + `tabular-nums` | Use `saas-app-workspace.md` cockpit rules directly |

## Style Gallery Reference Specs

- **`01-crisp-pastel-bento.jpg`**: Pure `#FFFFFF` canvas, soft `#F7F8FB` trust/footer strips, `#D7B4FA` lilac / `#EFFA7A` lime / `#DDF1FD` ice-sky stages, `#18181D` dark obsidian anchor cards.
- **`02-blueprint-grid-saas.jpg`**: Pure `#FFFFFF` canvas with hairline blueprint rails, `#141416` ink, `#FF5A1F` accent, multiplayer cursor pills, centered product dock.
- **`03-playful-illustrated-stage.jpg`**: Crisp `#FFFFFF` lower sections, `#141414` bold ink strokes, spot-character illustrations, bordered pastel feature stages.
- **`04-daylight-photo-bento.jpg`**: High-key `#FFFFFF`/`#F8F9FB` daylight photography canvas, light geometric typography, crisp dark pills, `#E2F665` lime + `#E9F0FF` ice-blue bento cards.
- **`05-luminous-hero-glass-dock.jpg`**: Vibrant iris hero stage (`#7F78F7` -> `#5D54E8`) transitioning into `#FFFFFF` body + `#F5F4FD` trust strip and frosted dashboard dock.
- **Tactile Illustrated Borderless Bento (*Detach*)**: Pure `#FFFFFF` canvas, max `1–2` clean pill tags total, un-boxed friendly bold display headline, `1` tactile accent CTA (`1.5px solid #141414` + `0 3px 0 #141414` offset shadow), cohesive hero mascot/product illustration, monochrome logo row, and **borderless `#F5F5F7` asymmetric bento tiles** filled with custom artwork, tilted graphic bars, and edge-cropped pastel mini-cards (`0` wireframe borders or form/slider bloat).
- **Editorial Serif + Ink-Sketch & Photo Collage (*Shape*)**: Alternating `#FFFFFF` and `#F5F5F7` full-bleed editorial bands, `#111111` ink, 2-item minimal header, serif statements (`Newsreader` / `Fraunces`), borderless 3-pillar ink sketches, and black-ink wireframe + cutout portrait collages (zero pastel bentos or `#Hashtag` stickers).

## Strict Anti-Paper Guardrail

- **Do NOT default to warm beige or cream paper (`#F6F4EF`, `#F6F3EA`, `#F7F0E6`, `oklch(... 85)`)** unless the user explicitly asks for an archival print/stationery direction (e.g. agency editorial print). Default SaaS, fintech, clinical, and consumer sites use crisp `#FFFFFF` and `#F7F8FB` surfaces.
