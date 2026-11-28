# Art Direction, Visual Assets & Copy Architecture

Removing AI slop only takes a page from *generic* to *empty*. World-class landing pages win on **feel, bespoke visual storytelling, text placement, and restrained copy**—not walls of text and plain boxes.

---

## 1. Pre-Build Workflow (Mandatory Order)

1. **Identify the Business**: Determine the exact product/agency category, buyer persona, and single primary conversion goal.
2. **Database Lookup (`database/INDEX.md`)**:
   - **If matched**: Read the matching category file in `database/` and adapt its copy formulas, palette roles, font vibe, custom illustration/UI vignette style, and section rhythm to the user's real business info. Never reuse placeholder company names or unverified stats.
   - **If not matched**: Execute the **Custom Art Direction Protocol** (Sections 2–6 below) to define the visual world, custom assets, and copy budget before writing HTML.
3. **Ask What "Premium" Means (Intake Gate)**:
   Before creating assets or writing code, ask the user 2–3 concise questions (or honor explicit user answers if already given):
   - *"What does premium feel like for this brand?"* (e.g., Playful Illustrated SaaS, Tactile Editorial Print, Minimalist Typographic, Warm Photographic Trust, Atmospheric Dark Studio)
   - *"Which real visual asset style fits best?"* (Editorial Spot Illustrations, Warm Lifestyle Photography, 3D Studio Renders — always generated/prepared first as image assets, never hand-drawn as fake code shapes)
   - *"Any non-negotiable brand colors, offers, or proof points?"*

---

## 2. The "Ink + Paper + Stages + Spots" Palette System

Do not trap every landing page in grey-on-grey boredom. Build palettes around **4 clear functional roles** (all declared as CSS variables in `:root`):

1. **Ink (`1–2` roles)**: Deep near-black (`#141414`, `#10152B`, or `#181411`) for headlines, `1.5px–2px` tactile outlines, and crisp primary CTAs. Ensures `≥ 4.5:1` contrast effortlessly over light or pastel surfaces.
2. **Paper (`1–2` roles)**: Tinted hero atmosphere (`#F6F3EA` warm cream, `#F7F0E6` linen, `#EEF4FF` ice wash) paired with clean `#FFFFFF` for UI windows and alternating sections—never flat pure white everywhere unless intentional minimalism.
3. **Section Stages (`2–4` soft pastel or bold contrast blocks)**: Wide rounded containers (`border-radius: 20px–24px`) or full-bleed bands (`#C48BFF` lilac, `#FCEBF4` blush, `#FDF2CA` butter, `#DBF3E4` mint, `#0C5B42` emerald, `#4B0F31` plum) that carry visual mood without needing card borders everywhere.
4. **Spot Fills (`3–4` vibrant accents)**: Reserved strictly for **SVG illustrations, 1 keyword marker pill, and UI status chips** (`#F6DC6B` yellow, `#F25F4C` coral, `#36C2F5` cyan, `#9B5DE5` violet). Never spray spots across body text.

---

## 3. Vibe-to-Typography Matching Matrix

Match letterform geometry and weight directly to the brand's visual strokes:

| Brand Vibe | Heading Font Pairing | Body Font | Key Styling Rule |
| :--- | :--- | :--- | :--- |
| **Playful / Collaborative SaaS** (*ZoomSphere, Buffer, Edumex*) | `Plus Jakarta Sans`, `Outfit`, or `Bricolage Grotesque` (`600–700`) | Same geometric sans (`400–500`) | Circular letterforms match rounded pills, `1.5px` ink borders, and flat geometric characters; `-0.025em` display tracking |
| **Editorial Craft / Agency / Docs** (*Lab-site, Jasper, Tools AI*) | `Instrument Serif`, `Newsreader`, or `Fraunces` (`400`, upright + italic) | `Instrument Sans` or `Public Sans` (`400–500`) | Serif headlines create authority; use upright+italic contrast inside H1; never put serif on small UI buttons |
| **Precision Technical / Fintech** (*Flowen, Finseer, Linear*) | `Geist`, `Public Sans`, or `IBM Plex Sans` (`500–600`) | Same neo-grotesque + `JetBrains Mono` (`tabular-nums`) | Hairline grid rails, crisp tabular metrics, tight scale |
| **Serene Wellness / Luxury Real Estate** (*Momentus, Realnest*) | Light `300–400` geometric sans OR high-contrast serif (`400`) | Clean humanist sans (`400`) | Wide whitespace (`> 45%`), quiet un-bold headings, warm photography |

*Note*: Always tokenize chosen fonts in `:root` (`--font-heading`, `--font-body`, `--font-mono`).

---

## 4. Asset-First Pipeline & Graphics Architecture (Never Code Artwork)

Never hand-code character illustrations, portraits, editorial scenes, or thumbnails using SVG `<circle>`/`<polygon>` primitives or CSS shapes in HTML/CSS. **Generate real image assets FIRST** (`image-generator` or real photography in `./assets/`), inspect them visually, and embed them cleanly with `<img>`. Reserve inline `<svg>` strictly for micro-UI system glyphs (`<= 24px` buttons/arrows) and the brand logomark.

Every landing page must include **at least 2 of these 3 real visual layers**:

1. **Pre-Generated Hero Narrative Art (`./assets/*.png|webp`)**:
   - *Illustrated Spot Badges*: For playful/collaborative brands, generate 3–4 distinctive editorial character spot illustrations (`image-generator`) matched to the hero paper color (`#F6F3EA`) with expressive black-ink linework and flat spot fills (`#F25F4C`, `#36C2F5`, `#F6DC6B`, `#9B5DE5`), placed asymmetrically or symmetrically around the headline via `<img>`.
   - *Editorial Photography / 3D Studio Renders*: For healthcare, real estate, DTC, fintech, or travel, generate crisp daylight photography or tactile 3D renders via `image-generator` before authoring layout CSS.
2. **Art-Directed Mini-UI Vignettes (Built Around Real Thumbnails, Charts & Color Bands)**:
   - See `database/dashboard-ui-vignettes.md`. Mount the workflow in miniature (weekly content calendar, Kanban board, audio waveform card, analytics chart, or schedule matrix) inside a rounded pastel/contrasting stage (`24px` radius), populated with **real thumbnails (`<img>`), tinted sub-panels, and data/UI graphics**—never stacked text lines or bullet lists posing as UI.
   - **Break the Frame**: Detach 1–2 floating badges or toolbars (`Group chat · 58 members`, `B I U`, floating task pill) slightly across the UI edge for tangible depth.
   - **Diagonal / Curved Horizons**: Use a gentle diagonal clip-path or horizontal split behind the hero product window to bridge the hero and proof sections naturally.
3. **Signature Keyword Emphasis (Pick Exactly 1 Hero Trick)**:
   - *Marker Pill*: `#Keyword` inside `#F6DC6B` yellow capsule with `1.5px` ink border.
   - *Ink Underline / Brushstroke*: Hand-drawn SVG curve under 1–2 key words, or painted brushstroke behind italic serif.
   - *Selection Bounding Box*: `1px` design-tool selection box + corner handles around the key noun.
   - *Speed Strikethrough*: Coral strikethrough on the slow anchor word right before the fast word.
   - *Dual-Font Italic Pivot*: Switch the final 1–2 payoff words to italic editorial serif.

---

## 5. Copywriting & Text Placement Rules (Feel Over Information)

- **Hero Copy Budget**: `4–9` word H1, `0–20` word subhead, max `2` CTAs (`Primary` + `Secondary`). Never stack stats bars or multi-paragraph pitches above the fold.
- **Section Copy Budget**: `1` tiny tag/eyebrow (optional) + `4–7` word `<h2>` + `15–25` word plain-language body + `1` pill CTA. **At least 55% of each feature section must be visual graphics/UI and whitespace.**
- **Placement Discipline**:
  - Center hero text *only* when framed symmetrically by spot graphics or anchored cleanly above a wide product centerpiece.
  - Use `40% / 60%` asymmetric splits (`Copy Left / Colored Stage + Mini-UI Right`) for body sections, or wide pastel solution bands stacked cleanly with generous vertical rhythm (`64px–96px`).
- **UI/UX Guardrails**: Keep `≥ 4.5:1` contrast (dark `#141414` ink on bright/pastel stages passes easily), `≥ 44×44px` interactive targets, crisp `:focus-visible` outlines, accessible form feedback, and mobile-first breakpoints where floating hero spot art hides or tucks cleanly below `768px`.
