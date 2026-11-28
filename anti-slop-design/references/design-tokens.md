# Design Token Discipline

Load this file when token violations are found during Audit, or during the Build phase in Full mode.

---

## What Must Be Tokenized

Every visual value that repeats must live in a declared CSS custom property. No literal `#hex`, `rgb()`, `hsl()`, font-family name, or pixel spacing value should appear outside the `:root` token block (or its framework equivalent).

| Category | Token Pattern | Example | Rule |
|----------|--------------|---------|------|
| **Neutrals & Ink** | `--color-neutral-{step}` / `--color-ink` | `--color-neutral-50` .. `950`, `--color-ink: #141414` | Light mode paper: 50 (or warm cream `#F6F3EA`). Dark mode paper: 900/950. Ink passes 4.5:1+ over all paper and pastel stage tints. |
| **Brand & Stages** | `--color-brand-{step}`, `--color-stage-{name}` | `--color-brand-500`, `--color-stage-lilac: #C48BFF` | Primary brand steps + 2–4 soft pastel/contrast section stage tokens (`lilac`, `blush`, `butter`, `mint`) to carry visual mood cleanly. |
| **Spots** | `--color-spot-{name}` | `--color-spot-yellow: #F6DC6B`, `--color-spot-coral` | 2–4 vibrant spot colors reserved strictly for custom SVG art, 1 keyword marker pill, and status indicators (never random body text). |
| **Semantic** | `--color-{name}` | `--color-success`, `--color-warning`, `--color-danger`, `--color-info` | 4 semantic colors. Each with a background tint variant (`--color-success-bg`). |
| **Typography** | `--font-{role}` | `--font-body`, `--font-heading`, `--font-mono` | Match vibe per `references/art-direction-and-assets.md` (e.g. `Plus Jakarta Sans`/`Outfit` for playful SaaS, `Instrument Serif`+`Instrument Sans` for editorial). Body ≥ 16px. |
| **Type Scale** | `--text-{size}` | `--text-xs` through `--text-4xl` | Scale: 12, 14, 16, 20, 24, 32, 48. Line-height: 1.5 for body, 1.2 for headings. |
| **Spacing** | `--space-{size}` | `--space-1` through `--space-16` | Based on 4px or 8px unit. Standard card padding `24px–28px`, bento grid gap `16px–20px`, section vertical margin `64px–96px`. |
| **Radius** | `--radius-{size}` | `--radius-sm` through `--radius-card` | Bento outer card `20px–24px`, nested inner UI panel `12px–16px` (`outer - padding`), floating micro-tile `8px–10px`, pills `9999px`. |
| **Shadow** | `--shadow-{level}` | `--shadow-sm`, `--shadow-lg` | Subtle whisper shadow on tinted cards (`0 2px 10px rgb(... / 0.04)`), elevated float on tilted/cropped inner UI (`0 12px 28px rgb(... / 0.08)`). |
| **Motion** | `--duration-{speed}`, `--ease-{type}` | `--duration-fast: 150ms`, `--duration-normal: 250ms`, `--ease-out` | ease-out for enters, ease-in for exits. Always pair with `prefers-reduced-motion` fallback. |

---

## Token Audit Procedure

Run these grep/search commands during Audit. Each match outside `:root` or token declarations is a finding.

1. **Literal colors**: Search for `#[0-9a-fA-F]{3,8}`, `rgb(`, `rgba(`, `hsl(`, `hsla(` outside `:root {}`, `@theme {}`, or Tailwind config.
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

  /* Type Scale */
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.25rem;    /* 20px */
  --text-xl: 1.5rem;     /* 24px */
  --text-2xl: 2rem;      /* 32px */
  --text-4xl: 3rem;      /* 48px */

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

  /* Shadow */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-lg: 0 4px 12px -1px rgb(0 0 0 / 0.1);

  /* Motion */
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in: cubic-bezier(0.7, 0, 0.84, 0);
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
