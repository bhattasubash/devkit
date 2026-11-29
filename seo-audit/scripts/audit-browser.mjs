#!/usr/bin/env node

/**
 * audit-browser.mjs — Zero-dependency headless browser & multi-viewport visual/DOM auditor
 *
 * Uses local Chrome/Chromium/Edge via DevTools Protocol (CDP) over Node's built-in WebSocket.
 * Inspects rendered pages at Desktop (1440x900), Tablet (768x1024), and Mobile (390x844).
 *
 * Checks:
 *   1. HORIZONTAL_OVERFLOW       (scrollWidth > innerWidth)
 *   2. CLIPPED_OR_OFFSCREEN      (visible blocks/headings clipping past viewport edges)
 *   3. BROKEN_IMAGE              (<img> with naturalWidth === 0)
 *   4. TOUCH_TARGET_TOO_SMALL    (standalone interactive controls < 24x24 CSS px per WCAG 2.2 AA)
 *   5. HERO_H1_NOT_VISIBLE       (missing or invisible/off-fold <h1> on initial load)
 *   6. TRANSPARENT_HEADER_COLLISION (fixed/sticky transparent header overlapping scrolled content)
 *   7. COMPUTED_LOW_CONTRAST     (text contrast < 4.5:1 normal or < 3:1 large against resolved bg)
 *   8. SVG_LABEL_COLLISION       (SVG text colliding with plotted stroke paths)
 *   9. WIREFRAME_BOX_BLOAT       (excessive visible bordered boxes or nested wireframe boxes)
 *
 * Usage:
 *   node audit-browser.mjs <html-file-or-url> [--screenshots <dir>] [--full-page] [--viewports 1440,768,390]
 *
 * Exit codes:
 *   0 = clean (or browser unavailable when --allow-missing-browser is passed; check status field)
 *   1 = visual/viewport/DOM findings detected
 *   2 = usage error, target missing, or browser launch failure
 */

import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { access, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join, resolve, sep } from 'node:path';

const DEFAULT_VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'tablet', width: 768, height: 1024, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
];

function printHelp() {
  console.log(`audit-browser.mjs — Zero-dependency headless browser & multi-viewport auditor

Usage:
  node audit-browser.mjs <html-file-or-url> [options]

Options:
  --screenshots <dir>     Save viewport PNG screenshots into <dir>
  --full-page             Capture full scroll height on screenshots (captureBeyondViewport)
  --viewports <list>      Comma-separated widths (default: 1440,768,390)
  --browser <path>        Explicit path to Chrome/Chromium/Edge binary
  --help, -h              Show this help message and exit

Checks:
  - HORIZONTAL_OVERFLOW at desktop (1440), tablet (768), and mobile (390)
  - CLIPPED_OR_OFFSCREEN visible headings/cards overflowing viewport width
  - BROKEN_IMAGE (naturalWidth === 0)
  - TOUCH_TARGET_TOO_SMALL (< 24x24 CSS px interactive targets per WCAG 2.2 AA)
  - HERO_H1_NOT_VISIBLE (hidden or delayed initial hero heading)
  - TRANSPARENT_HEADER_COLLISION (fixed/sticky header with transparent bg overlapping scrolled text)
  - COMPUTED_LOW_CONTRAST (WCAG AA < 4.5:1 body / < 3:1 large text)

Exit codes:
  0: Clean — zero rendered viewport/DOM findings
  1: Findings detected
  2: Usage error, missing target, or unavailable browser runtime
`);
}

function findBrowserBinary(explicitPath) {
  const candidates = [
    explicitPath,
    process.env.DEVKIT_BROWSER_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((resolveReady, rejectReady) => {
      this.ws.onopen = resolveReady;
      this.ws.onerror = (err) => rejectReady(new Error(err?.message || 'WebSocket connection failed'));
    });
    this.ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    };
  }

  send(method, params = {}, sessionId) {
    const id = ++this.id;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify(payload));
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

function buildEvaluateScript(expectedWidth) {
  return `(() => {
  const EXPECTED_VW = ${expectedWidth};
  const issues = [];
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const sw = document.documentElement.scrollWidth;

  if (sw > Math.min(vw, EXPECTED_VW) + 1 || vw > EXPECTED_VW + 1) {
    issues.push({
      rule: 'HORIZONTAL_OVERFLOW',
      severity: 'high',
      selector: 'documentElement',
      quote: 'scrollWidth=' + sw + ' innerWidth=' + vw + ' expected<=' + EXPECTED_VW,
      fix: 'Eliminate horizontal overflow using minmax(0, 1fr) on CSS Grid tracks, width: 100%, and overflow-x: clip on root.'
    });
  }

  // Visible text / heading / card horizontal clipping (ignore intentional sr-only / skip-link offscreen hides)
  const checkClipSelectors = document.querySelectorAll('h1, h2, h3, p, article, section, button, a');
  let clippedCount = 0;
  for (const el of checkClipSelectors) {
    if (clippedCount >= 5) break;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) === 0) continue;
    const cls = typeof el.className === 'string' ? el.className : '';
    if (/\\b(skip-link|sr-only|visually-hidden)\\b/i.test(cls)) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right < 0 && st.position !== 'static') continue;
    if (r.right > EXPECTED_VW + 2 || (r.left < -2 && r.right > 0)) {
      clippedCount++;
      issues.push({
        rule: 'CLIPPED_OR_OFFSCREEN',
        severity: 'high',
        selector: el.tagName.toLowerCase() + (cls ? '.' + cls.trim().split(/\\s+/)[0] : ''),
        quote: (el.textContent || '').trim().slice(0, 60) || el.tagName.toLowerCase(),
        fix: 'Ensure container tracks use minmax(0, 1fr), max-width: 100%, and wrapping/fluid typography so content fits within viewport.'
      });
    }
  }

  // Broken images
  for (const img of document.querySelectorAll('img')) {
    const st = getComputedStyle(img);
    if (st.display === 'none') continue;
    if (!img.complete || img.naturalWidth === 0) {
      issues.push({
        rule: 'BROKEN_IMAGE',
        severity: 'critical',
        selector: 'img',
        quote: (img.getAttribute('src') || img.getAttribute('alt') || '<img>').slice(0, 80),
        fix: 'Provide a valid image asset path and verify the image renders with naturalWidth > 0.'
      });
    }
  }

  // Hero H1 visibility on initial paint
  const h1 = document.querySelector('h1');
  if (h1) {
    const h1St = getComputedStyle(h1);
    const h1Rect = h1.getBoundingClientRect();
    const invisible = h1St.display === 'none' || h1St.visibility === 'hidden' || Number(h1St.opacity) < 0.1 || h1Rect.height === 0;
    if (invisible || h1Rect.top > vh * 1.15) {
      issues.push({
        rule: 'HERO_H1_NOT_VISIBLE',
        severity: 'high',
        selector: 'h1',
        quote: (h1.textContent || '').trim().slice(0, 80),
        fix: 'Render hero H1 visibly above the fold on initial paint without hiding behind delayed animations or preloaders.'
      });
    }
  }

  // Standalone touch targets >= 24x24 CSS px (WCAG 2.2 AA SC 2.5.8)
  let smallCount = 0;
  for (const el of document.querySelectorAll('a, button, input, select, textarea, [role="button"]')) {
    if (smallCount >= 8) break;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden') continue;
    const cls = typeof el.className === 'string' ? el.className : '';
    if (/\\b(skip-link|sr-only|visually-hidden)\\b/i.test(cls)) continue;
    if (el.tagName === 'A' && el.closest('p, li') && !el.closest('nav, header')) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.width <= 2 && r.height <= 2) continue;
    if (r.right < 0 || r.bottom < 0) continue;
    if (r.width < 24 || r.height < 24) {
      smallCount++;
      issues.push({
        rule: 'TOUCH_TARGET_TOO_SMALL',
        severity: 'medium',
        selector: el.tagName.toLowerCase(),
        quote: ((el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 50)) + ' (' + Math.round(r.width) + 'x' + Math.round(r.height) + 'px)',
        fix: 'Set min-width: 24px and min-height: 24px (44x44px recommended) on interactive controls and nav links.'
      });
    }
  }

  // Universal color parser (supports rgb, hsl, oklch, oklab, color(srgb ...)) via 1x1 canvas
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = 1;
  colorCanvas.height = 1;
  const colorCtx = colorCanvas.getContext('2d', { willReadFrequently: true });
  function parseColor(str) {
    if (!str || str === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
    const m = str.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
    if (m) return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
    if (!colorCtx) return null;
    colorCtx.clearRect(0, 0, 1, 1);
    colorCtx.fillStyle = 'rgba(0,0,0,0)';
    colorCtx.fillStyle = str;
    colorCtx.fillRect(0, 0, 1, 1);
    const d = colorCtx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
  }
  function resolveBg(el) {
    let cur = el;
    const layers = [];
    while (cur && cur.nodeType === 1) {
      const st = getComputedStyle(cur);
      const bg = parseColor(st.backgroundColor);
      if (st.backgroundImage && st.backgroundImage !== 'none' && (!bg || bg.a < 0.9)) {
        return null;
      }
      if (bg && bg.a > 0) layers.push(bg);
      if (bg && bg.a >= 0.99) break;
      cur = cur.parentElement;
    }
    let acc = { r: 255, g: 255, b: 255 };
    for (let i = layers.length - 1; i >= 0; i--) {
      const l = layers[i];
      acc = {
        r: l.r * l.a + acc.r * (1 - l.a),
        g: l.g * l.a + acc.g * (1 - l.a),
        b: l.b * l.a + acc.b * (1 - l.a),
      };
    }
    return acc;
  }
  function relLum(c) {
    const chan = [c.r, c.g, c.b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
  }
  function contrast(c1, c2) {
    const l1 = relLum(c1);
    const l2 = relLum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  let contrastCount = 0;
  for (const el of document.querySelectorAll('h1, h2, h3, p, a, button, label, li, span')) {
    if (contrastCount >= 6) break;
    if (el.children.length > 0 && el.tagName !== 'A' && el.tagName !== 'BUTTON') continue;
    const text = (el.textContent || '').trim();
    if (!text) continue;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) < 0.2) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (st.backgroundImage && st.backgroundImage !== 'none') continue;
    const fg = parseColor(st.color);
    if (!fg || fg.a < 0.9) continue;
    const bg = resolveBg(el);
    if (!bg) continue;
    const ratio = contrast(fg, bg);
    const fs = parseFloat(st.fontSize) || 16;
    const fw = parseInt(st.fontWeight, 10) || 400;
    const isLarge = fs >= 24 || (fs >= 18.66 && fw >= 700);
    const minRatio = isLarge ? 3.0 : 4.5;
    if (ratio < minRatio) {
      contrastCount++;
      issues.push({
        rule: 'COMPUTED_LOW_CONTRAST',
        severity: 'high',
        selector: el.tagName.toLowerCase(),
        quote: text.slice(0, 50) + ' (contrast ' + ratio.toFixed(2) + ':1 < ' + minRatio + ':1)',
        fix: 'Darken foreground ink or strengthen surface/scrim contrast to satisfy WCAG AA (4.5:1 body, 3:1 large text).'
      });
    }
  }

  // Fixed/sticky transparent header scroll collision check
  let headerCollision = false;
  const header = document.querySelector('header, nav');
  if (header && document.documentElement.scrollHeight > vh + 120) {
    const hSt = getComputedStyle(header);
    if (hSt.position === 'fixed' || hSt.position === 'sticky') {
      const hBg = parseColor(hSt.backgroundColor);
      const hasBackdrop = hSt.backdropFilter && hSt.backdropFilter !== 'none';
      if ((!hBg || hBg.a < 0.4) && !hasBackdrop) {
        window.scrollTo(0, 180);
        const hr = header.getBoundingClientRect();
        for (const el of document.querySelectorAll('main h1, main h2, main p')) {
          const er = el.getBoundingClientRect();
          if (er.top < hr.bottom && er.bottom > hr.top && er.height > 0) {
            headerCollision = true;
            issues.push({
              rule: 'TRANSPARENT_HEADER_COLLISION',
              severity: 'medium',
              selector: header.tagName.toLowerCase(),
              quote: (el.textContent || '').trim().slice(0, 60),
              fix: 'Give sticky/fixed headers an opaque or frosted backdrop scrim so scrolling content never collides visually with nav links.'
            });
            break;
          }
        }
        window.scrollTo(0, 0);
      }
    }
  }

  // SVG <text> label collision against sibling <path>/<line>/<polyline> strokes
  let svgCollisionCount = 0;
  for (const svg of document.querySelectorAll('svg')) {
    if (svgCollisionCount >= 4) break;
    const svgRect = svg.getBoundingClientRect();
    if (svgRect.width < 60 || svgRect.height < 40) continue;
    const ctm = svg.getScreenCTM && svg.getScreenCTM();
    if (!ctm) continue;
    const inv = ctm.inverse();
    const strokes = [...svg.querySelectorAll('path, line, polyline')].filter((g) => {
      const st = getComputedStyle(g);
      return st.stroke && st.stroke !== 'none' && parseFloat(st.strokeWidth || '0') > 0 && typeof g.isPointInStroke === 'function';
    });
    if (!strokes.length) continue;
    for (const txt of svg.querySelectorAll('text')) {
      if (svgCollisionCount >= 4) break;
      const tr = txt.getBoundingClientRect();
      if (tr.width === 0 || tr.height === 0) continue;
      let hit = false;
      for (let s = 1; s <= 5 && !hit; s++) {
        const px = tr.left + (tr.width * s) / 6;
        const py = tr.top + tr.height * 0.5;
        const pt = new DOMPoint(px, py).matrixTransform(inv);
        for (const g of strokes) {
          try {
            if (g.isPointInStroke(pt)) { hit = true; break; }
          } catch {}
        }
      }
      if (hit) {
        svgCollisionCount++;
        issues.push({
          rule: 'SVG_LABEL_COLLISION',
          severity: 'medium',
          selector: 'svg text',
          quote: (txt.textContent || '').trim().slice(0, 60),
          fix: 'Offset SVG chart label coordinates or add a background pill so text never crosses plotted curve/line strokes.'
        });
      }
    }
  }

  // Visible bordered box bloat & deep wireframe nesting (1440px desktop primary check)
  const hasVisibleBoxBorder = (el) => {
    const st = getComputedStyle(el);
    const bw = parseFloat(st.borderTopWidth) || 0;
    const bl = parseFloat(st.borderLeftWidth) || 0;
    const br = parseFloat(st.borderRightWidth) || 0;
    const bb = parseFloat(st.borderBottomWidth) || 0;
    if (!(bw > 0 && bl > 0 && br > 0 && bb > 0)) return false;
    if (st.borderTopStyle === 'none') return false;
    if (st.borderTopColor === 'rgba(0, 0, 0, 0)' || st.borderTopColor === 'transparent') return false;
    const r = el.getBoundingClientRect();
    return r.width >= 60 && r.height >= 28;
  };
  const borderedEls = [...document.querySelectorAll('section, article, div, form, table, aside')].filter((el) => {
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden') return false;
    return hasVisibleBoxBorder(el);
  });
  let maxBorderNestDepth = 0;
  for (const b of borderedEls) {
    let depth = 1;
    let cur = b.parentElement;
    while (cur) {
      if (hasVisibleBoxBorder(cur)) depth++;
      cur = cur.parentElement;
    }
    if (depth > maxBorderNestDepth) maxBorderNestDepth = depth;
  }
  if (EXPECTED_VW >= 1200 && (borderedEls.length >= 22 || (borderedEls.length >= 16 && maxBorderNestDepth >= 3))) {
    issues.push({
      rule: 'WIREFRAME_BOX_BLOAT',
      severity: 'medium',
      selector: 'body',
      quote: 'borderedBoxes=' + borderedEls.length + ' maxBorderNestDepth=' + maxBorderNestDepth,
      fix: 'Replace nested bordered wireframe boxes with borderless soft surfaces (#F5F5F7 / #F7F8FB) and open whitespace.',
    });
  }

  return {
    metrics: {
      scrollWidth: sw,
      innerWidth: vw,
      expectedWidth: EXPECTED_VW,
      scrollHeight: document.documentElement.scrollHeight,
      overflow: sw > Math.min(vw, EXPECTED_VW) + 1 || vw > EXPECTED_VW + 1,
      headerCollision,
      borderedBoxes: borderedEls.length,
      maxBorderNestDepth,
    },
    issues,
  };
})()`;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    printHelp();
    process.exit(0);
  }

  let targetArg = null;
  let screenshotsDir = null;
  let explicitBrowser = null;
  let requestedWidths = null;
  let fullPage = false;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--screenshots') {
      if (!args[i + 1]) {
        console.error(JSON.stringify({ error: '--screenshots requires a directory path' }));
        process.exit(2);
      }
      screenshotsDir = resolve(args[++i]);
    } else if (a === '--full-page') {
      fullPage = true;
    } else if (a === '--browser') {
      if (!args[i + 1]) {
        console.error(JSON.stringify({ error: '--browser requires an executable path' }));
        process.exit(2);
      }
      explicitBrowser = args[++i];
    } else if (a === '--viewports') {
      if (!args[i + 1]) {
        console.error(JSON.stringify({ error: '--viewports requires comma-separated widths' }));
        process.exit(2);
      }
      requestedWidths = args[++i].split(',').map((v) => Number(v.trim())).filter((n) => Number.isFinite(n) && n >= 240);
    } else if (!a.startsWith('-')) {
      targetArg = a;
    }
  }

  if (!targetArg) {
    console.error(JSON.stringify({ error: 'Missing target HTML file or URL. Run with --help for usage.' }));
    process.exit(2);
  }

  const isUrl = /^https?:\/\//i.test(targetArg);
  let targetUrl = targetArg;
  let displayTarget = targetArg;
  if (!isUrl) {
    const resolved = resolve(targetArg);
    try {
      await access(resolved);
    } catch {
      console.error(JSON.stringify({ error: `Path does not exist: ${targetArg}` }));
      process.exit(2);
    }
    targetUrl = 'file:///' + resolved.replace(/\\/g, '/');
    displayTarget = basename(resolved);
  }

  const browserBin = findBrowserBinary(explicitBrowser);
  if (!browserBin) {
    console.error(JSON.stringify({
      error: 'No Chromium/Chrome/Edge executable found. Set DEVKIT_BROWSER_PATH or use Playwright MCP.',
      not_verified: ['viewport_overflow', 'computed_contrast', 'touch_targets', 'visual_screenshots'],
    }));
    process.exit(2);
  }

  const viewports = requestedWidths?.length
    ? requestedWidths.map((w) => ({
        name: w >= 1200 ? 'desktop' : w >= 700 ? 'tablet' : 'mobile',
        width: w,
        height: w >= 1200 ? 900 : w >= 700 ? 1024 : 844,
        mobile: w < 500,
      }))
    : DEFAULT_VIEWPORTS;

  if (screenshotsDir) {
    await mkdir(screenshotsDir, { recursive: true });
  }

  const profileDir = await mkdtemp(join(tmpdir(), 'devkit-cdp-'));
  const proc = spawn(
    browserBin,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--remote-debugging-port=0',
      '--user-data-dir=' + profileDir,
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let cdp = null;
  try {
    const wsUrl = await new Promise((resolveWs, rejectWs) => {
      const timer = setTimeout(() => rejectWs(new Error('Browser CDP startup timed out')), 12000);
      proc.stderr.on('data', (chunk) => {
        const match = chunk.toString().match(/DevTools listening on (ws:\/\/[^\s]+)/);
        if (match) {
          clearTimeout(timer);
          resolveWs(match[1]);
        }
      });
      proc.on('error', (err) => {
        clearTimeout(timer);
        rejectWs(err);
      });
      proc.on('exit', (code) => {
        clearTimeout(timer);
        rejectWs(new Error(`Browser exited prematurely with code ${code}`));
      });
    });

    cdp = new CdpClient(wsUrl);
    await cdp.ready;

    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Runtime.enable', {}, sessionId);

    const allFindings = [];
    const viewportMetrics = {};
    const savedScreenshots = [];
    const fullPageScreenshots = [];
    let counter = 0;

    for (const vp of viewports) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      }, sessionId);
      await cdp.send('Page.navigate', { url: targetUrl }, sessionId);
      await new Promise((r) => setTimeout(r, 450));

      const evalRes = await cdp.send('Runtime.evaluate', {
        returnByValue: true,
        expression: buildEvaluateScript(vp.width),
      }, sessionId);

      const data = evalRes?.result?.value || { metrics: {}, issues: [] };
      viewportMetrics[`${vp.name}_${vp.width}`] = data.metrics;

      for (const issue of data.issues) {
        counter++;
        allFindings.push({
          id: `BROW-${String(counter).padStart(3, '0')}`,
          viewport: `${vp.name} (${vp.width}x${vp.height})`,
          file: displayTarget,
          ...issue,
        });
      }

      if (screenshotsDir) {
        const shotBase = resolve(screenshotsDir);
        const shotFile = `${vp.name}-${vp.width}.png`;
        const shotPath = resolve(shotBase, shotFile);
        if (!shotPath.startsWith(shotBase + sep)) {
          throw new Error('Refusing screenshot write outside target directory');
        }
        const shot = await cdp.send(
          'Page.captureScreenshot',
          fullPage ? { format: 'png', captureBeyondViewport: true } : { format: 'png' },
          sessionId
        );
        await writeFile(shotPath, Buffer.from(shot.data, 'base64'));
        savedScreenshots.push(shotPath);
        if (!fullPage && vp.width >= 1200) {
          const fullShotPath = resolve(shotBase, `${vp.name}-${vp.width}-full.png`);
          const fullShot = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true }, sessionId);
          await writeFile(fullShotPath, Buffer.from(fullShot.data, 'base64'));
          fullPageScreenshots.push(fullShotPath);
        } else if (fullPage) {
          fullPageScreenshots.push(shotPath);
        }
      }
    }

    const result = {
      target: targetArg,
      browser: basename(browserBin),
      viewports_checked: viewports.map((v) => `${v.width}x${v.height}`),
      viewport_metrics: viewportMetrics,
      screenshots: savedScreenshots,
      full_page_screenshots: fullPageScreenshots,
      total_findings: allFindings.length,
      findings: allFindings,
    };

    console.log(JSON.stringify(result, null, 2));
    process.exitCode = allFindings.length > 0 ? 1 : 0;
  } finally {
    if (cdp) cdp.close();
    try { proc.kill(); } catch {}
    await rm(profileDir, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((err) => {
  console.error(JSON.stringify({ error: err.message }));
  process.exit(2);
});
