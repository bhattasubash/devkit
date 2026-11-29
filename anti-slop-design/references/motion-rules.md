# Motion Engineering Rules

Purposeful UI motion clarifies spatial relationships, confirms input, and preserves 60fps compositor performance. Load during Build, Polish, or Motion Audit passes.

---

## 1. Timing Asymmetry (Exits Faster Than Entrances)

Elements entering the screen bring context; elements leaving must clear out quickly so the interface never feels sluggish.

| Motion Role | Duration Range | Easing Curve | Notes |
| :--- | :--- | :--- | :--- |
| **Micro hover / press** | `120–160ms` | `cubic-bezier(0.23, 1, 0.32, 1)` | Instant response; `scale(0.98)` on `:active`. |
| **Enter (popover, modal, drawer)** | `200–280ms` | `cubic-bezier(0.23, 1, 0.32, 1)` (`--ease-out-quint`) | Decelerates fast, settles softly without bounce. |
| **On-screen move / tab slide** | `200–260ms` | `cubic-bezier(0.645, 0.045, 0.355, 1)` (`--ease-in-out-cubic`) | Balanced start/end for elements already visible. |
| **Exit / dismiss** | `140–180ms` | `cubic-bezier(0.32, 0, 0.67, 0)` (`--ease-exit`) | Always shorter than entrance duration. |

---

## 2. Hard Mechanical Rules

1. **Compositor Properties Only**: Animate strictly `transform` and `opacity` (plus `clip-path` sparingly). **Never** animate `width`, `height`, `top`, `left`, `margin`, `padding`, or `transition: all`.
2. **Never Scale From `scale(0)`**: Real objects do not materialize from nothing. Start popovers, tooltips, dropdowns, and dialogs from `scale(0.92)`–`scale(0.97)` paired with `opacity: 0`, anchored to the trigger via `transform-origin`.
3. **Never Hide Initial Paint Above the Fold**: Hero `<h1>`, primary CTAs, and key badges must render at full `opacity: 1` immediately on initial paint—never leave blank pills or invisible headlines waiting on multi-step JS reveal timers.
4. **Cap Staggers**: Limit list/card entrance staggers to `<= 30–40ms` per item and `<= 240ms` total. Never stagger long tables, search results, or repetitive productivity clicks.
5. **No Raw Scroll Listeners or Hijacked Inertia**: Use CSS `@supports (animation-timeline: view())` or `IntersectionObserver` for reveal triggers. Never attach `window.addEventListener('scroll')` mutating DOM styles every frame, and never force sluggish smooth-scroll inertia on utility apps.
6. **Reduced Motion Is Mandatory**: Pair every `@keyframes` or non-trivial transition with `@media (prefers-reduced-motion: reduce)` collapsing motion to instant state changes or subtle opacity fades.

---

## 3. Context-Calibrated Motion Lenses

| Context | Calibration | What to Emphasize |
| :--- | :--- | :--- |
| **Product / Utility (`Quiet–Crisp`)** | Restraint first | Fast `120–180ms` feedback, instant dropdowns/menus (`scale(0.96)`), zero repetitive list staggers. |
| **Consumer Brand (`Crisp`)** | Tactile polish | Smooth spring-like `--ease-out-quint` card transitions, split pill arrows, crisp interactive previews. |
| **Editorial / Showcase (`Expressive`)** | Choreographed narrative | Scroll-coupled chapter polarity shifts or optical SVG path draws—still zero forced preloaders or text collisions. |
