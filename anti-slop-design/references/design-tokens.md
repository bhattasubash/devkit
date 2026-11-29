# Design Token Discipline

Load this file when token violations are found during Audit, or during the Build phase in Full mode.

---

## What Must Be Tokenized

Every visual value that repeats must live in a declared CSS custom property. No literal `#hex`, `rgb()`, `hsl()`, font-family name, or pixel spacing value should appear outside the `:root` token block (or its framework equivalent).

| Category | Token Pattern | Example | Rule |
|----------|--------------|---------|------|
| **Canvas, Surface & Ink** | `--color-canvas` / `--color-surface` / `--color-ink` | `#ffffff`, `#f7f8fb` (`oklch(0.98 0.004 250)`), `--color-ink: #141418` | Default to crisp `#ffffff` canvas + cool whisper surfaces (`#f7f8fb`) for SaaS, fintech, and consumer apps (or deep `#0d1017` dark studio). **Never** default to warm beige/cream paper (`#f6f4ef`, `#f6f3ea`, `oklch(... 85)`). Ink passes 4.5:1+ over all surfaces and pastel stages. |
| **Brand & Stages** | `--color-brand-{step}`, `--color-stage-{name}` | `--color-stage-lilac: #d9c2fa`, `--color-stage-sky: #ddf1fd`, `--color-stage-lime: #effa7a` | Primary brand accent + 2–4 distinct pastel/dark section stage tokens (`lilac`, `sky`, `lime`, `blush`, `obsidian`) — never one flat grey/beige tone everywhere. |
| **Spots** | `--color-spot-{name}` | `--color-spot-yellow: #F6DC6B`, `--color-spot-coral` | 1–3 vibrant spot accents reserved strictly for custom art, 1 keyword marker pill, and status chips (never sprayed across body text). |
| **Semantic** | `--color-{name}` | `--color-success`, `--color-warning`, `--color-danger`, `--color-info` | 4 semantic colors. Each with a background tint variant (`--color-success-bg`). |
| **Typography** | `--font-{role}` | `--font-body`, `--font-heading`, `--font-mono` | Match vibe per `references/art-direction-and-assets.md`. Use `font-variant-numeric: tabular-nums` on prices, metrics, and counters; keep prose `45–75ch`. |
| **Fluid Type Scale** | `--text-{size}` | `--text-display: clamp(2.5rem, 6vw, 5.25rem)` | Fluid `clamp()` for hero/section display headings; fixed `rem` steps (`12, 14, 16, 20, 24`) for UI/body (`>= 16px` marketing body, `14px` dense cockpit). |
| **Spacing & Grid Safety** | `--space-{size}` | `--space-1` through `--space-16`, `minmax(0, 1fr)` | 4px/8px unit. Always wrap CSS Grid flexible tracks with `minmax(0, ...)` so oversized display type never forces horizontal overflow. |
| **Radius** | `--radius-{size}` | `--radius-sm` through `--radius-card` | Bento outer card `20px–24px`, nested panel `12px–16px` (`outer - padding`), pills `9999px` (or crisp `0px` for Swiss/brutalist grids). |
| **Shadow & Scrim** | `--shadow-{level}`, `--scrim-nav` | `--shadow-sm`, `--shadow-lg` | Subtle whisper shadow on tinted cards; fixed/sticky headers MUST apply an opaque or frosted backdrop scrim (`--scrim-nav`) to prevent text collision on scroll. |
| **Asymmetric Motion** | `--duration-enter`, `--duration-exit`, `--ease-out-quint` | `220ms` enter, `150ms` exit, `cubic-bezier(0.23, 1, 0.32, 1)` | Exits faster than entrances. Compositor-only (`transform`, `opacity`). Never `scale(0)` starts. Pair with `prefers-reduced-motion`. |

---

## Token Audit Procedure

Run these grep/search commands during Audit. Each match outside `:root` or token declarations is a finding.

1. **Literal colors**: Search for `#[0-9a-fA-F]{3,8}`, `rgb(`, `rgba(`, `hsl(`, `hsla(`, `oklch(`, `oklab(`, `color-mix(` outside `:root {}`, `@theme {}`, or Tailwind config. Bind compact inline SVG icons/avatars directly to `:root` variables (`fill="var(--avatar-skin-1)"`) so no hex leaks outside tokens.
2. **Literal fonts**: Search for `font-family:` values that are not `var(--font-*)`.
3. **Literal spacing**: Search for `margin:`, `padding:`, `gap:` values in `px` that are not multiples of your base unit (4 or 8).
4. **Important overrides**: Search for `!important`. Each instance means broken specificity — fix the cascade instead.
5. **Color count**: Count unique color values across all CSS. Total should be under 30 (tokens define the palette, usage references them). The template below uses ~26 — real projects will vary. The goal is a bounded, intentional palette.

---

## Minimum Viable Token Block

Copy this as a starting point. Replace values with the project's actual brand colors and type choices.

```css
:root {
  /* Neutrals */
  --color-neutral-50: #fafafa;
  --color-neutral-100: #f5f5f5;
  --color-neutral-200: #e5e5e5;
  --color-neutral-300: #d4d4d4;
  --color-neutral-400: #a3a3a3;
  --color-neutral-500: #737373;
  --color-neutral-600: #525252;
  --color-neutral-700: #404040;
  --color-neutral-800: #262626;
  --color-neutral-900: #171717;
  --color-neutral-950: #0a0a0a;

  /* Brand — chosen for 4.5:1+ contrast with white text */
  --color-brand-400: #60a5fa;
  --color-brand-500: #2563eb;
  --color-brand-600: #1d4ed8;

  /* Accent — 3:1+ contrast on neutral-50 */
  --color-accent-500: #b45309;

  /* Semantic — all pass 4.5:1 contrast on their background tints */
  --color-success: #15803d;
  --color-success-bg: #f0fdf4;
  --color-warning: #a16207;
  --color-warning-bg: #fefce8;
  --color-danger: #b91c1c;
  --color-danger-bg: #fef2f2;
  --color-info: #1d4ed8;
  --color-info-bg: #eff6ff;

  /* Typography */
  --font-body: 'Your Body Font', system-ui, sans-serif;
  --font-heading: 'Your Heading Font', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  /* Type Scale (Fluid Display + Fixed UI Steps) */
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.25rem;    /* 20px */
  --text-xl: 1.5rem;     /* 24px */
  --text-2xl: clamp(1.75rem, 3vw, 2.5rem);
  --text-4xl: clamp(2.5rem, 6vw, 4.75rem);
  --measure-body: 65ch;

  /* Spacing (4px base) */
  --space-1: 0.25rem;    /* 4px */
  --space-2: 0.5rem;     /* 8px */
  --space-3: 0.75rem;    /* 12px */
  --space-4: 1rem;       /* 16px */
  --space-6: 1.5rem;     /* 24px */
  --space-8: 2rem;       /* 32px */
  --space-12: 3rem;      /* 48px */
  --space-16: 4rem;      /* 64px */

  /* Radius */
  --radius-sm: 0.25rem;  /* 4px */
  --radius-md: 0.5rem;   /* 8px */
  --radius-lg: 1rem;     /* 16px */

  /* Shadow & Scrim */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-lg: 0 4px 12px -1px rgb(0 0 0 / 0.1);
  --scrim-nav: oklch(1 0 0 / 0.9);

  /* Motion (Exits Faster Than Entrances) */
  --duration-fast: 140ms;
  --duration-exit: 150ms;
  --duration-normal: 220ms;
  --duration-enter: 240ms;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-out-quint: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.645, 0.045, 0.355, 1);
  --ease-in: cubic-bezier(0.32, 0, 0.67, 0);
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-neutral-50: #0a0a0a;
    --color-neutral-100: #171717;
    --color-neutral-200: #262626;
    --color-neutral-300: #404040;
    --color-neutral-400: #525252;
    --color-neutral-500: #737373;
    --color-neutral-600: #a3a3a3;
    --color-neutral-700: #d4d4d4;
    --color-neutral-800: #e5e5e5;
    --color-neutral-900: #f5f5f5;
    --color-neutral-950: #fafafa;

    --color-success-bg: #052e16;
    --color-warning-bg: #422006;
    --color-danger-bg: #450a0a;
    --color-info-bg: #172554;

    --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.3);
    --shadow-lg: 0 4px 12px -1px rgb(0 0 0 / 0.4);
  }
}
```

Check text contrast at token declaration time:
- `--color-neutral-950` on `--color-neutral-50` → must exceed 4.5:1 for body text.
- `--color-brand-500` used as button background with white text → must exceed 4.5:1.
- Semantic colors on their `*-bg` variants → must exceed 4.5:1.
- `--color-accent-500` on `--color-neutral-50` → must exceed 3:1 for large text and UI components.
- Use browser DevTools color picker or an online contrast checker (e.g., webaim.org/resources/contrastchecker) to verify.
- **If your project's brand colors fail contrast**, darken them until they pass. The template above is pre-verified.
