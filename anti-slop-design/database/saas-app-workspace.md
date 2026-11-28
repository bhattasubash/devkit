# Blueprint: Product App & Dense SaaS Workspace (`Product / Cockpit Mode`)

Use this blueprint whenever `Mode = Product` (dashboards, admin consoles, issue trackers, editors, CRMs, AI workspaces) or `Density = Cockpit`. Do **not** apply marketing landing-page hero illustrations, decorative pastel stages, or oversized editorial H1s to daily-use tools.

---

## 1. Visual Architecture & Density Rules
- **Container & Rails**: Full-bleed app shell (`100dvh` or fluid workspace grid) with collapsible/slim `220–248px` left rail, sticky `52–56px` top command/filter bar (`backdrop-filter` + solid/translucent scrim), and `minmax(0, 1fr)` main canvas so tables/panels never push horizontal scroll.
- **Hairline Structure Over Card Bloat**: Replace nested rounded-24px bento cards inside every panel with crisp `1px` structural dividers (`border-bottom`, `divide-y`), subtle tinted hover rows (`3–5%` ink tint), and max `2` surface elevation tiers (`canvas` + `panel`, plus `popover`).
- **Tinted Neutrals (OKLCH)**: Tint slate/neutral surfaces cleanly toward the workspace hue (`oklch(0.985 0.004 250)` light / `oklch(0.145 0.012 255)` dark) rather than flat `#ffffff` or `#000000` dead blacks.

---

## 2. Typography & Tabular Precision
- **Compact UI Scale**:
  - Workspace title / view header: `1.125rem–1.375rem` (`18–22px`, weight `600`, `-0.015em` tracking).
  - Section / table header: `0.75rem–0.8125rem` (`12–13px`, medium weight).
  - Primary body / table cells: `0.875rem` (`14px`, `1.45` line-height).
  - Keyboard shortcuts, IDs, timestamps, metrics: `--font-mono` with `font-variant-numeric: tabular-nums`.
- **Single Highlight Signal**: Reserve saturated brand hue strictly for the primary CTA (`New issue`, `Deploy`), active nav indicator, and focus rings (`:focus-visible`).

---

## 3. Dense Interaction & State Discipline
1. **Command & Keyboard Affordances**: Surface inline `<kbd>` hints (`⌘K`, `C`, `/`) on key actions; ensure full keyboard traversal across table rows, tabs, and filter pills.
2. **Data-First Rows**: Keep each row/card scannable in `< 0.5s`: status icon + short title + owner/date + single semantic pill. Never wrap multi-line prose inside dashboard cells.
3. **All 5 Data States Mandatory**: Skeleton row placeholders (no full-screen spinners), actionable Empty state (`"No open alerts — Create rule"`), inline Error with Retry, brief non-blocking Success toast (`2–3s`), and Stale indicator (`"Synced 4m ago"`).
4. **Crisp Motion (`Quiet` Lens)**: `120–160ms` hover/press, `scale(0.96)` -> `1` menu reveals (`150ms`), zero decorative scroll animations or stagger-spam on data rows.
5. **High-Value Patterns**: Right-aligned numeric columns (`tabular-nums`), sticky column headers in scrollable tables, inline filter bars replacing multi-step modal wizards, and explicit `>= 24×24px` (target `36–44px`) hit areas on icon buttons.
