# Blueprint: Modular Bento Grids & Interior Card Architecture

**Source References Distilled (16 Card Design Training Screens)**: *GOODLUCA*, *nue* (RevOps Bento), *Credit/Benefits Bento*, *Givingli*, *B2B About Bento*, *magier* Blog Bento, *Interviews Bento*, *framicard*, *Travel/Notion Integration Bento*, *Apex* Sticky-Card Trio, *Profile UI Clean vs. Vibrant*, *Payment Showcase Kit*, *Mallik Dashboard Tiles*, *Product Card Trio*, *Refer & Earn*.

## 1. Exact Structural Measurements & Spacing Rhythm

| Property | Exact Token / Value | Rule |
|---|---|---|
| **Bento Container Max Width** | `1120px–1216px` (`70rem–76rem`) | Centered with `24px–32px` page gutter (`clamp(1rem, 2.5vw, 2rem)`). |
| **Bento Grid Gap** | `16px–20px` (`1rem–1.25rem`) | Fixed uniform gap across all columns and rows so cards align on a single modular lattice. |
| **Outer Card Radius** | `20px–24px` (`1.25rem–1.5rem`) | Generous squircle curvature for all primary bento & feature cards. |
| **Nested Inner Visual Radius** | `12px–16px` (`0.75rem–1rem`) | Follow nested radius math (`inner = outer - padding`), `8px–10px` for floating micro-cards/pills. |
| **Standard Card Padding** | `24px–28px` (`1.5rem–1.75rem`) | Use `20px–24px` for compact KPI/stat tiles; `0` on the cropped edge of full-bleed bottom/side visuals (`overflow: clip`). |
| **Copy-to-Visual Gap** | `20px–24px` (`1.25rem–1.5rem`) | Clear separation between the short text header and the visual centerpiece. |
| **Title-to-Subtitle Gap** | `6px–8px` (`0.375rem–0.5rem`) | Tight coupling between heading and single-line descriptor. |
| **Section Vertical Margin** | `64px–96px` (`4rem–6rem`) | Generous breathing space separating bento sections from hero, pricing, and FAQ. |

---

## 2. Proven 12-Column Bento Grid Proportions

Never stack identical 3-up text boxes. Alternate asymmetric track ratios across rows:

1. **Row Pattern A — Hero Asymmetric Pair (`7 + 5` or `8 + 4`)**: Wide featured workflow card paired with 1 compact spotlight or companion card (*GOODLUCA*, *magier*, *framicard*).
2. **Row Pattern B — Varied Trio (`4 + 4 + 4` or `3 + 6 + 3`)**: Three equal-height cards where **each card uses a distinct surface color and distinct visual interior** (e.g., stacked tilted tiles, ring progress meters, corner badge) (*GOODLUCA* row 2, *Mallik*, *Product Card*).
3. **Row Pattern C — Tall Span + Stacked Pair (`4 [row-span-2] + 8 / [4 + 4]`)**: One tall vertical showcase spanning 2 rows next to 1 wide horizontal card above two square stat/tool cards (*Givingli*, *nue*, *B2B Benefits*).
4. **Row Pattern D — Complementary Split (`6 + 6` or `7 + 5`)**: Two wide horizontal cards closing the grid—one containing an interactive/data preview and one displaying clean photography or editorial proof (*Travel/Notion*, *framicard*).

---

## 3. Surface, Color & Border Philosophy (No Wireframe Clutter)

1. **Borderless Soft Surfaces First (`0px` Outer Card Borders)**: Style bento cards directly with soft neutral/pastel fills (`#F5F5F7` signature *Detach* consumer grey, `#F7F8FB` cool whisper, `#DDF1FD` ice sky, `#D9C2FA` lilac, `#EFFA7A` lime-butter, `#FCEBF4` blush, `#E6F7ED` mint) on a crisp `#FFFFFF` canvas with **`border: 0`**. Never wrap bento cards inside `1.5px–2px` black wireframe boxes containing more bordered white boxes!
2. **Dark / Saturated Focal Anchor (`0–1` per Grid)**: Invert at most `1` focal card into deep ink (`#10152B`) or saturated brand accent (`#4F46E5`) only when data contrast calls for it (*nue*, *Mallik*). Calm consumer apps (*Detach*) keep all 5 bento cards on unified soft `#F5F5F7` while **illustrations and tilted mini-cards inside** supply the color.
3. **Zero Nested Wireframe Boxes (`<= 12` Bordered Boxes Page-Wide)**: Keep floating micro-cards inside a bento tile borderless (`border: 0`, `box-shadow: 0 6px 18px rgba(16, 21, 43, 0.06)`). Never stack 3 levels of bordered boxes (`card > panel > chip`), and cap full-border UI rules across an entire landing page so it never reads like a settings screen.
4. **45–55% Open Breathing Space**: Leave calm empty tinted surface around the text and visual focal point so the card reads in under 1 second.

---

## 4. Strict Interior Copy & Control Ceiling (No Interactive Widget Bloat)

- **Card Title**: `2–5` words (`1.25rem–1.5rem` / `20px–24px`, weight `600–700`, `-0.02em` tracking, line-height `1.2`, max 2 lines).
- **Card Subtext**: `0–1` short line (`<= 12` words, `0.875rem–0.9375rem` / `14px–15px`, muted ink, line-height `1.45`).
- **Prohibited Inside Marketing Bento Cards**:
  - Multi-sentence paragraphs, `•` bullet lists, nested 3-row pill clouds.
  - **Interactive form/dashboard bloat** (`<input type="range">` sliders, toggle-switch lists, JS countdown timers with 3 action buttons, raw HTML `<table>` leaderboards, or inline `<form>` radio surveys). Represent concepts visually using **tilted floating preview bars, illustrated spot badges (`<img>`), 3-tile angled decks, or clean avatar rows** (`border: 0`), and keep actual sign-up inputs inside a dedicated `<dialog>` modal!

---

## 5. Six Repeatable Card Interior Archetypes

Build every bento and template card from one of these 6 visual interior patterns:

1. **Edge-Cropped UI / Device Window (*GOODLUCA*, *Givingli*, *Travel*)**:
   - Place the concise title + 1 short line in the upper-left (`padding: 28px`).
   - Anchor 1 crisp floating white UI card/window (`border-radius: 14px`, soft neutral shadow `0 12px 30px rgba(16, 21, 43, 0.09)`) flush to the bottom or right edge (`overflow: clip` on outer card).
   - Optionally overlap 1 small tilted floating micro-card (`transform: rotate(-2deg)`) or circular badge for depth.
2. **Full-Bleed Chart / KPI Anchor (*nue*)**:
   - Top-left tiny label (`MRR`, `At-risk revenue`) + oversized tabular figure (`$30,480`) + single semantic delta pill (`+41%`, `+23%`).
   - Bottom 50–55% filled edge-to-edge (`margin: 0 -28px -28px`) with a smooth layered translucent SVG area wave or clean SVG arc/donut ring—zero border box around the chart.
3. **Tilted Floating Micro-Tiles / Progress Rings (*GOODLUCA*)**:
   - Calm tinted backdrop (`#F1F5FF` / `#F2EEFF`) holding `2–3` clean floating white micro-cards (`12px` radius, soft shadow, gently rotated `-3deg` / `2deg`) displaying circular SVG completion rings (`85%`, `68%`), stacked message previews, or 5-day chips.
4. **Split Editorial / Media Card (*Product Card*, *magier*)**:
   - Left 50%: Category pill + title + 1-line descriptor + circular `36px` arrow button (`↗` / `→`) pinned to bottom-left.
   - Right 50%: Clean rounded (`14px`) photography/illustration inset or vertically stacked dual image windows.
5. **Corner-Anchored Graphic / Geometric Accent (*Mallik*, *Navigate Your Home*)**:
   - Top-left: Small subtle icon (`20px`) + title + 1-line subtitle.
   - Bottom-left: Minimal `→` directional affordance.
   - Bottom-right: Clean geometric brand illustration or graphic silhouette bleeding gently to the bottom-right corner (`overflow: clip`).
6. **Minimalist Step / Action Card (*Refer & Earn*, *Profile UI*)**:
   - Top tinted header band (`12px` radius inside `20px` outer card) pairing headline with 1 graphic spot/avatar.
   - Body: `3` clean icon + single-line rows separated by quiet space (zero boxes around rows) + 1 clean bottom action bar or pill CTA.
