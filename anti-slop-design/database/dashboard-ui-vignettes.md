# Blueprint: Product & Dashboard UI Vignettes (For Landing Pages)

**Source References Distilled**: 9 standalone UI screens (*Zentra*, *INVE*, *FindHome*, *EstateVista*, *Nova Residence*, *TimeFrame*, *Hireism*, *Jenny Wilson LMS*, *E-Commerce Store Ops*) + embedded landing-page product windows (*ZoomSphere*, *Buffer*, *Flowen*, *Focotech*, *Taskible*, *Slite*, *Travelwise*).

## Why This File Exists
Never represent a **software/SaaS dashboard** workflow on a landing page with empty wireframe boxes, generic stat cards full of `[X]`, or dull feature bullet lists.
**Important Scope Guardrail**: Only use dashboard UI vignettes when the user's product *actually IS* a SaaS workspace, CRM, analytics suite, or multi-pane web app. For **consumer mobile utilities (*Detach*), editorial learning communities (*Shape*), wellness brands, or creative agencies**, use **custom spot illustrations, tilted graphic cards, and borderless `#F5F5F7` bento art** instead—never force fake calendars, Kanban boards, `<input type="range">` sliders, or toggle forms onto non-dashboard brands!

---

## 1. Six High-Converting Mini-UI Vignette Patterns

1. **Weekly Calendar / Content Grid (*ZoomSphere*, *TimeFrame*)**:
   - Top control bar (`Global posts`, month/week switcher, view icons) + 4–5 day columns (`Mon`–`Thu`/`Fri`) + optional right-side `Instagram feed` preview grid.
   - Populate day slots with mini white cards carrying `1.5px` borders, **color-coded status pills** (`Approved` mint, `To review` coral, `Idea` yellow), **tiny illustrated or photo thumbnails**, and **assignee avatar chips**.
2. **3-Column Kanban / Approval Board (*ZoomSphere Workflow*, *Taskible*)**:
   - `Suggested ideas` → `Accepted ideas` → `In progress` columns inside a pastel blush/ice stage.
   - Each card has a tiny photo thumbnail, 1-line title, checkbox list, and one detached floating notification chip breaking out of the bottom edge.
3. **Live Chat + Floating Toolbar Vignette (*ZoomSphere Chat*, *Slite*)**:
   - Clean white thread card (`Strategy chat`) with 2 realistic user messages + timestamps + avatars, paired with a **pop-out group badge** (`Group chat · 58 members`) and a **detached floating formatting bar** (`B I U •••`) extending across the lower border.
4. **Analytics + Single Hero KPI Contrast (*Zentra*, *Store Ops*, *Flowen*, *Focotech*)**:
   - Invert ONE focal card in dark plum/indigo (`Portfolio Value $1,482,900` or `Total revenue $99,560`) alongside clean white neighbor tiles (`tabular-nums`, single `+12%` mint/coral pill) + 1 wide smooth area/bar chart (`Pipeline Activity`, `Cash flow`, `Weekly Streak`).
5. **Interactive Booking / Schedule Matrix (*Jenny Wilson LMS*, *FindHome*)**:
   - Left photo/profile + dark taxonomy chips (`Economics`, `Finance`) + right booking card (`$32/hr` or `$10,500/mo`) with a clean 30-min time-slot grid highlighting 1 selected slot in brand accent + cursor pointer.
6. **Split Map + Floating Detail Card (*FindHome*, *Zentra*, *INVE*)**:
   - Pastel cream/mint/lilac vector map background (`#FAF6E6` / `#F3EEFF`) with crisp price/house pins and one floating white detail popover card with thumbnail photo and primary CTA.

---

## 2. Framing Rules That Make Mini-UIs Pop (Not Look Flat)
- **Mount Inside a Colored Stage**: Never drop a white UI card directly onto a white section without a backdrop. Sit it inside a rounded pastel or saturated stage (`#C48BFF`, `#FCEBF4`, `#FDF2CA`, `#D4C5F9`, `#F3F4FA`, or grainy gradient square) with `24px–40px` stage padding, OR give the window a **frosted glass rim** (*Finseer*, *StellarSync*), OR a **crisp `1.5px–2px` dark ink bezel** (*ZoomSphere*, *Mixland*, *Slite*).
- **Break the Frame Once per Vignette**: Let 1 floating badge, chat toolbar, review card (`5.0 ★★★★★`), or status chip overlap the outer edge of the UI window (`transform: translate(...)`) for tangible depth.
- **Dissolve Bottom Crops Smoothly**: When a wide hero dashboard is cropped at the bottom edge of a hero, apply a soft vertical fade mask (`linear-gradient(to bottom, #000 68%, transparent)` or white overlay gradient like *Zelora*, *Travexa*) unless it sits cleanly on a hard section seam (*Finseer*).
- **Plausible Domain Data Only**: Use real-sounding domain labels, realistic numbers in `tabular-nums`, real-looking short names (`Alex Kim`, `Jane G.`), and zero `"Lorem ipsum"` or `123,456`.

---

## 3. Interior Card Craft — Cut Prose, Style With Color & Graphics
Mounting cards on colored pastel stages is only half the craft. **Never leave the interior of a card as plain text lines on a flat box, and never trap every inner pill inside heavy black wireframe outlines.** Follow [bento-card-architecture.md](bento-card-architecture.md):

1. **Cut Interior Text by 50%**: Limit card interior prose to `1` concise title (`2–5` words) and `0–1` scannable short line (`<= 12` words). Leave `45–55%` calm open breathing room inside the card.
2. **Style Cards Directly With Color & Soft Elevation**: Make the card itself the tinted pastel (`#F1F5FF`, `#F2EEFF`, `#FCEBF4`, `#FEF6D8`, `#E6F7ED`) or dark ink anchor (`#10152B`) with `20–24px` radius, `24–28px` padding, and whisper hairlines (`1px rgba(..., 0.07)`) or soft neutral shadows (`0 8px 24px rgba(..., 0.06)`).
3. **One Focal Visual Inside Each Card**:
   - **Edge-Cropped UI / Device Window**: Pin copy top-left; anchor 1 clean white UI card or stacked micro-tiles flush against the bottom/right edge (`overflow: clip`), with at most 1 overlapping tilted card (`-2deg`).
   - **Full-Bleed Charts & Rings**: Pair big tabular KPIs with a full-bleed translucent SVG area wave spanning the bottom edge or clean floating white circular SVG progress rings (`85%`, `68%`)—zero border boxes around charts.
   - **Split Editorial / Corner Art**: Pair left-aligned concise copy + `36px` circular arrow (`↗`) with a rounded `14px` media inset or bottom-right geometric artwork.
   - **Pricing & Step Cards**: Replace plain `•` text bullets with a clean thin capacity gauge (`4px–6px` track, zero heavy borders) and spacious icon-checked rows.
