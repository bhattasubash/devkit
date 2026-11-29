# Blueprint: Social Media, Collaboration & Creator SaaS

**Source References Distilled**: *ZoomSphere* (`Level Up Your Design_...`), *Buffer*, *Slite*, *Honk*, *Abode*.

## 1. Copywriting & Messaging DNA
- **Headline Formulas** (`3–8` words max):
  - *Team + Hashtag Differentiator*: `Empower Your Team with #Collaborative Social Media Management` (*ZoomSphere*)
  - *Universal Asset Reach*: `Your content, everywhere` (*Buffer*)
  - *Context + Quiet Outcomes*: `Where remote teams share knowledge and make decisions` (*Slite*)
  - *Possessive Parallelism / Blunt Utility*: `Your space / Your friends` (*Abode*) | `Real-time messaging.` (*Honk*)
- **Signature Keyword Emphasis (Pick 1)**:
  - **Yellow Marker Pill with Ink Stroke**: Wrap the key differentiator (`#Collaborative`) in `#F6DC6B` with `1.5px solid #141414` border and `8px` radius (*ZoomSphere*).
  - **Hand-Drawn Organic Ink Underline**: SVG squiggle beneath the target audience phrase (`remote teams`) (*Slite*).
  - **Two-Tone Line Split**: Line 1 in charcoal ink, Line 2 in primary brand color (*Abode*).
- **Subhead & Copy Budget**:
  - Hero subhead: `0–20` words. State what consolidates in one place (*Buffer*: 12 words; *ZoomSphere*: 20 words; *Slite*: 0 words, letting an inline activity toast carry proof).
  - Feature blocks: `15–25` words max (`#Hashtag Pill` or eyebrow → short 4–7 word `<h2>` → 2 sentences → 1 pill button). Never dump feature bullet walls when a visual UI stage can show the workflow.
- **CTA Pairs**:
  - Solid dark ink (`#141414`) or brand fill pill (`Start a free trial`, `Get started now`) + crisp `1.5px` ink-outlined secondary pill (`Book a live demo`, `Book a demo`).

## 2. Color Palette System ("Ink + Crisp Paper + Pastel Stages + Spot Characters")

Use `:root` tokens structured into 4 clear roles:
- **Ink**: `--color-ink: #141414` (headlines, crisp `1.5px–2px` outlines, primary button), `--color-ink-muted: #525560` (subheads/body).
- **Paper & Canvas**: `--color-canvas: #FFFFFF` (crisp hero/page base) and `--color-surface-subtle: #F7F8FB` (trust/footer bands; opt-in warm editorial tint only if explicitly requested by the user).
- **Pastel Section Stages** (full-width rounded containers `border-radius: 24px` behind feature vignettes):
  - `--stage-lilac: #C48BFF` / `#D4C5F9` (Workspaces / Publish)
  - `--stage-blush: #FCEBF4` / `#FFC5BA` (Workflow / Create)
  - `--stage-butter: #FDF2CA` / `#FCE2AE` (Chat / Collaborate)
  - `--stage-mint: #DBF3E4` / `#B0F287` (Engage / Community)
  - `--stage-sky: #BEE1F8` (Analytics)
- **Vibrant Spot Colors** (strictly inside SVG character illustrations, keyword marker pills, & status tags):
  - `--spot-yellow: #F6DC6B`, `--spot-coral: #F25F4C`, `--spot-cyan: #36C2F5`, `--spot-violet: #9B5DE5`.

## 3. Typography & Vibe Matching
- **Playful Collaborative SaaS** (*ZoomSphere*, *Buffer*, *Honk*): Friendly circular/geometric sans (`Plus Jakarta Sans`, `Outfit`, or `Bricolage Grotesque`) — `700` tight-tracked (`-0.025em`) centered hero headline (`44–64px`), `600` feature titles (`28–36px`), `400` short body (`15–16px`).
- **Calm Workspace / Docs** (*Slite*): Humanist geometric sans (`Instrument Sans` or `DM Sans`) at `600` (`44–56px`) with generous whitespace and zero drop-shadow fluff.

## 4. Custom Graphics & Asset Pipeline (Generate Assets First)
1. **Pre-Generated Hero Spot Art (via `image-generator`, embedded via `<img>`)**:
   - Surround a centered hero headline with **4 distinct editorial illustrated spot badges** saved first to `./assets/` (`hero-spot-coral.png`, `hero-spot-cyan.png`, `hero-spot-yellow.png`, `hero-spot-violet.png`) on flat `#F6F3EA` paper matching `--color-paper-warm`, drawn in cohesive bold `#141414` black ink linework with flat spot fills. Never hand-code SVG circle/triangle character doodles in HTML.
   - Hide or tuck cleanly below `< 768px` so mobile H1 keeps generous breathing room.
2. **Diagonal Horizon + Bridging Hero UI Window With Generated Thumbnails**:
   - Cut the warm cream hero background diagonally into crisp `#FFFFFF` below (`clip-path: polygon(...)`).
   - Anchor a wide **`1.5px–2px` ink-bordered product UI window** across the diagonal seam containing a weekly calendar with **generated illustration/photo thumbnails (`<img>`)** and a right-side **generated Instagram 9-grid pastel feed collage**.
3. **Pastel Stage + Frame-Breaking Mini-UI Vignettes**:
   - Alternate asymmetric `50/50` splits and wide pastel solution bands (`#C48BFF`, `#FCEBF4`, `#FDF2CA`).
   - Populate `Client 2` workspace preview and Workflow Kanban columns with **generated character portrait & editorial studio photos (`<img>`)**, plus 1–2 floating badges/toolbars breaking the container edge.
4. **Trust Anchor Strip**:
   - Place a calm monochrome/grayscale row of `5–7` client/partner marks directly between the first feature split and deeper solutions.

## 5. Adaptation Guide (When Building for a User)
- **If the user is an Agency (like ZoomSphere agency) vs SaaS**:
  - Keep the exact *ZoomSphere* visual language (cream-to-white diagonal split, `#Collaborative` or `#Weekly` yellow marker pill, 4 geometric SVG creator characters, ink-bordered weekly production calendar + Instagram feed grid, lilac `Client Workspaces` stage, blush `Approval Workflow` Kanban stage, butter `Client Strategy Chat` stage with floating toolbar), **and rewrite every label and UI card** to show agency deliverables (e.g., `Client 2 — Reels Slate`, `Hook Review`, `48h Edit SLA`, `Book a discovery call`) without inventing fake client counts!
- **For non-social collaboration tools (wikis, messaging, calendars)**:
  - Swap the calendar grid inside the hero window for the user's signature canvas (doc feed + live toast for wikis, live typing bubbles for chat, weekly planner for productivity).
