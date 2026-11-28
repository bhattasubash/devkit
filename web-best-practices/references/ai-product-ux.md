# AI Product & Agentic UX Reference (Optional — AI Apps Only)

Load this reference **only** when auditing or building AI-powered interfaces (chat copilots, agent workflows, generative builders, search synthesizers). Do not load for static marketing pages or standard CRUD sites.

---

## 1. Streaming, Latency & Interruptibility
- **Immediate Turn Feedback**: Show instant user-message acknowledgment + structured phase status (`Reading 3 files…` / `Generating draft…`) rather than an unexplained spinning circle.
- **Stop / Cancel Control**: Every streaming or multi-step AI action MUST provide an accessible `<button type="button">Stop</button>` (`>= 44×44px` on mobile, `>= 24×24px` desktop) that aborts cleanly and preserves partial output.
- **Graceful Degradation**: Never let a failed model stream wipe the user's typed prompt; retain input and offer one-click **Retry** or **Edit prompt**.

## 2. Trust Calibration & Transparency
- **Calibrated Confidence Signals**: Show concrete provenance (cited files, source URLs, timestamps, or `"Verified via tool"` vs. `"Unverified draft"`) instead of fake percentage confidence badges (`"99% sure"`).
- **Show Uncertainty Honestly**: When data is missing or a tool failed, render an explicit inline warning state (`role="status"` / `aria-live="polite"`) explaining what could not be checked rather than fabricating smooth filler.
- **Distinguish Draft vs. Committed Side Effects**: Any AI action that mutates external state (sending email, running code, deleting records, changing permissions) requires a clear preview + explicit confirmation gate before execution.

## 3. Mixed-Initiative & Conversation Repair
- **Generative UI vs. Plain Text**: Render interactive controls (date pickers, diff previews, choice pills, structured tables) when selection/verification matters; fall back to clean semantic HTML/plain text if interactive state fails or JS is restricted.
- **Repair Turns**: Provide quick recovery chips (`Shorten`, `Try another angle`, `Show sources`, `Undo last change`) when an AI answer misses intent, instead of forcing the user to re-prompt from scratch.
- **Progressive Disclosure**: Keep the initial prompt surface calm and uncluttered (`1` input + `2–3` concrete starter prompts); tuck advanced parameters (temperature, model selectors, JSON schema toggles) behind a clean `<details>` or popover drawer.
- **Quiet Feedback First**: Prefer passive signals (copy button, regenerate, edit-in-place) over intrusive thumbs-up/down modal surveys after every turn.
