import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SCRIPT_PATH = join(__dirname, '..', 'lint-design.mjs');

function runLinter(targetDir, extraArgs = []) {
  try {
    const stdout = execFileSync(process.execPath, [SCRIPT_PATH, targetDir, ...extraArgs], {
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let data = null;
    try { data = JSON.parse(stdout); } catch {}
    return { exitCode: 0, stdout, stderr: '', data };
  } catch (err) {
    const stdout = err.stdout ? err.stdout.toString() : '';
    const stderr = err.stderr ? err.stderr.toString() : '';
    let data = null;
    try { data = JSON.parse(stdout || stderr); } catch {}
    return { exitCode: err.status, stdout, stderr, data };
  }
}

test('CLI --help displays documentation and exits 0', () => {
  const res = runLinter('.', ['--help']);
  assert.equal(res.exitCode, 0);
  assert.match(res.stdout, /Checks:/);
});

test('Clean design fixture produces zero findings and exits 0', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'clean-design-'));
  try {
    const cleanCss = `
:root {
  --color-brand: #3b82f6;
  --color-neutral-900: #0f172a;
}
html, body {
  overflow-x: clip;
  width: 100%;
}
button {
  transition: transform 150ms ease-out, opacity 150ms ease-out;
  outline: 2px solid transparent;
}
button:focus-visible {
  outline: 2px solid var(--color-brand);
}
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; }
}
`;
    await writeFile(join(dir, 'tokens.css'), cleanCss);

    const cleanHtml = `
<!DOCTYPE html>
<html>
<body>
  <button type="button">Click me</button>
</body>
</html>
`;
    await writeFile(join(dir, 'index.html'), cleanHtml);

    const res = runLinter(dir);
    assert.equal(res.exitCode, 0, 'Clean fixture must exit 0');
    assert.equal(res.data.total_findings, 0);
    assert.deepEqual(res.data.findings, []);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('Flags literal colors, transition-all, overflow-hidden on body, width 100vw, and div onClick', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'slop-design-'));
  try {
    const slopCss = `
body {
  overflow-x: hidden;
  width: 100vw;
  background-color: #ff0055;
  transition: all 0.3s ease;
  outline: none;
}
@keyframes pulse { from { opacity: 1; } to { opacity: 0.5; } }
`;
    await writeFile(join(dir, 'slop.css'), slopCss);

    const slopHtml = `
<div onClick={() => doSomething()} className="transition-all bg-[#123456] w-[100vw]">
  Clickable card
</div>
`;
    await writeFile(join(dir, 'Card.jsx'), slopHtml);

    const res = runLinter(dir);
    assert.equal(res.exitCode, 1, 'Must exit 1 when findings are present');
    assert.ok(res.data.total_findings >= 6, `Expected at least 6 findings, got ${res.data.total_findings}`);

    const rulesFound = new Set(res.data.findings.map(f => f.rule));
    assert.ok(rulesFound.has('LITERAL_COLOR'), 'Should detect literal color in CSS');
    assert.ok(rulesFound.has('TRANSITION_ALL'), 'Should detect transition: all');
    assert.ok(rulesFound.has('OVERFLOW_HIDDEN_ROOT'), 'Should detect overflow-x: hidden on body');
    assert.ok(rulesFound.has('WIDTH_100VW'), 'Should detect width: 100vw');
    assert.ok(rulesFound.has('OUTLINE_REMOVED'), 'Should detect outline removed without focus-visible');
    assert.ok(rulesFound.has('DIV_ONCLICK'), 'Should detect div onClick');
    assert.ok(rulesFound.has('LITERAL_COLOR_TAILWIND'), 'Should detect Tailwind arbitrary color');
    assert.ok(rulesFound.has('MISSING_REDUCED_MOTION'), 'Should detect keyframes without prefers-reduced-motion');

    // Check each finding has file, line, quote, fix
    for (const f of res.data.findings) {
      assert.ok(f.id);
      assert.ok(f.file);
      assert.ok(Number.isInteger(f.line) && f.line >= 1);
      assert.ok(f.quote && f.quote.length > 0);
      assert.ok(f.fix && f.fix.length > 0);
    }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('Discriminates AntiSlopUI-style slop.tsx vs clean.tsx and detects inline HTML <style> slop', () => {
  const slopTsx = join(__dirname, '..', '..', '..', 'evals', 'fixtures', 'antislop-golden', 'slop.tsx');
  const cleanTsx = join(__dirname, '..', '..', '..', 'evals', 'fixtures', 'antislop-golden', 'clean.tsx');
  const slopHtml = join(__dirname, '..', '..', '..', 'eval_fixtures', '01_ai_slop_landing.html');

  const slopRes = runLinter(slopTsx);
  assert.equal(slopRes.exitCode, 1);
  const tsxRules = new Set(slopRes.data.findings.map((f) => f.rule));
  assert.ok(tsxRules.has('AI_PURPLE_BLUE_GRADIENT'));
  assert.ok(tsxRules.has('ARBITRARY_SPACING_TAILWIND'));
  assert.ok(tsxRules.has('AI_COPY_CLICHE'));
  assert.ok(tsxRules.has('REPEATED_ICON_CARD_GRID'));
  assert.ok(tsxRules.has('DIV_ONCLICK'));

  const cleanRes = runLinter(cleanTsx);
  assert.equal(cleanRes.exitCode, 0, `Expected 0 findings on clean.tsx, got: ${JSON.stringify(cleanRes.data.findings)}`);

  const htmlRes = runLinter(slopHtml);
  assert.equal(htmlRes.exitCode, 1);
  const htmlRules = new Set(htmlRes.data.findings.map((f) => f.rule));
  assert.ok(htmlRules.has('AI_PURPLE_BLUE_GRADIENT'));
  assert.ok(htmlRules.has('AI_DEFAULT_FONT'));
  assert.ok(htmlRules.has('AI_COPY_CLICHE'));
  assert.ok(htmlRules.has('REPEATED_ICON_CARD_GRID'));
});

test('Allows tokenized Plus Jakarta Sans via Google Fonts when --font-* tokens exist in :root', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lint-font-tokens-'));
  try {
    const file = join(dir, 'tokenized.html');
    await writeFile(file, `<!doctype html>
<html lang="en">
<head>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap">
  <style>
    :root {
      --font-heading: 'Plus Jakarta Sans', system-ui, sans-serif;
      --font-body: 'Plus Jakarta Sans', system-ui, sans-serif;
      --surface: #f6f3ea;
      --ink: #141414;
    }
    body {
      background: var(--surface);
      color: var(--ink);
      font-family: var(--font-body);
    }
    h1 {
      font-family: var(--font-heading);
    }
  </style>
</head>
<body>
  <main><h1>Ship calmer weekly content calendars</h1></main>
</body>
</html>`, 'utf-8');

    const res = runLinter(file);
    assert.equal(res.exitCode, 0, `Expected tokenized non-Inter Google Font to pass, got: ${JSON.stringify(res.data.findings)}`);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('Flags text-wall interior cards lacking visual graphic primitives', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lint-text-wall-'));
  try {
    const file = join(dir, 'cards.html');
    await writeFile(file, `<!doctype html>
<html lang="en">
<body>
  <article class="blueprint-item">
    <h3>Workflow Card</h3>
    <p>First long descriptive text line.</p>
    <p>Second explanatory text line.</p>
    <p>Third text line with no visual graphic.</p>
  </article>
</body>
</html>`, 'utf-8');

    const res = runLinter(file);
    assert.equal(res.exitCode, 1);
    const rulesFound = new Set(res.data.findings.map((f) => f.rule));
    assert.ok(rulesFound.has('TEXT_WALL_CARD'), 'Should detect TEXT_WALL_CARD when card has 3+ text items and no visual primitives');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('Flags oklch literal outside :root, layout transitions, scale(0), gradient text, ambient orbs, nested cards, and svg height=auto', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lint-v2-rules-'));
  try {
    await writeFile(join(dir, 'motion-slop.css'), `
.panel {
  background: oklch(0.6 0.15 260);
  transition: width 200ms ease-out;
}
@keyframes popIn {
  from { transform: scale(0); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.hero-title {
  -webkit-background-clip: text;
}
@media (prefers-reduced-motion: reduce) {
  .panel { transition: none; }
}
`);
    await writeFile(join(dir, 'Page.tsx'), `
export function Page() {
  return (
    <section>
      <div className="rounded-full blur-3xl bg-purple-500/20" />
      <h1 className="bg-clip-text text-transparent">Hello</h1>
      <svg height="auto" viewBox="0 0 10 10"></svg>
      <div className="card"><div className="card">Nested</div></div>
    </section>
  );
}
`);
    const res = runLinter(dir);
    assert.equal(res.exitCode, 1);
    const rules = new Set(res.data.findings.map((f) => f.rule));
    assert.ok(rules.has('LITERAL_COLOR'));
    assert.ok(rules.has('LAYOUT_PROPERTY_TRANSITION'));
    assert.ok(rules.has('SCALE_ZERO_START'));
    assert.ok(rules.has('GRADIENT_TEXT_SLOP'));
    assert.ok(rules.has('AMBIENT_GLOW_ORB'));
    assert.ok(rules.has('SVG_HEIGHT_AUTO'));
    assert.ok(rules.has('NESTED_CARD_SLOP'));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('Does not false-trigger REPEATED_ICON_CARD_GRID on hyphenated card classes alongside repeat(3, ...) steps', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lint-bem-card-'));
  try {
    await writeFile(join(dir, 'wallet.html'), `<!doctype html>
<html lang="en">
<head>
  <style>
    :root {
      --surface: #ffffff;
      --ink: #141418;
    }
    .steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
    body { background: var(--surface); color: var(--ink); }
  </style>
</head>
<body>
  <main>
    <div class="wallet-card-object">
      <div class="card-top">chip</div>
      <div class="card-holder-name">Alex Rivera</div>
      <div class="card-last4">4829</div>
    </div>
    <ol class="steps">
      <li>1</li><li>2</li><li>3</li>
    </ol>
  </main>
</body>
</html>`);
    const res = runLinter(dir);
    assert.equal(res.exitCode, 0, `Expected 0 findings on hyphenated card classes, got: ${JSON.stringify(res.data?.findings)}`);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('Flags eyebrow pill fatigue, wireframe border overload, and marketing widget bloat inside bento cards', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lint-wireframe-slop-'));
  try {
    const borderRules = Array.from({ length: 28 }, (_, i) => `.b-${i} { border: 1px solid var(--border); }`).join('\n');
    await writeFile(join(dir, 'page.html'), `<!doctype html>
<html lang="en">
<head>
  <style>
    :root {
      --bg: #ffffff;
      --ink: #141414;
      --border: #d4d4d8;
      --font-body: system-ui, sans-serif;
    }
    body { background: var(--bg); color: var(--ink); font-family: var(--font-body); }
    ${borderRules}
  </style>
</head>
<body>
  <main>
    <section><span class="eyebrow">Tag 1</span><h1>Hero Heading</h1></section>
    <section><span class="eyebrow">Tag 2</span><h2>Section Two</h2></section>
    <section><span class="pill">Tag 3</span><h2>Section Three</h2></section>
    <section><span class="section-tag">Tag 4</span><h2>Section Four</h2></section>
    <section><span class="kicker">Tag 5</span><h2>Section Five</h2>
      <div class="bento-card">
        <h3>Interactive Widget</h3>
        <input type="range" aria-label="Days saved" min="1" max="30" value="14">
      </div>
    </section>
  </main>
</body>
</html>`, 'utf-8');

    const res = runLinter(dir);
    assert.equal(res.exitCode, 1);
    const rules = new Set(res.data.findings.map((f) => f.rule));
    assert.ok(rules.has('EYEBROW_FATIGUE'), `Expected EYEBROW_FATIGUE in ${JSON.stringify(res.data.findings)}`);
    assert.ok(rules.has('WIREFRAME_BORDER_OVERLOAD'), `Expected WIREFRAME_BORDER_OVERLOAD in ${JSON.stringify(res.data.findings)}`);
    assert.ok(rules.has('MARKETING_WIDGET_BLOAT'), `Expected MARKETING_WIDGET_BLOAT in ${JSON.stringify(res.data.findings)}`);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
