#!/usr/bin/env node
// Import result vs original film, frame by frame: proves that "split by manifest, then recompose" does not change the picture.
//
//   node scripts/parity.mjs [--frames 150,240,470,1000] [--tolerance 2]
//
// Renders PNGs of the same frame from ProjImported (the workbench project just imported from the manifest, unchanged)
// and ProjOriginal (the film project own Main) into .parity/, then compares them pixel by pixel with PIL (share of pixels whose per-channel difference exceeds the tolerance).
// Prerequisites: the film is linked with `node scripts/open.mjs <project>`, the manifest provides `original`, and python/python3 + Pillow are available.
// It bundles once and renders many frames (remotion still re-bundles every time, so 8 frames would run the bundle eight times).
// Exit codes: 0 all identical; 1 some frame differs; 2 no conclusion (missing prerequisite / comparison not run). It never reports a false green.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, cpSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const wb = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const FRAMES = opt("frames", "150,240,470,1000").split(",").map(Number);
const TOL = Number(opt("tolerance", "2"));

if (!existsSync(join(wb, "proj", "workbench.ts"))) {
  console.error("No film project with a manifest is linked: run node scripts/open.mjs <project dir> first");
  process.exit(2);
}
// Check the comparison dependencies first, so you do not render a pile of frames only to find they cannot be compared (on Windows it is usually python rather than python3)
const pythonCommands = process.platform === "win32" ? ["python", "python3"] : ["python3", "python"];
const python = pythonCommands.find((c) => spawnSync(c, ["-c", "import PIL"], { encoding: "utf8" }).status === 0);
if (!python) {
  console.error("parity needs python + Pillow for the pixel comparison: pip install pillow");
  process.exit(2);
}

// The Remotion static server refuses symlinks: same as the export flow, dereference and sync into .render-public first
const out = join(wb, ".parity");
mkdirSync(out, { recursive: true });
const renderPublic = join(wb, ".render-public");
try {
  rmSync(renderPublic, { recursive: true, force: true });
  mkdirSync(renderPublic, { recursive: true });
  cpSync(join(wb, "public"), renderPublic, {
    recursive: true,
    dereference: true,
    filter: () => true, // keeps cpSync on its JS path so broken symlinks are reported
  });
} catch (e) {
  console.error("Media sync failed (cannot dereference public/):", e);
  process.exit(2);
}

console.log("bundling…");
const serveUrl = await bundle({
  entryPoint: join(wb, "src/remotion/index.ts"),
  publicDir: renderPublic,
  // Same aliases as remotion.config.ts (the programmatic API does not read remotion.config.ts)
  webpackOverride: (c) => ({
    ...c,
    resolve: {
      ...c.resolve,
      symlinks: false,
      alias: { ...(c.resolve?.alias ?? {}), "@proj": join(wb, "proj"), "@demos": join(wb, "demosrc") },
    },
  }),
});

const render = async (id, frame) => {
  const composition = await selectComposition({ serveUrl, id, inputProps: {} });
  const output = join(out, `${id}-f${frame}.png`);
  await renderStill({ composition, serveUrl, output, frame, imageFormat: "png", chromiumOptions: { gl: "angle" } });
  return output;
};

const PY_DIFF = `
import sys
from PIL import Image, ImageChops
a = Image.open(sys.argv[1]).convert("RGB"); b = Image.open(sys.argv[2]).convert("RGB")
if a.size != b.size:
    print("SIZE", a.size, b.size); sys.exit(3)
d = ImageChops.difference(a, b)
px = d.getdata(); tol = int(sys.argv[3])
bad = sum(1 for p in px if max(p) > tol)
print(bad, a.size[0] * a.size[1], max(max(p) for p in px))
`;

const results = []; // { f, verdict: "same" | "diff" | "inconclusive", detail }
for (const f of FRAMES) {
  const [a, b] = await Promise.all([render("ProjImported", f), render("ProjOriginal", f)]);
  const py = spawnSync(python, ["-c", PY_DIFF, a, b, String(TOL)], { encoding: "utf8" });
  if (py.status !== 0) {
    const detail = (py.stdout + py.stderr).trim().split("\n").pop() ?? "";
    results.push({ f, verdict: "inconclusive", detail });
    console.log(`f${f}: ? comparison not completed (${detail || `python exit code ${py.status}`})`);
    continue;
  }
  const [bad, total, maxd] = py.stdout.trim().split(/\s+/).map(Number);
  if (![bad, total, maxd].every(Number.isFinite) || total <= 0) {
    results.push({ f, verdict: "inconclusive", detail: `comparison output could not be parsed: ${py.stdout.trim()}` });
    console.log(`f${f}: ? comparison output could not be parsed`);
    continue;
  }
  const ratio = bad / total;
  const same = ratio < 0.001; // A pixel difference below one part in a thousand counts as identical (anti-aliasing / font rasterisation noise)
  results.push({ f, verdict: same ? "same" : "diff", detail: `${bad}/${total}` });
  console.log(`f${f}: ${same ? "✓ identical" : "✗ differs"}  differing pixels ${bad}/${total} (${(ratio * 100).toFixed(3)}%), max channel difference ${maxd}`);
}

const diff = results.filter((r) => r.verdict === "diff");
const inconclusive = results.filter((r) => r.verdict === "inconclusive");
if (inconclusive.length) {
  console.log(`\n${inconclusive.length}/${results.length} frames could not be compared, so no conclusion holds (this is not "identical"). PNGs in ${out}`);
  process.exit(2);
}
if (diff.length) {
  console.log(`\n${diff.length}/${results.length} frames differ, PNGs in ${out}`);
  process.exit(1);
}
console.log(`\nall ${results.length} frames identical, PNGs in ${out}`);
