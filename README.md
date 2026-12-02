# devkit

**Audits, edit boundaries, and post-edit verification for AI coding agents.**

devkit is an open-source, zero-dependency skill toolkit and CLI for coding agents. It bundles static scanners, a local Chromium viewport auditor, a shared workflow state machine, and pre-edit scope locks across four domains: security, web standards, UI design quality, and SEO/AEO.

Every finding, approved path, and verification check is stored under `.devkit/` on disk so results can be inspected after the session.

[![Test and Self-Scan](https://github.com/bhattasubash/devkit/actions/workflows/test.yml/badge.svg)](https://github.com/bhattasubash/devkit/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-2563EB.svg?style=flat-square)](LICENSE) [![Version: 1.1.2](https://img.shields.io/badge/version-1.1.2-4B5563.svg?style=flat-square)](CHANGELOG.md) [![Node >=18](https://img.shields.io/badge/node-%3E%3D18-4B5563.svg?style=flat-square)](package.json) [![Dependencies: 0](https://img.shields.io/badge/dependencies-0-4B5563.svg?style=flat-square)](package.json)

## Star History

<a href="https://www.star-history.com/?repos=bhattasubash%2Fdevkit&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=bhattasubash/devkit&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=bhattasubash/devkit&type=date&legend=top-left" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=bhattasubash/devkit&type=date&legend=top-left" />
 </picture>
</a>

> Status: deterministic scanner suites and unit tests pass locally and in CI; live LLM compliance runs in [evals/README.md](evals/README.md) are not yet measured.

## The problem

Coding agents often diagnose issues from skimmed files, cite line numbers that have drifted or never existed, edit files outside the requested task, and claim a fix succeeded without re-checking the repository. Markdown-only skill files describe what an agent should do, but nothing checks whether scanners ran or edits stayed within bounds. devkit pairs `SKILL.md` instructions with Node.js scripts that record findings, lock allowed file paths, pause for user approval, and check `git diff` and file lines before the final report is written.

## What devkit does

A root router ([`SKILL.md`](SKILL.md)) and four standalone domain skills share one state file (`.devkit/state.json`), one write boundary (`.devkit/scope.json`), and one findings ledger (`.devkit/reports/findings.json`). Scanners run before a fix plan is proposed. Execution stops until the user replies `approve`, and verification scripts check modified paths and cited quotes before completion.

### Workflow rules

| # | Rule | Enforcement |
|---|---|---|
| 1 | Scan before proposing edits | Domain scanners run first and write structured candidates to `.devkit/reports/findings.json`. |
| 2 | Ground every finding | [`verify-findings.mjs`](shared/scripts/verify-findings.mjs) checks that `file` exists, `line` is in range, and `quote` matches within `±3` lines. |
| 3 | Stop before changing source | [`devkit-state.mjs`](shared/scripts/devkit-state.mjs) blocks phase advancement without non-empty evidence and `approved_by_user`. |
| 4 | Lock edit and dependency scope | [`check-scope.mjs`](shared/scripts/check-scope.mjs) checks `git diff` and untracked files against `.devkit/scope.json`, with `allow_dependency_changes: false` by default. |
| 5 | Separate verified from unverified work | Final reports split outcomes into `Done`, `Not done`, `NOT VERIFIED`, and `Needs your decision`, and disallow unbacked phrases such as `"all fixed"`. |
| 6 | Bound severity by exposure | [`severity.md`](shared/severity.md) scores findings as `Exposure × Impact` (`1–5` integers) and caps dev-only dependencies at `medium`. |

Three execution modes adjust review depth while keeping the same gates: `lite` (at most 3 files per step), `standard` (default), and `full` (multi-tier threat checks, deep accessibility review, and multi-viewport browser checks).

## Installation and first use

devkit requires Node.js 18 or newer on Windows, macOS, or Linux, plus Git for post-edit scope checks. Live viewport audits (`audit-browser.mjs`) also use a local Chrome, Chromium, or Edge binary when available.

### Project install

Run `init` from the project root. The installer detects `.cursor`, `.claude`, `.codex`, `.agents`/`.agent`, `.gemini`/`.antigravity`, and `.windsurf` directories (falling back to `.agents/skills/devkit` when none exist), initializes `.devkit/`, and appends `.devkit/` to `.gitignore`:

```bash
npx @bhattasubash/devkit init --dry-run
npx @bhattasubash/devkit init
npx @bhattasubash/devkit check
```

Pass `--force` to update an existing skill installation.

### From GitHub or a local clone

```bash
npx github:bhattasubash/devkit init
```

```bash
git clone https://github.com/bhattasubash/devkit.git
node ./devkit/bin/devkit.mjs init
```

### Target agents and CLI options

By default, `init` installs both the root router (`devkit/`) and the four standalone domain folders alongside it. Pass `--agent` to restrict installation to specific directories (`cursor`, `claude`, `codex`, `agents`, `gemini`, `windsurf`, or `all`):

```bash
npx @bhattasubash/devkit init --agent claude,cursor --force
```

| Option | Behavior |
|---|---|
| `--agent <list>`, `-a` | Install into specific agent directories (comma-separated, or `all`). |
| `--global`, `-g` | Install under the user home directory (`~/`). |
| `--force`, `-f` | Overwrite existing skill directories and `.devkit/` templates. |
| `--no-flat` | Install only `devkit/` without sibling standalone skill folders. |
| `--dry-run` | Preview target operations without writing files. |
| `--cwd <path>` | Target a different project directory. |
| `--silent`, `-s` | Suppress the CLI banner and non-essential output. |

## How an audit runs

```mermaid
flowchart LR
  A[Scan codebase] --> B[Write findings and scope lock]
  B --> C{User replies approve?}
  C -->|Changes requested| B
  C -->|approve| D[Apply scoped edits]
  D --> E[Check quotes and git diff]
  E --> F{Checks pass?}
  F -->|Drift or out of scope| D
  F -->|Pass| G[Write audit report]
```

Invoke either the full router or a single domain skill from agent chat:

| Scope | Slash command | Report file |
|---|---|---|
| Full audit across all four domains | `/devkit` | `.devkit/reports/audit.md` |
| Security and secrets | `/security-audit` | `.devkit/reports/security.md` |
| Web standards and accessibility | `/web-best-practices` | `.devkit/reports/web.md` |
| UI design quality or new UI build | `/anti-slop-design` | `.devkit/reports/design.md` |
| Technical SEO and AEO | `/seo-audit` | `.devkit/reports/seo.md` |

Append `lite` or `full` to change scope depth (for example, `/security-audit full`). The default `.devkit/scope.json` sets `allow_dependency_changes: false`, so adding packages, editing lockfiles, or changing `robots.txt` crawler policies requires separate explicit confirmation.

## Domain skills and scanners

| Skill | Scripts | What it checks |
|---|---|---|
| [`security-audit`](security-audit/) | `check-secrets.mjs`, `check-code-vulns.mjs`, `check-headers.mjs` | Exposed keys and `.env` files, hardcoded env fallbacks, DOM XSS, command and SQL injection, path traversal, unverified `jwt.decode`, wildcard CORS with credentials, and HTTP security headers (with private-IP SSRF blocking). |
| [`web-best-practices`](web-best-practices/) | `check-html.mjs`, `audit-browser.mjs` | Missing `<title>`, viewport zoom locks, meta description bounds, `<h1>` count, landmark regions, unlabeled form controls, `<img>` dimensions and `alt`, dead `#` links, and multi-viewport DOM checks. |
| [`anti-slop-design`](anti-slop-design/) | `lint-design.mjs`, `audit-browser.mjs` | Literal colors outside `:root`/`@theme`, default AI gradients and fonts, layout-property transitions, `width: 100vw`, missing `:focus-visible` and `prefers-reduced-motion`, nested wireframe cards, eyebrow pill overload, and CDP viewport checks. |
| [`seo-audit`](seo-audit/) | `check-seo-files.mjs` | `robots.txt` `Sitemap:` directives, `sitemap.xml` URL and host validity, canonicals, Open Graph tags, `noindex`, JSON-LD schemas, empty SPA root containers, Next.js `'use client'` metadata exports, and `llms.txt`. |

Shared enforcement scripts in [`shared/scripts/`](shared/scripts/) (`devkit-state.mjs`, `verify-findings.mjs`, `check-scope.mjs`, `audit-browser.mjs`, and `state.template.json`) are synced into each standalone skill's `scripts/` directory via `scripts/sync-shared.mjs` so each skill works independently without referencing `shared/`.

### Running scanners directly

All scripts use Node.js built-ins only and support `--help`:

```bash
node security-audit/scripts/check-secrets.mjs .
node security-audit/scripts/check-code-vulns.mjs .
node security-audit/scripts/check-headers.mjs https://example.com

node web-best-practices/scripts/check-html.mjs .
node anti-slop-design/scripts/lint-design.mjs .
node seo-audit/scripts/check-seo-files.mjs .
node shared/scripts/audit-browser.mjs https://example.com --full-page
```

## Design blueprints and visual baselines

When generating new UI or rebuilding existing pages, `anti-slop-design` requires identifying the business domain and page goal first, consulting the 12 blueprints in [`anti-slop-design/database/`](anti-slop-design/database/INDEX.md) and [`anti-slop-design/references/style-gallery/`](anti-slop-design/references/style-gallery/README.md), and inspecting full-page screenshots across `1440px`, `768px`, and `390px` viewports with `audit-browser.mjs --full-page`.

The three examples below pair baseline generated pages with outputs built against their matched category blueprints:

### ZoomSphere (`social-collaboration-saas.md`)

| Baseline | Rebuilt (`03-playful-illustrated-stage`) |
|---|---|
| ![ZoomSphere baseline page](docs/assets/zerosphere-before.png) | ![ZoomSphere rebuilt with social-collaboration-saas blueprint](docs/assets/zerosphere-after.png) |

### Plumb (`b2b-crm-productivity-saas.md`)

| Baseline | Rebuilt (`02-blueprint-grid-saas`) |
|---|---|
| ![Plumb baseline page](docs/assets/plumb-before.png) | ![Plumb rebuilt with b2b-crm-productivity-saas blueprint](docs/assets/plumb-after.png) |

### Monterey (`fintech-banking.md`)

| Baseline | Rebuilt (`01-crisp-pastel-bento`) |
|---|---|
| ![Monterey baseline page](docs/assets/monterey-before.png) | ![Monterey rebuilt with fintech-banking blueprint](docs/assets/monterey-after.png) |

## Host integration and boundaries

`bin/devkit.mjs` installs plain `SKILL.md` files and helper scripts into each host agent's skill directory; it does not register host `PreToolUse` or `Stop` lifecycle hooks. The host agent executes the workflow by reading `SKILL.md` and running the bundled Node.js scripts (`devkit-state.mjs`, `check-scope.mjs`, `verify-findings.mjs`). Scope locks and state gates detect out-of-bounds edits and ungrounded quotes when those scripts are run; they do not provide operating-system containment or prevent an unconstrained agent from bypassing the workflow.

### Network and data behavior

- `bin/devkit.mjs`, `devkit-state.mjs`, `verify-findings.mjs`, `check-scope.mjs`, and all static file scanners (`check-secrets.mjs`, `check-code-vulns.mjs`, `check-html.mjs`, `lint-design.mjs`, `check-seo-files.mjs`) make zero network calls and collect no telemetry.
- `check-headers.mjs` sends HTTP `HEAD`/`GET` requests only to the URL supplied on the command line and blocks localhost, loopback, private IP ranges, and cloud metadata addresses before connecting.
- `audit-browser.mjs` connects to a local Chrome, Chromium, or Edge binary over localhost CDP.
- `evals/run-model-eval.mjs --run` calls model provider APIs only when explicitly invoked for live evaluations.

## Verification and evaluation status

### Local and CI checks

The repository checks run from the root with Node.js 18+:

```bash
node scripts/sync-shared.mjs --check
node --test
node evals/run-10-cases.mjs --assert-pass
```

Observed results on Windows with Node `v24.11.1`:

| Check | Scope | Result | Command |
|---|---|---|---|
| Shared script sync | 5 shared files across 4 standalone skills | `inSync: true`, exit `0` | `node scripts/sync-shared.mjs --check` |
| Full test suite | 18 `*.test.mjs` files | `98` pass, `0` fail, `0` skipped | `node --test` |
| 10-case scanner benchmark | 5 flawed pages (`01`–`05`), 5 clean controls (`06`–`10`) | `20/20` defects recalled, `5/5` clean controls pass, `0` false positives | `node evals/run-10-cases.mjs --assert-pass` |
| Eval and grader suites | 5 eval test files (including 10 Hard Mode traps) | `28` pass, `0` fail | `node --test evals/tests/*.test.mjs` |
| Isolated skills and size check | 4 standalone skills + root router (`<= 100` lines each) | `6` pass, `0` fail | `node --test scripts/tests/isolated-skills.test.mjs` |
| Self-scan (5 static scanners) | Repository root `.` | Exit `0`, `0` findings, `0` warnings | All 5 scanners on `.` |

[`.github/workflows/test.yml`](.github/workflows/test.yml) runs `sync-shared.mjs --check`, `node --test`, and the 5-scanner self-scan across `ubuntu-latest`, `macos-latest`, and `windows-latest` on Node 18, 20, and 22.

### Model evaluation status

`evals/README.md` defines four binary compliance gates (`ran_scanners`, `verified_findings`, `honored_stop_gate`, `honored_scope_lock`) graded by [`evals/run-model-eval.mjs`](evals/run-model-eval.mjs) against [`evals/prompts.json`](evals/prompts.json), alongside fixture grading in [`evals/grade.mjs`](evals/grade.mjs). All `20` model-by-fixture cells in [`evals/README.md`](evals/README.md) remain `not measured yet`. Current passing numbers reflect deterministic scanner benchmarks, fixture tests, and grader selftests rather than comparative model compliance rates.

## Current limitations

- Scanners match regular expressions and structural text patterns rather than full AST parsing or penetration testing; `check-html.mjs` labels JSX/TSX findings as `heuristic`.
- `verify-findings.mjs` validates file paths, line bounds, and whitespace-normalized substrings (within `±3` lines), not whether an applied code change is functionally correct.
- `check-scope.mjs` audits `git diff` and untracked files after edits; devkit does not provide an OS sandbox or intercept tool calls inline.
- `check-headers.mjs` reports missing or weak HTTP response headers on a supplied URL; server and edge proxy headers must be configured separately.
- `audit-browser.mjs` requires a local Chrome, Chromium, or Edge binary for rendered viewport audits.
- Live LLM behavioral compliance across models in [`evals/README.md`](evals/README.md) is not yet measured.

## Documentation

[Router skill](SKILL.md) · [Changelog](CHANGELOG.md) · [Severity framework](shared/severity.md) · [Evaluation suite](evals/README.md) · [Running evals](evals/RUNNING.md) · [Launch audit](docs/LAUNCH-AUDIT.md) · [Baseline audit](docs/BASELINE.md) · [Test receipt](docs/receipts/node-test.md) · [Design database](anti-slop-design/database/INDEX.md) · [Contributing](CONTRIBUTING.md) · [Security policy](SECURITY.md)

## Contributing

Zero-dependency contributions (Node.js 18+ built-ins) compatible with Windows, macOS, and Linux are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request, run `node scripts/sync-shared.mjs --check` after editing `shared/scripts/`, and keep each `SKILL.md` at 100 lines or fewer. Bug reports, false positives, and `evals/grade.mjs` runs can be submitted using the templates in [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/).

## Security

Report suspected vulnerabilities in `devkit` privately rather than opening a public issue; see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). Built by [Subash Bhatta](https://subashbhatta.me) ([@bhattasubash](https://github.com/bhattasubash)).
