# Art Direction, Visual Assets & Copy Architecture

Removing AI slop only takes a page from *generic* to *empty*. World-class landing pages win on **feel, bespoke visual storytelling, text placement, and restrained copy**—not walls of text and plain boxes.

---

## 1. Pre-Build Workflow & Calibration Dials (Mandatory Order)

1. **Identify the Business & Mode**: Determine the product category, buyer persona, conversion goal, and select **Brand vs. Product Mode**:
   - **Brand Mode (Marketing / Editorial / Storefront)**: Expressive fluid display `clamp()`, storytelling pacing, polarity chapters, rich assets.
   - **Product Mode (App / Dashboard / Cockpit)**: Follow `database/saas-app-workspace.md` — compact UI scale, `1px` `divide-y` rows, `tabular-nums`, keyboard hints, zero decorative hero fluff.
2. **Set the 3 Taste Dials** (default to balanced unless the brand demands higher/lower):
   - **Variance (`Symmetric` | `Balanced` | `Asymmetric`)**: Controls track symmetry vs. `7+5`/`8+4`/editorial splits and open counterweight space.
   - **Motion (`Quiet` | `Crisp` | `Expressive`)**: Controls `references/motion-rules.md` intensity (always `transform`/`opacity` only, exits faster than enters).
   - **Density (`Gallery` | `Standard` | `Cockpit`)**: Gallery = `>50%` breathing room (`Essen`/`Polpharma`); Standard = balanced SaaS; Cockpit = hairline-divided dense rows.
3. **Database Lookup (`database/INDEX.md`)**:
   - **If matched**: Read the matching category file in `database/` and adapt its copy formulas, palette roles, font vibe, and visual vignettes to the user's real brand/details. Never reuse placeholder company names or unverified stats.
   - **If not matched**: Execute the **Custom Art Direction Protocol** (Sections 2–6 below) before writing HTML.
4. **Visual Style Picker Gate (Show Reference Images First)**:
   Before creating assets or writing code (unless the user already uploaded a reference image), **always present the domain-matched visual directions from `references/style-gallery/` WITH their preview images** (e.g., inside a User-Facing Visual Style Picker artifact/carousel) and ask the user to pick one by visual look:
   - `01 · Crisp White + Pastel Bento` (`style-gallery/01-crisp-pastel-bento.jpg`)
   - `02 · Blueprint Grid Precision` (`style-gallery/02-blueprint-grid-saas.jpg`)
   - `03 · Playful Illustrated Stage` (`style-gallery/03-playful-illustrated-stage.jpg`)
   - `04 · Daylight Photography + Bento` (`style-gallery/04-daylight-photo-bento.jpg`)
   - `05 · Luminous Hero + Glass Dock` (`style-gallery/05-luminous-hero-glass-dock.jpg`)
   - `06 · Editorial Serif + Monochrome Ink-Sketch & Photo Collage` *(for invite-only design/learning communities and calm editorial craft; zero pastel bentos or SaaS window chrome — see `database/education-edtech.md`)*
   Also confirm any non-negotiable brand colors, offers, or proof points.

   **Anti-Template-Cloning Rule**: Never copy one brand's signature hero gimmick (e.g., ZoomSphere's 4 floating corner spots + yellow `#Hashtag` marker pill + Mon–Thu calendar grid) onto a different product or tone. Match **voice and seniority** before choosing layout geometry—if the brand is an understated invite-only community, choose Editorial Serif + Ink-Sketch Collage over noisy SaaS chrome.

---

## 2. The "Ink + Canvas + Stages + Spots" Palette System

Do not trap landing pages in dull warm-beige paper (`#F6F3EA` / `#F6F4EF`) or grey-on-grey boredom. Build palettes around **4 clear functional roles** (all declared as CSS variables in `:root`):

1. **Ink (`1–2` roles)**: Deep near-black (`#141418`, `#10152B`, or `#18181D`) for headlines, dark anchor cards, and crisp text. Ensures `≥ 4.5:1` contrast effortlessly over white or pastel surfaces.
2. **Canvas & Surface (`1–2` roles)**: Crisp pure white (`#FFFFFF`) paired with cool whisper surface strips (`#F7F8FB` / `#F8F9FA`) for modern fintech, SaaS, and consumer apps—or deep atmospheric `#0D1017` for dark studios. **Never default to warm cream/beige off-white paper.**
3. **Section Stages (`2–4` distinct pastel or dark contrast blocks)**: Rounded containers (`border-radius: 20px–24px`) or full-bleed bands (`#D9C2FA` lilac, `#DDF1FD` ice-sky, `#EFFA7A` electric lime-butter, `#FCEBF4` blush, `#18181D` dark obsidian) that create visual polarity and delight without wireframe clutter.
4. **Spot Fills (`3–4` vibrant accents)**: Reserved strictly for **visual thumbnails, keyword marker pills, chart bars, and UI status chips** (`#CFA4FA` lilac, `#EFFA7A` lime, `#36C2F5` cyan, `#F25F4C` coral). Never spray spots across body text.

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

## 4. Asset-First Pipeline, 5-Part Prompt Formula & Brand Style Lock

Never hand-code character illustrations, portraits, editorial scenes, or thumbnails using SVG `<circle>`/`<polygon>` primitives or CSS shapes in HTML/CSS. **Generate real image assets FIRST** (`image-generator` or real photography in `./assets/`), inspect them visually, and embed them cleanly with `<img>`. Reserve inline `<svg>` strictly for micro-UI system glyphs (`<= 24px`) with explicit numeric `width`/`height` (never `height="auto"`), data charts, the brand logomark, and token-bound miniature avatar busts (`fill="var(--...)"`). Never reuse unrelated abstract spot images inside human avatar stacks—keep 1:1 asset-role match.

**Brand Style Lock & 5-Part Prompt Formula** (apply identically across all assets in one project so images share one cohesive world):
1. **Subject & Composition**: Exact focal figure/object + negative space margin for cropping (`bottom-right corner` or `centered 4:5 portrait`).
2. **Canvas & Palette Hex Lock**: Exact background canvas color (`#FFFFFF` crisp white / `#F7F8FB` cool whisper / `#18181D` obsidian) + `2–3` exact spot/ink hex codes.
3. **Medium & Stroke Weight**: Consistent medium across every asset (`2px black ink monoline + flat gouache fills`, `35mm editorial daylight film`, or `matte anodized studio render`).
4. **Lighting & Camera Angle**: Shared light direction and lens (`soft diffused overhead daylight`, `eye-level editorial 50mm`).
5. **Negative Constraints**: Explicitly forbid text labels, watermarks, floating gradients, neon glow, or inconsistent background colors.

Every landing page must include **at least 2 of these 3 real visual layers**:

1. **Pre-Generated Hero Narrative Art (`./assets/*.png|webp`)**:
   - *Illustrated Spot Badges*: For playful/collaborative brands, generate 3–4 distinctive editorial character spot illustrations (`image-generator`) matched to the hero canvas color with consistent linework and spot fills.
   - *Editorial Still-Life / Lifestyle Photography / 3D Renders*: For healthcare, real estate, DTC, luxury, fintech, or hospitality, generate crisp daylight or tactile studio imagery before authoring layout CSS.
2. **Art-Directed Mini-UI Vignettes (Built Around Real Thumbnails, Charts & Color Bands)**:
   - See `database/dashboard-ui-vignettes.md`. Mount workflows in miniature inside a rounded pastel/contrasting stage (`24px` radius), populated with **real thumbnails (`<img>`), tinted sub-panels, and data/UI graphics**—never stacked text lines posing as UI.
3. **Signature Keyword Emphasis (Pick Exactly 1 Hero Trick)**:
   - *Marker Pill*, *Ink Underline / Brushstroke*, *Selection Bounding Box*, *Speed Strikethrough*, *Dual-Font Italic Pivot*, or *Inline Weight Modulation* (bold nouns + light connectors).

---

## 5. Eight Proven Hero Archetypes (Never Default to One Template)

Choose the hero geometry that matches the brand instead of repeating one centered SaaS template:
1. **Centered Framed Hero + Mini-UI Stage** *(Collaborative SaaS)*: Framed by spot graphics above a wide product window.
2. **Editorial Serif Statement + Central Ink-Sketch & Photo Collage** *(Invite-Only Communities / Design Craft — e.g. Shape)*: Ultra-minimal 2-item header (`Brand` + `Log in`), centered serif headline with calm access/pricing note, and a rich central black-ink wireframe + portrait cutout collage above borderless 3-pillar illustrations and alternating `#FFFFFF`/`#F5F5F7` split stories.
3. **Exposed Swiss / Brutalist Lattice** *(Education / Type / Creative Tech)*: Open `50%` left whitespace counterbalancing a dense ruled syllabus or `2px`-bordered index.
4. **Monumental Edge-to-Edge Anchor + Numbered Polarity Chapters** *(Architecture / Lore / Editorial)*: Full-bleed hero anchored by edge-to-edge wordmark, flipping light/dark across numbered chapters (`01 / 10`).
5. **80% Open-Air Corner Copy + Sculptural Focal Visual** *(Biotech / Deep Tech)*: Tight corner headline leaving `~80%` calm breathing space around one centerpiece graphic.
6. **Modest Headline + 50/50 Tactile Still-Life Split** *(Minimal E-Commerce)*: Deliberately understated H1 (`2–4` words) letting physical product photography carry all the scale.
7. **Dark-to-Light Polarity Statement** *(Brand Agency / Archive)*: Pure ink opening statement flipping cleanly to crisp paper case-study splits with category pills.
8. **Tactile Analog-Meets-Product + Story Tabs** *(Indie Mobile / Heritage)*: Physical paper/polaroid textures paired with interactive product tabs or desktop-to-mobile QR handoff.

---

## 6. Copywriting, Reinvented Sections & Viewport Safety

- **Hero Copy Budget**: `2–9` word H1 using concrete sensory or measurable language (*"Homes where the loudest thing is the rain"*, *"Read exactly what's sent"*), `0–20` word subhead, max `2` CTAs (skip mini-stat strips beneath hero CTAs when clean whitespace/artwork carries the fold). Modulate weight or italicize 1–2 payoff words for editorial cadence.
- **Section Copy & Eyebrow Restraint**: Cap pill eyebrows across the **entire landing page to `1–2` max** (never put an eyebrow tag above every `<h2>`). Keep section copy to `4–7` word `<h2>` + `15–25` word plain-language body + `1` CTA. **At least 55% of each feature section must be visual graphics/UI and whitespace.**
- **Borderless Bento & No Widget Bloat**: Default consumer bento tiles to **borderless `#F5F5F7`/`#F7F8FB` surfaces (`border: 0`)** with `<= 12` bordered boxes page-wide. Never cram interactive `<input type="range">` sliders, toggle-switch lists, JS countdown widgets, raw `<table>` leaderboards, or inline `<form>` radio surveys into marketing sections—place signup forms inside a clean `<dialog>` modal.
- **Reinvent Standard Patterns**: Prefer hairline telemetry tables over KPI card boxes, two-sided chat-thread FAQs over dry accordions for conversational brands, and desktop-to-iPhone QR handoff for mobile utilities.
- **Browser & Grid Guardrails**: Wrap flexible CSS Grid tracks with `minmax(0, 1fr)` so large display type never forces overflow; keep `header`/`nav` sticky/fixed backgrounds opaque or scrim-blurred; keep all interactive controls `>= 24×24px` (`44×44px` primary); verify full-page screenshots (`--full-page`) at `1440px`, `768px`, and `390px` with `audit-browser.mjs`.
