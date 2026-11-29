# AI-Generated Design Anti-Patterns

Walk every table during the **Audit** phase. For each pattern found, record: file and line (or screen area), the specific "do instead" action, and severity (Floor = must fix, Reflex = fix unless you have a stated reason, Finish = craft detail, never blocks ship).

---

## Colour and Surfaces

| Pattern to Avoid | What to Do Instead | When It's Acceptable | Severity |
|-----------------|-------------------|---------------------|----------|
| Harsh or decorative gradients, gradient backgrounds | One flat crisp surface (`#ffffff` or `#f7f8fb`) or a single intentional luminous hero stage. | A gradient that carries meaning: a data scale, a brand signature, or a deliberate design decision documented in `DESIGN.md`. | Reflex |
| Warm beige/parchment off-white paper (`#f6f4ef`, `#f6f3ea`, `#f7f0e6`) used as default SaaS/fintech canvas | Crisp pure white (`#ffffff`) paired with cool whisper surfaces (`#f7f8fb`) and vibrant pastel/dark bento stages (`#d9c2fa`, `#ddf1fd`, `#effa7a`, `#18181d`). | Only when the user explicitly selects an editorial print style from `style-gallery/`. | Floor |
| Rainbow coloring, neon accents without purpose | Use **Ink + Paper + 2–4 Pastel Stage Tints + Spot Fills** from `:root` tokens. | Multi-color spots are intentional inside custom SVG illustrations and 1 hero keyword highlight, grounded by dark ink (`#141414`). | Reflex |
| Generic pastel palettes, the purple-and-black AI default | A palette derived from the matching `database/*.md` blueprint or the brand's real world. No default AI color schemes. | Never acceptable as a default. | Floor |
| Many color shades and opacities scattered through CSS | Declare Paper, Ink, Stage, and Semantic tokens cleanly inside `:root`. Zero un-tokenized literal `#hex`/`rgb()` scattered outside `:root`. | Never. All colors go through tokens. | Floor |
| Excessive drop shadows, liquid-glass/glassmorphism everywhere | Two shadow levels max (`--shadow-sm`, `--shadow-lg`). Glass effect on at most one element that earns it. | Glass on a single hero card when the brand is about transparency/openness. Document the reason. | Reflex |

---

## Typography

| Pattern to Avoid | What to Do Instead | When It's Acceptable | Severity |
|-----------------|-------------------|---------------------|----------|
| Inter, Geist, or Space Grotesk chosen by habit | Match font geometry to the brand vibe per `art-direction-and-assets.md` (`Plus Jakarta Sans`/`Outfit` for playful SaaS, `Instrument Serif` for editorial). Always tokenize in `:root`. | Intentional vibe-matched pairing declared in `:root`. | Reflex |
| Trending display fonts (Instrument Serif, etc.) | A type pairing drawn from your references or brand guidelines. | When the display font is a deliberate brand choice, not a trend follow. | Reflex |
| Excessive italics, negative kerning, mono font overuse | Italics for emphasis only. Mono only for code. Normal kerning. Each treatment has one job. | Mono as the primary face only for developer tools. | Reflex |
| ALL CAPS subtitles, eyebrow labels above every heading, tracked small caps | Sentence case or lowercase. Cap section eyebrows/pills to **at most `1–2` across the entire landing page** (e.g. hero badge + one transition question). Never stick an eyebrow pill above every `<h2>`. | `1–2` intentional tags where information hierarchy genuinely demands it. | Floor |
| Periods at the end of titles and headings | Titles without trailing periods. Apply consistently. | Never in titles. | Reflex |
| Em dashes (—) scattered through copy | Plain punctuation. Rewrite the sentence to not need an em dash. | One em dash per page max, in a deliberate aside. | Finish |

---

## Layout and Components

| Pattern to Avoid | What to Do Instead | When It's Acceptable | Severity |
|-----------------|-------------------|---------------------|----------|
| Three feature cards in a row as the default section | A layout built around the one thing the visitor must understand. Cards only for genuinely parallel items. | When showing 3 actual parallel items (pricing plans, team members, product variants). | Reflex |
| Generic bento grids | A grid shaped by your real content, not a template grid filled with content. | A data dashboard where bento layout serves information density. | Reflex |
| Standard 3-tier pricing section with Good/Better/Best | A price layout that follows your real plans, which may be one plan or two. | When you actually have 3 plans. But style it your way, not the AI default. | Reflex |
| Borders and dividers around everything | Space and alignment to group related items. A border only to separate genuinely distinct regions. | A data table where borders aid readability. | Reflex |
| Tags, pills, and badges on every item | Plain labels for clutter, or **1 intentional marker pill** (`#Collaborative`) per section/hero for hierarchy. | Functional status chips inside UI vignettes or 1 signature keyword/section tag. | Reflex |
| Excessive soft corner radii, squircles on everything | Use consistent scale tokens (`--radius-sm`, `--radius-md`, `--radius-lg`, or `9999px` pill CTAs paired with crisp ink outlines). | Apply consistently across siblings. | Reflex |
| Generic empty wireframes, text-and-card walls, or coded SVG doodle illustrations | Generate real image assets FIRST (`./assets/*.png|webp`) via `image-generator`, then embed into **Art-Directed Mini-UI Vignettes** inside colored stages. Reserve inline `<svg>` strictly for tiny (`<= 24px`) UI icons. | Never ship text-and-card walls or coded geometric SVG fake characters/photos. | Floor |
| Text-wall interior cards (`>= 3` stacked prose/bullet lines inside UI, blueprint, or pricing cards with no visual graphics) | Cut interior prose by 50%. Replace text lines with tinted inner sub-bands, mini charts/waveforms, multi-day pill grids, capacity meters, color-coded chips, and `<img>` thumbnails. | Long-form legal or FAQ prose disclosures. | Floor |
| Heavy wireframe borders on every nested box/pill inside cards (`border:` everywhere) | Default bento and feature cards to **borderless soft fills** (`#F5F5F7`, `#F7F8FB`, pastel stages) with `0px` outer card border (`<= 12` bordered boxes total). Reserve `1.5px` ink outlines + offset drop shadows for **1–2 signature CTAs** (`*Detach*`). | Explicit 3:1 control borders on form inputs and primary outline/tactile CTAs. | Floor |
| Marketing widget bloat (`<input type="range">`, toggle lists, countdown timers, raw `<table>` leaderboards, `<form>` radio grids inside bento/landing grids) | Tell the story with **custom generated art (`<img>`), tilted floating graphic chips, and edge-cropped pastel mini-cards**. Move signup forms into a clean `<dialog>` modal. | Real interactive SaaS app workspaces (`Product / Cockpit Mode` only). | Floor |
| Template cloning (*ZoomSphere*'s `#Hashtag` yellow bordered H1 box + 4 corner doodles + fake calendar pasted onto unrelated domains) | Match hero archetype, signature emphasis, and illustration world to the actual brand domain (`database/INDEX.md`). | Only for authentic social/collaboration scheduler SaaS matching *ZoomSphere*. | Floor |

---

## Decoration and Motion

| Pattern to Avoid | What to Do Instead | When It's Acceptable | Severity |
|-----------------|-------------------|---------------------|----------|
| Lucide/Heroicons/FontAwesome icon on every list item and heading | Icons only where they speed recognition (navigation, status indicators). One icon set, one stroke weight. | Navigation items and status indicators. Max ~8 icons on a landing page. | Reflex |
| Sparkle (✨) icons, unnecessary emoji as decoration | Remove them. Use real imagery or nothing. | A chat/messaging UI where emoji are content. | Reflex |
| Radial orbs, dot-grid backgrounds, dithering, ASCII art | Real photography, real product screenshots, or clean empty space. | Dot-grid only on a design/creative tool where the grid is the product. | Reflex |
| Terminal-window aesthetics, code breadcrumbs on non-dev pages | Only for developer tools where a terminal IS the product. | Dev tool landing pages, CLI documentation. | Reflex |
| Excessive hover animations, animated arrows, parallax everywhere | Short purposeful motion per `references/motion-rules.md`: `200–280ms` enters, `140–180ms` exits, `transform` & `opacity` only, no `scale(0)` starts. Respect `prefers-reduced-motion`. | An interactive showcase or portfolio where motion IS the content. Document the intent. | Floor |
| Un-scrimmed transparent fixed/sticky headers overlapping scrolled headings | Give sticky/fixed headers an opaque or frosted backdrop scrim (`backdrop-filter` + tinted canvas fill) and `scroll-padding-top`. | Never collide nav links over readable body/display text. | Floor |
| Multi-second forced preloaders, hidden initial hero text, or stacked blocking modals | Render Hero `<h1>`, primary CTA, and nav visibly on first paint (`opacity: 1`). Never ambush active reading with popups. | Never acceptable to block initial paint or stack modals. | Floor |
| White/pale text over bright gradient highlights or dimmed scroll-reveal text `< 4.5:1` | Enforce WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` large) with scrims or ink polarity switches verified by `audit-browser.mjs`. | Never drop below AA contrast on readable text. | Floor |
| Desktop-only viewport lockouts (`"Designed for desktop only"`) | Collapse complex multi-column spans cleanly across `1440px`, `768px`, and `390px` using `minmax(0, 1fr)` grid tracks. | Never block mobile/tablet visitors. | Floor |

---

## Content and Trust

| Pattern to Avoid | What to Do Instead | When It's Acceptable | Severity |
|-----------------|-------------------|---------------------|----------|
| Fake testimonials, invented logos, made-up metrics ("10,000+ users") | Real testimonials with real names and permission, or leave the section out. Never invent numbers. | Never. | Floor |
| "It's not X, it's Y" or other formulaic AI copywriting | Say the plain thing once, in specific words about your specific product. | Never. | Reflex |
| Section numbering and checkmark (✓) bullets everywhere | Numbers only for real sequences (steps, rankings). Bullets for unordered lists. No decorative checkmarks. | A how-to guide with actual sequential steps. | Finish |
| Generic mockups, placeholder screenshots | Real product screenshots, real demos, or leave blank with a slot for the user to fill. | A pre-launch page where the product isn't built yet — use a clear placeholder labeled "screenshot goes here". | Reflex |
| Missing loading states, no empty/error states | Skeleton loaders for async content. Empty states with explanation + next action. Error states with plain-language message + recovery. | Never acceptable to omit. Load `references/component-states.md` for the full checklist. | Floor |

---

## React / TSX & Tailwind Code Tells

| Pattern to Avoid | What to Do Instead | When It's Acceptable | Severity |
|-----------------|-------------------|---------------------|----------|
| Arbitrary spacing/radius values (`p-[13px]`, `rounded-[22px]`) | Use theme scale tokens (`p-4`, `gap-6`, `rounded-md`). | Never for layout spacing; document if aligning to a third-party widget. | Reflex |
| `!important` utility overrides outside reduced-motion resets | Fix selector order or component variant styling cleanly. | Only inside `@media (prefers-reduced-motion: reduce)` safety resets. | Reflex |
| Purple/indigo/pink default gradients (`from-purple-500 ... to-indigo-500`) or gradient-clipped hero text | Use flat surface tokens or high-contrast solid ink / single intentional italic or signal color pivot. | Only when documented as an intentional brand signature. | Floor |
| Ambient glowing blur blobs (`rounded-full blur-3xl`), `scale-0` start states, nested `.card` inside `.card`, or layout transitions (`width`/`height`/`padding`) | Remove decorative glow blobs; start overlays at `scale(0.92–0.97)`; flatten nested cards to hairlines/tinted bands; transition `transform`/`opacity` only. | Never. | Floor |
| Cliché copy in headings ("Elevate your game", "Unleash the power", "Seamless AI") | State the concrete sensory/technical claim or numeric constraint (`"Homes where the loudest thing is the rain"`, `"Read exactly what's sent"`). | Never. | Reflex |
