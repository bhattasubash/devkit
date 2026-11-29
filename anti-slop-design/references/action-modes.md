# Surgical Action Modes (Refine Without Stealth Redesigns)

Use these targeted sub-workflows when asked to improve existing UI. Never rewrite layout architecture or strip working domain structure unless the mode explicitly authorizes structural changes.

---

## 1. `polish` — Craft & Alignment Sweep (Zero Layout Rewrite)
- **Use when**: The overall structure works, but spacing, contrast, states, or alignment look rough.
- **Rules**:
  1. Run `lint-design.mjs` and `audit-browser.mjs` (if available) first.
  2. Fix every token leak (`LITERAL_COLOR`, `AI_DEFAULT_FONT`), missing `:focus-visible`, `< 24px` touch target, `COMPUTED_LOW_CONTRAST`, `CLIPPED_OR_OFFSCREEN`, and missing interactive/data state (`references/component-states.md`).
  3. Tighten padding/gaps onto the `4px`/`8px` scale (`clamp()` display scale, `45–75ch` prose measure) and verify sticky/fixed header scrims never collide with scrolled headings.
  4. **Forbidden**: Changing hero archetype, renaming sections, or inventing new feature blocks.

## 2. `extract` — Tokenize Existing Styles
- **Use when**: A codebase has scattered `#hex`, `rgb()`, `oklch()`, literal font names, or inconsistent radii/spacing.
- **Rules**:
  1. Inventory all unique colors and font families across stylesheets.
  2. Consolidate into `:root` / `@theme` functional roles (`--color-paper`, `--color-ink`, `--color-stage-*`, `--color-spot-*`, `--font-heading`, `--font-body`, `--font-mono`, `--duration-enter`, `--duration-exit`, `--ease-out-quint`).
  3. Replace every external literal with `var(--...)` until `LITERAL_COLOR` and `AI_DEFAULT_FONT` exit `0`.

## 3. `clarify` — Copywriting & UX Microcopy Pass
- **Use when**: Headings sound like AI marketing fluff or buttons/empty/error states are vague.
- **Rules**:
  1. Strip banned clichés (`elevate`, `unleash`, `seamless`, `game-changing`, em-dash overload, `"It's not X, it's Y"`).
  2. Replace abstract pitches with concrete sensory or measurable facts (e.g., `"Homes where the loudest thing is the rain"` or `"Read exactly what's sent"`).
  3. Replace generic labels (`"Submit"`, `"Error"`, `"No data"`) with explicit action + recovery microcopy (`"Save changes"`, `"Could not load projects — Retry"`).
  4. Cut card body text to `<= 1` short line (`<= 12` words).

## 4. `quieter` — Visual Restraint Pass
- **Use when**: A page feels noisy, cluttered, over-badged, or heavy with shadows/glows/animations.
- **Rules**:
  1. Remove decorative badges/pills so at most `1` intentional marker pill remains per section.
  2. Flatten nested cards (`NESTED_CARD_SLOP`), remove ambient glow orbs (`AMBIENT_GLOW_ORB`), reduce borders to whisper `1px` hairlines (`6–8%` ink opacity), and replace decorative boxes with whitespace.
  3. Downgrade motion intensity to `Quiet` (`120–180ms` state transitions only).

## 5. `bolder` — Authority & Character Pass
- **Use when**: A page looks sterile, grey-on-white, timid, or indistinguishable from a wireframe.
- **Rules**:
  1. Introduce decisive tonal polarity (e.g., rich ink hero vs. warm tinted paper, or `Ink + Paper + 1 Signature Accent` instead of washed-out multi-grey).
  2. Sharpen typographic contrast: pair distinctive display serif/grotesque with inline italic pivot or weight modulation (`48–84px` fluid display vs. `12–14px` tabular mono metadata).
  3. Replace one plain text block with a real product vignette (`dashboard-ui-vignettes.md`) or bespoke image asset (`./assets/`).
