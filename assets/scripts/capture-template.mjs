// capture-template.mjs: template for the capture script that turns real product pages into three kinds of promo film assets
// Generic page screenshot pipeline template: BASE / output directory / routes / selectors are all promoted to CONFIG
//
// Produces three kinds of assets (the full source of material for the promo film's 3D page planes):
//   1. A full-page 2x screenshot of each route (deviceScaleFactor: 2, so textures in the 3D scene do not look blurry)
//   2. per-element cutouts (element-level PNGs, with omitBackground transparent cutouts, for "floating UI chips")
//   3. layout.json (the bbox of each element in the full-page coordinate system, so animation can position things by the real layout)
//
// Usage:
//   node capture-template.mjs
//
// Prerequisites (all three are hard requirements):
//   1. The target product runs locally (CONFIG.BASE is reachable);
//   2. npm i puppeteer (the only dependency of this script);
//   3. [Red line] Inject fake data first: before capturing, the page must already be filled with "fictional but realistic" demo data.
//      Shots of an empty database or lorem ipsum are scrap; real customer data must never be used in a film.
//      Do the data seeding first (seed script / fixture environment), check that the page looks right by eye, then run this script.
//
// Adaptation guide: only edit the CONFIG below. Each page entry = one route;
// boxes only record coordinates (into layout.json), cutouts record coordinates + save an element PNG.

import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// ======================================================================
// CONFIG: edit for the target product (the values below are an example for an imaginary "acme-crm" product)
// ======================================================================
const CONFIG = {
  // Local address of the target product (start the product first)
  BASE: 'http://localhost:3000',

  // Output directory for screenshots and layout.json (relative to this script's directory; usually points to
  // the Remotion project's public/textures/live, to be referenced by staticFile())
  OUT_DIR: '../../public/textures/live',
  LAYOUT_JSON: '../../src/live-layout.json',

  // Viewport: 1920x1080 @2x is the rule-of-thumb value for 3D page plane textures
  VIEWPORT: { width: 1920, height: 1080, deviceScaleFactor: 2 },

  // Extra settle time in milliseconds after each page navigation (wait for fonts / async data; see settle())
  SETTLE_MS: 600,

  // Route list: each entry = one page to capture
  PAGES: [
    {
      name: 'home',                 // the key in layout.json, and also the file name prefix of the full-page screenshot
      path: '/',                    // route relative to BASE
      // waitMs: 1500,              // optional: extra wait for this page (e.g. real-time collaboration data sync)
      // elements that only record coordinates and produce no image (go into layout.<name>.boxes.<key>)
      boxes: [
        // all: true → record an array of bboxes for all matching elements; otherwise only the first
        { key: 'sections', selector: 'main h2', all: true },
      ],
      // Element-level screenshots (cutout PNG + bbox). omitBackground: true gives a transparent background,
      // used for UI chips that must "float" above the page plane and are composited with their own material
      cutouts: [
        { name: 'nav', selector: 'header, [role="banner"]' },
        { name: 'card', selector: 'article', all: true, max: 12 },       // card1.png, card2.png…
        { name: 'float-search', selector: 'input', parent: true, omitBackground: true },
        { name: 'float-filter', selector: 'main button', omitBackground: true },
      ],
      // Optional: set some elements to visibility:hidden and then take another full-page image,
      // as the empty base plate for an "elements fly in" shot (<name>-empty.png)
      hideForEmptyPlate: 'article',
    },
    {
      name: 'detail',
      // The detail page route hardcodes the id of one demo record (an imaginary example; replace it with the id of
      // a fake data entity injected into your product)
      path: '/customers/demo-0001',
      boxes: [
        { key: 'rows', selector: 'table tbody tr, [role="row"]', all: true, max: 8 },
      ],
      cutouts: [],
      // Optional: an interaction run in the page before the screenshot (e.g. opening a tab);
      // after it returns, wait an extra interactWaitMs and then take one more full-page image, <name>-after.png
      interact: () => {
        const tab = [...document.querySelectorAll('button, [role="tab"], a')]
          .find((e) => /Orders/.test(e.textContent ?? ''));
        if (tab) { tab.click(); return true; }
        return false;
      },
      interactWaitMs: 800,
    },
    {
      name: 'reports',
      path: '/reports/weekly',
      waitMs: 1500, // e.g. wait for editor / collaborative document content to sync in
      boxes: [
        { key: 'paras', selector: '.ProseMirror > p', all: true },
      ],
      cutouts: [],
    },
  ],
};
// ======================================================================
// The generic capture logic follows, which normally needs no changes
// ======================================================================

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, CONFIG.OUT_DIR);
const layoutPath = path.resolve(here, CONFIG.LAYOUT_JSON);
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(path.dirname(layoutPath), { recursive: true });

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport(CONFIG.VIEWPORT);

// Wait for fonts to load, then settle briefly, to avoid capturing a FOUT / skeleton screen
const settle = async () => {
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, CONFIG.SETTLE_MS));
};

// Convert an element bbox to the full-page coordinate system (the coordinate system of a fullPage screenshot)
const pageBox = (el) =>
  el.evaluate((e) => {
    const r = e.getBoundingClientRect();
    return { x: r.x + window.scrollX, y: r.y + window.scrollY, w: r.width, h: r.height };
  });

const layout = { pageW: CONFIG.VIEWPORT.width };

for (const pg of CONFIG.PAGES) {
  await page.goto(`${CONFIG.BASE}${pg.path}`, { waitUntil: 'networkidle0' });
  await settle();
  if (pg.waitMs) await new Promise((r) => setTimeout(r, pg.waitMs));

  const entry = { pageH: await page.evaluate(() => document.documentElement.scrollHeight) };
  layout[pg.name] = entry;

  // ---- 1. Full-page 2x screenshot ----
  await page.screenshot({ path: `${outDir}/${pg.name}-full.png`, fullPage: true });
  console.log(`captured ${pg.name}-full`, entry.pageH);

  // ---- 2. boxes: record coordinates only ----
  entry.boxes = {};
  for (const b of pg.boxes ?? []) {
    const els = await page.$$(b.selector);
    const picked = b.all ? els.slice(0, b.max ?? els.length) : els.slice(0, 1);
    const boxes = [];
    for (const el of picked) boxes.push(await pageBox(el));
    entry.boxes[b.key] = b.all ? boxes : boxes[0] ?? null;
    console.log(`  boxes.${b.key}:`, boxes.length);
  }

  // ---- 3. cutouts: element PNG + bbox ----
  entry.cutouts = [];
  for (const c of pg.cutouts ?? []) {
    let els = await page.$$(c.selector);
    if (c.parent) {
      // take the parent container of the matched element (e.g. the rounded shell of an input)
      const parents = [];
      for (const el of els) {
        const h = await el.evaluateHandle((e) => e.parentElement);
        const p = h.asElement();
        if (p) parents.push(p);
      }
      els = parents;
    }
    const picked = c.all ? els.slice(0, c.max ?? els.length) : els.slice(0, 1);
    for (let i = 0; i < picked.length; i++) {
      const file = c.all ? `${c.name}${i + 1}.png` : `${c.name}.png`;
      const bb = await pageBox(picked[i]);
      try {
        await picked[i].screenshot({
          path: `${outDir}/${file}`,
          omitBackground: !!c.omitBackground,
        });
      } catch (e) {
        console.log(`  cutout miss ${file}:`, e.message);
        continue;
      }
      entry.cutouts.push({ file, ...bb });
      console.log(`  captured ${file}`, bb);
    }
    if (picked.length === 0) console.log(`  cutout miss ${c.name} (no match: ${c.selector})`);
  }

  // ---- 4. Extra full-page image after an in-page interaction (optional) ----
  if (pg.interact) {
    const did = await page.evaluate(pg.interact);
    if (did) {
      await new Promise((r) => setTimeout(r, pg.interactWaitMs ?? 800));
      await page.screenshot({ path: `${outDir}/${pg.name}-after.png`, fullPage: true });
      entry.afterPageH = await page.evaluate(() => document.documentElement.scrollHeight);
      console.log(`captured ${pg.name}-after`);
    }
  }

  // ---- 5. Empty base plate (optional): hide elements and capture once more, for fly-in shots ----
  if (pg.hideForEmptyPlate) {
    await page.evaluate((sel) => {
      document.querySelectorAll(sel).forEach((el) => { el.style.visibility = 'hidden'; });
    }, pg.hideForEmptyPlate);
    await page.screenshot({ path: `${outDir}/${pg.name}-empty.png`, fullPage: true });
    console.log(`captured ${pg.name}-empty`);
    // Restore, so later steps on the same page are not affected (in the current implementation this step is already the last step of the page)
    await page.evaluate((sel) => {
      document.querySelectorAll(sel).forEach((el) => { el.style.visibility = ''; });
    }, pg.hideForEmptyPlate);
  }
}

fs.writeFileSync(layoutPath, JSON.stringify(layout, null, 1));
console.log('wrote', layoutPath);
await browser.close();
