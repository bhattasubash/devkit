import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SCRIPT_PATH = join(__dirname, '..', 'audit-browser.mjs');

function runBrowserAudit(args = []) {
  try {
    const stdout = execFileSync(process.execPath, [SCRIPT_PATH, ...args], {
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return { exitCode: 0, stdout, stderr: '', data: JSON.parse(stdout) };
  } catch (err) {
    const stdout = err.stdout ? err.stdout.toString() : '';
    const stderr = err.stderr ? err.stderr.toString() : '';
    let data = null;
    try { data = JSON.parse(stdout || stderr); } catch {}
    return { exitCode: err.status ?? 1, stdout, stderr, data };
  }
}

function findLocalBrowser() {
  return [
    process.env.DEVKIT_BROWSER_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean).find((p) => existsSync(p));
}

test('audit-browser.mjs --help displays usage and exits 0', () => {
  const stdout = execFileSync(process.execPath, [SCRIPT_PATH, '--help'], { encoding: 'utf-8' });
  assert.match(stdout, /multi-viewport auditor/i);
  assert.match(stdout, /HORIZONTAL_OVERFLOW/);
});

test('audit-browser.mjs exits 2 when target path does not exist', () => {
  const res = runBrowserAudit(['./does-not-exist-anywhere.html']);
  assert.equal(res.exitCode, 2);
});

const hasBrowser = Boolean(findLocalBrowser());

test('audit-browser.mjs passes clean responsive page and catches overflow, tiny target, and low contrast', { skip: !hasBrowser }, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'devkit-browser-test-'));
  try {
    const cleanHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Clean Page</title>
  <style>
    :root { --bg: #faf9f6; --ink: #171717; }
    * { box-sizing: border-box; }
    html, body { margin: 0; width: 100%; overflow-x: clip; background: var(--bg); color: var(--ink); font-family: sans-serif; }
    header { position: sticky; top: 0; background: var(--bg); padding: 12px 20px; }
    a, button { min-width: 44px; min-height: 44px; display: inline-flex; align-items: center; }
    main { max-width: 960px; margin: 0 auto; padding: 24px 20px; }
  </style>
</head>
<body>
  <header><nav><a href="#top">Home</a></nav></header>
  <main id="top">
    <h1>Accessible responsive layout</h1>
    <p>Readable copy with high contrast and clean width clamping.</p>
    <button type="button">Continue</button>
  </main>
</body>
</html>`;
    const cleanPath = join(dir, 'clean.html');
    await writeFile(cleanPath, cleanHtml);

    const shotDir = join(dir, 'shots');
    const cleanRes = runBrowserAudit([cleanPath, '--screenshots', shotDir]);
    assert.equal(cleanRes.exitCode, 0, `Expected clean page to exit 0, got: ${JSON.stringify(cleanRes.data?.findings)}`);
    assert.equal(cleanRes.data.total_findings, 0);
    assert.equal(cleanRes.data.screenshots.length, 3);

    const brokenHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Broken Viewport Page</title>
  <style>
    body { margin: 0; background: #ffffff; font-family: sans-serif; }
    .wide { width: 1800px; height: 40px; }
    .tiny { display: inline-block; width: 14px; height: 14px; font-size: 10px; overflow: hidden; }
    .faint { color: #d8d8d8; background: #ffffff; }
  </style>
</head>
<body>
  <main>
    <h1>Hero Title</h1>
    <div class="wide">Forced overflow</div>
    <a class="tiny" href="#x">X</a>
    <p class="faint">Very low contrast copy</p>
  </main>
</body>
</html>`;
    const brokenPath = join(dir, 'broken.html');
    await writeFile(brokenPath, brokenHtml);

    const brokenRes = runBrowserAudit([brokenPath, '--viewports', '390']);
    assert.equal(brokenRes.exitCode, 1);
    const rules = new Set(brokenRes.data.findings.map((f) => f.rule));
    assert.ok(rules.has('HORIZONTAL_OVERFLOW'));
    assert.ok(rules.has('TOUCH_TARGET_TOO_SMALL'));
    assert.ok(rules.has('COMPUTED_LOW_CONTRAST'));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('audit-browser.mjs captures full-page screenshots and flags WIREFRAME_BOX_BLOAT on nested bordered cards', { skip: !hasBrowser }, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'devkit-browser-bloat-'));
  try {
    const cards = Array.from({ length: 10 }, (_, i) => `
      <div class="outer-box">
        <div class="inner-box">
          <div class="leaf-box">Item ${i + 1}</div>
        </div>
      </div>`).join('\n');
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Wireframe Bloat Page</title>
  <style>
    :root { --bg: #ffffff; --ink: #141414; --line: #141414; }
    * { box-sizing: border-box; }
    html, body { margin: 0; width: 100%; overflow-x: clip; background: var(--bg); color: var(--ink); font-family: sans-serif; }
    main { max-width: 960px; margin: 0 auto; padding: 24px; }
    .outer-box { border: 1.5px solid var(--line); padding: 16px; margin-bottom: 24px; min-height: 220px; }
    .inner-box { border: 1px solid var(--line); padding: 12px; }
    .leaf-box { border: 1px solid var(--line); padding: 12px; }
  </style>
</head>
<body>
  <main>
    <h1>Wireframe Box Page</h1>
    ${cards}
  </main>
</body>
</html>`;
    const filePath = join(dir, 'bloat.html');
    await writeFile(filePath, html);
    const shotDir = join(dir, 'shots');
    const res = runBrowserAudit([filePath, '--viewports', '1440', '--screenshots', shotDir, '--full-page']);
    assert.equal(res.exitCode, 1);
    const rules = new Set(res.data.findings.map((f) => f.rule));
    assert.ok(rules.has('WIREFRAME_BOX_BLOAT'), `Expected WIREFRAME_BOX_BLOAT, got ${JSON.stringify(res.data.findings)}`);
    assert.ok(res.data.viewport_metrics.desktop_1440.borderedBoxes >= 22);
    assert.ok(res.data.viewport_metrics.desktop_1440.maxBorderNestDepth >= 3);
    assert.equal(res.data.screenshots.length, 1);
    const pngBuf = readFileSync(res.data.screenshots[0]);
    const pngHeight = pngBuf.readUInt32BE(20);
    assert.ok(pngHeight > 1200, `Expected full-page PNG height > 1200, got ${pngHeight}`);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
