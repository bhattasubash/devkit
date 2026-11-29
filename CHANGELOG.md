# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased] - 2026-11-29

### Added
- **Domain-First Visual Style Gallery (`anti-slop-design/references/style-gallery/`)**: Added 5 visual reference previews + `README.md` mapping business domains (`fintech`, `B2B SaaS`, `social`, `healthcare`, `real estate`, `agencies`, `EdTech`, `travel`) so UI intake asks business + website purpose first, searches `database/` first, and presents only best-suited style options.
- **Monterey E-Wallet Blueprint (`anti-slop-design/database/fintech-banking.md`)**: Added **Variant C — Crisp White + Staggered Pastel Bento E-Wallet** with crisp `#FFFFFF` canvas, pastel lilac/lime/ice-sky stages, dark obsidian anchors, tilted card + chart hero, and asymmetric trial row.

### Changed
- **Eliminated Warm-Paper Default Bias**: Updated `anti-patterns.md`, `design-tokens.md`, `art-direction-and-assets.md`, `review-prompt.md`, `INDEX.md`, `bento-card-architecture.md`, `social-collaboration-saas.md`, and `b2b-crm-productivity-saas.md` to default light UIs to crisp `#FFFFFF` / `#F7F8FB` instead of beige/cream paper, plus added 1:1 asset-role matching, `:root` SVG fill tokenization, overlay clearance review checks, and stateful icon-button label targeting (`component-states.md`).
- **Linter Precision (`lint-design.mjs`)**: Scoped `REPEATED_ICON_CARD_GRID` class matching away from hyphenated BEM classes (`.wallet-card-object`, `.card-holder-name`) with regression test in `lint-design.test.mjs`.

## [1.1.1] - 2026-11-25

### Added
- **Zero-Dependency Browser & Viewport Auditor (`shared/scripts/audit-browser.mjs`)**: Drives local Chrome/Chromium/Edge via CDP over Node `WebSocket` across `1440px`, `768px`, and `390px` viewports to catch `HORIZONTAL_OVERFLOW`, `CLIPPED_OR_OFFSCREEN`, `BROKEN_IMAGE`, `TOUCH_TARGET_TOO_SMALL` (`< 24×24px`), `HERO_H1_NOT_VISIBLE`, `TRANSPARENT_HEADER_COLLISION`, `COMPUTED_LOW_CONTRAST`, and `SVG_LABEL_COLLISION`, with `--screenshots` PNG capture (`shared/scripts/tests/audit-browser.test.mjs`).
- **Motion, Color, Slop & UX Expansions**:
  - `anti-slop-design/references/motion-rules.md` (asymmetric enter/exit timing, `scale(0.92–0.97)` pops, compositor-only rules, stagger caps, context lenses) and `anti-slop-design/references/action-modes.md` (`polish`, `extract`, `clarify`, `quieter`, `bolder`).
  - `anti-slop-design/database/saas-app-workspace.md` (`Product / Cockpit Mode` blueprint) + optional `web-best-practices/references/ai-product-ux.md`.
  - Extended `lint-design.mjs` with `LAYOUT_PROPERTY_TRANSITION`, `SCALE_ZERO_START`, `GRADIENT_TEXT_SLOP`, `AMBIENT_GLOW_ORB`, `NESTED_CARD_SLOP`, `SVG_HEIGHT_AUTO`, `RAW_SCROLL_LISTENER`, and un-tokenized `oklch()`/`oklab()`/`color-mix()` detection.
- **Design Database (`anti-slop-design/database/`, 12 files)**:
  - Category index (`INDEX.md`) routing SaaS, agency, fintech, EdTech, healthcare, real estate, travel, UI vignette, and modular bento requests.
  - Domain blueprints: `b2b-crm-productivity-saas.md`, `social-collaboration-saas.md`, `creative-digital-agency.md`, `fintech-banking.md`, `education-edtech.md`, `healthcare-wellness.md`, `real-estate-proptech.md`, and `travel-hospitality.md`.
  - Component blueprints: `dashboard-ui-vignettes.md` (6 mini-UI window recipes + framing rules) and `bento-card-architecture.md` (exact 12-column row ratios, `20–24px` / `12–16px` nested radii, `24–28px` padding, whisper `1px` hairlines, copy ceiling, and 6 card interior archetypes distilled from 16 card-design training screens).
- **Art-Direction & Asset-First Reference (`anti-slop-design/references/art-direction-and-assets.md`)**: Pre-build **Brand vs. Product** mode, **Variance / Motion / Density** dials, 7 hero archetypes, inline voice modulation, 5-part style-locked asset prompt formula, and **Ink + Paper + Stages + Spots** token model.
- **Token & Anti-Pattern Guides (`design-tokens.md`, `anti-patterns.md`, `review-prompt.md`)**: Codified OKLCH tinted neutrals, fluid `clamp()` display type, `minmax(0, 1fr)` grid safety, sticky header scrims, asymmetric motion tokens, and live viewport review checks.
- **Linter Rules & Unit Tests (`anti-slop-design/scripts/lint-design.mjs`, `lint-design.test.mjs`)**: Added `TEXT_WALL_CARD` detection for prose-heavy cards lacking visual primitives and updated `AI_DEFAULT_FONT` to validate `:root` `--font-*` tokenization (bringing `node --test` to `91` passing tests).
- **Before & After Visual Showcase (`README.md`, `docs/assets/`)**: Embedded ZoomSphere and Plumb before/after home hero screenshots and documented test suites and benchmark clears.

### Changed
- **Skill Intake Routing (`SKILL.md`, `anti-slop-design/SKILL.md`)**: Integrated design database lookup, asset-first workflow, and bento card interior discipline into pre-build intake while staying under the 100-line `SKILL.md` budget.
- **Token & Anti-Pattern Guides (`design-tokens.md`, `anti-patterns.md`)**: Codified Ink/Paper/Stage/Spot tokens, whisper `1px` hairlines vs. nested wireframe boxes, exact bento spacing/radii, and interior card craft rules.

## [1.1.1] - 2026-11-25

### Added
- **Launch Audit ([`docs/LAUNCH-AUDIT.md`](docs/LAUNCH-AUDIT.md))**: Reproduced and cataloged unverified claims, missing npm publication, isolated skill path failures, and missing repository hygiene files.
- **Line-Drift Tolerance in `verify-findings.mjs`**: Supports a $\pm 3$ line tolerance window to accommodate minor offset shifts without breaking verification, while preserving quote assertions.
- **Diagnostic Hints (`suggested_line`)**: When a cited quote falls outside the tolerance window, `verify-findings.mjs` scans the file and returns `suggested_line` in its failure payload.
- **Ephemeral Test Artifact Filtering in `check-scope.mjs`**: Automatically ignores runtime test side-effects (`.pytest_cache`, `__pycache__`, `*.db-journal`, `*.sqlite-journal`, `*.tmp`, `coverage`) and adds support for custom `ignored_files` / `ignore_patterns` in `scope.json`.

### Changed
- **Honest Status & Verified Install Instructions in `README.md`**: Replaced unbacked benchmark claims with a `Status and Limits` section documenting `49` passing unit tests (`node --test`), pattern/regex scanner behavior (`heuristic` mode for JSX/TSX), zero CLI network calls, unmeasured status in `evals/README.md`, and locally verified `node ./devkit/bin/devkit.mjs init` usage.
- **Clarified Historical `[1.1.0]` Claims (without rewriting `[1.1.0]` history)**: `@bhattasubash/devkit` is not published on npm yet, scanners use regex/line matching rather than full deterministic or AST parsing, and the `evals/README.md` matrix currently contains `"not measured yet"` across all entries.

### Removed
- Removed unsupported benchmark claims, unverified metrics and test counts, unbacked repository receipts and project names, `"AST"` validation claims, unverified timing claims, unverified results-reporting labels, and unpublished npm `npx` install commands from `README.md` and unreleased changelog notes.

## [1.1.0] - 2026-11-24

### Added
- **One-Line CLI Installer (`bin/devkit.mjs` & `package.json`)**: Zero-dependency `npx @bhattasubash/devkit init` CLI installer that auto-detects `.cursor`, `.claude`, `.codex`, or `.agent` directories and scaffolds skills and the `.devkit/` directory in milliseconds.
- **Root Router Skill (`SKILL.md`)**: Orchestrates full-workspace audits sequentially across `security-audit`, `web-best-practices`, `anti-slop-design`, and `seo-audit` with unified state management and scope locks.
- **Shared Enforcement Tooling (`shared/scripts/`)**:
  - `devkit-state.mjs` & `state.template.json`: Phase state machine requiring non-empty evidence and explicit `approved_by_user` confirmation before advancing.
  - `verify-findings.mjs`: Strict grounded finding validator enforcing exact file existence, line bounds, whitespace-normalized line content quotes, and valid severities.
  - `check-scope.mjs`: Git diff and untracked file validator comparing changes against `.devkit/scope.json` with dependency modification protections.
  - `severity.md`: Exposure $\times$ Impact vulnerability scoring system preventing dev-only dependencies from scoring above Medium.
- **Deterministic Scanners**:
  - `anti-slop-design/scripts/lint-design.mjs`: Flags literal CSS colors, `transition: all`, root `overflow-x: hidden`, `width: 100vw`, un-paired outline removals, missing `prefers-reduced-motion`, and accessible button violations on `div` elements with click handlers.
  - `web-best-practices/scripts/check-html.mjs`: Detects missing lang, missing viewport meta, non-standard meta description lengths, multiple `<h1>` elements, unlabeled `<input>` fields, missing image alt/dimension tags, and `<a href="#">` dead links.
  - `seo-audit/scripts/check-seo-files.mjs`: Validates `robots.txt` Sitemap directives, checks `sitemap.xml` for fragments (#) and host consistency, validates canonical tags, Open Graph tags, JSON-LD schemas, and detects client-only SPA empty containers.
- **Targeted Fix Recipes (`references/fix-recipes.md`)**:
  - Actionable before/after code recipes ($\le 150$ lines each) across all 4 skills covering native dialogs, accessible buttons, hosting config headers, React SPA prerendering, fragment-free sitemaps, AI crawler consent, grounded schema markup, and environment fallbacks.
- **Evaluation Suite (`evals/`)**:
  - Four evaluation fixtures: `vuln-app`, `slop-site`, `seo-spa`, and `clean-site`.
  - `expected.json`: Complete catalog of planted issues with exact lines, quotes, and severities.
  - `prompts.md`: 20 benchmark prompts with standardized 6-point compliance checklists.
  - `grade.mjs`: Zero-dependency automated evaluation grader reporting precision, recall, scope violations, banned phrases, and missing report sections.
  - `selftest/`: Handwritten good and bad benchmark samples to verify grader discrimination.
  - `README.md`: Evaluation execution guide and empirical model performance matrix.

### Changed
- **`security-audit/scripts/check-secrets.mjs` Hardening**:
  - Added lookaround boundaries `(?<![\w-])` / `(?![\w-])` to secret regexes, eliminating false positives on slugs and CSS class names like `task-management-dashboard-component-wrapper`.
  - Added detection for hardcoded fallback secrets in `process.env.KEY || "literal"`.
  - Reclassified git-ignored `.env` files to `local_only_notes` instead of committed secrets.
  - Classified public-by-design keys (`Supabase anon JWT`, `Stripe pk_`, `Firebase Web API Key`) as severity `"info"` with decoded JWT role validation.
  - Replaced `execSync` shell commands with `execFileSync` and argument arrays, preventing shell injection vulnerabilities.
  - Added `--help` CLI documentation, JSON output formatting, and standardized exit codes.
- **Skill Specifications (`SKILL.md`)**:
  - Standardized all skill specifications to $\le 100$ lines in a strict 8-section layout (Purpose, Modes, Procedure, Evidence rules, Scope lock, Output files, Final report template, Safety).
  - Standardized gate approval text to exact required stop block.
  - Relocated audit reports from root `SECURITY.md` to `.devkit/reports/`.
  - Prohibited unsubstantiated marketing phrases (`"all fixed"`, `"fully verified"`).

### Fixed
- Fixed shell injection risks in secret scanner script by replacing command string execution with argument arrays.
- Fixed improper failure of `git check-ignore` when evaluating directories outside the scanner's working copy.
- Fixed false-positive detection of public client API keys as critical vulnerabilities.
