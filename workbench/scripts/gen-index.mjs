#!/usr/bin/env node
// Generates static indexes and local manifests (none are committed; the npm prepare hook and the
// dev/build/studio pre-hooks all run this script):
//   src/cards/demo-index.ts   static index of the demos/ shot-card components (works with webpack and Vite; the Remotion CLI does not understand import.meta.glob)
//   src/cards/legacy-index.ts compatibility index for retired demos (never shown in the library)
//   src/cards/demoMeta.ts     demo -> display name / category (derived from the demos/<category>/<slug>/ folder layout)
//   src/mediaManifest.ts      manifest of public/ media (including downloaded Freesound SFX) plus the BGM library
//   src/projMeta.ts           metadata of the linked project, if any
// It also makes sure the repo-level links under public/ are in place:
// bgmlib -> assets/audio/bgm, and textures/live (demo texture fallback -> demos/_textures).
import {
  existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, readlinkSync, realpathSync, statSync, unlinkSync, writeFileSync,
} from "node:fs";
import { dirname, extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { linkDir, restoreGitSymlink } from "./link.mjs";

const wb = join(dirname(fileURLToPath(import.meta.url)), "..");
const repo = join(wb, "..");
const banner = "// Generated, do not edit: node scripts/gen-index.mjs\n";
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

// -- repo-level links (relative symlinks, idempotent) --
const ensureLink = (linkPath, target) => {
  const abs = join(dirname(linkPath), target);
  if (!existsSync(abs)) return false;
  try {
    const st = lstatSync(linkPath);
    if (st.isSymbolicLink()) unlinkSync(linkPath);
    else return true; // a real file or directory (linked in by a project): leave it alone
  } catch { /* does not exist */ }
  mkdirSync(dirname(linkPath), { recursive: true });
  linkDir(target, linkPath);
  return true;
};
const publicDir = join(wb, "public");
mkdirSync(publicDir, { recursive: true });
// Remove only the retired repository link, including when its target is gone.
// Never remove a user-owned directory or a link to another collection.
try {
  const oldSfx = join(publicDir, "sfxlib");
  if (lstatSync(oldSfx).isSymbolicLink() && readlinkSync(oldSfx) === "../../assets/audio/sfx") unlinkSync(oldSfx);
} catch (error) { if (error.code !== "ENOENT") throw error; }
ensureLink(join(publicDir, "bgmlib"), "../../assets/audio/bgm");
// Separate namespace: never write legacy screenshots into a user-linked public/textures.
ensureLink(join(publicDir, "legacy-textures"), "../../demos/_legacy/_textures");
// demo texture fallback: when the project ships its own public/textures, the project wins (nothing is written into the project folder)
{
  const tex = join(publicDir, "textures");
  let texIsLink = false;
  try { texIsLink = lstatSync(tex).isSymbolicLink(); } catch { /* none */ }
  if (!texIsLink && !existsSync(join(tex, "live"))) ensureLink(join(tex, "live"), "../../../demos/_textures");
}

// -- demo index: a file that exports `<Stem>: React.FC` (a component with no required props) is picked up --
// Duration lookup chain: an exported `*_DURATION|*_DUR` constant (same rule as assets/scripts/smoke-render-demos.py, the most reliable)
//   -> the `NNNf` in the "Duration:" line of the shot card markdown
//   -> an unexported `const *DUR*|TOTAL|*END = N` inside the file -> default 150f (a clip can still be trimmed or frozen; motion-lab style cards normalise to the clip length)
const DUR_PAT = /export const (\w+_DURATION|\w+_DUR)\s*=/;
const MATERIAL_REQUIRED = new Set(["ClipCardLooping"]); // needs a real mp4, cannot be generated automatically
const demosDir = join(wb, "demosrc");
if (restoreGitSymlink(demosDir)) {
  console.log("demosrc was checked out by git as a plain file (core.symlinks=false); rebuilt it as a directory link.");
  console.log("git status will show workbench/demosrc as deleted; do not commit that. Hide it with: git update-index --skip-worktree workbench/demosrc");
}
const framesIn = (text) => { const m = text && /(\d{2,4})\s*f\b/.exec(text); return m ? Number(m[1]) : 0; };
const cardMdFrames = (category, slug) => {
  try { const md = readFileSync(join(repo, "references/shots", category, `${slug}.md`), "utf8"); const m = /^Duration:\s*(.*)$/mi.exec(md); return framesIn(m?.[1]); } catch { return 0; }
};
const demos = [];
const walkDemos = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.name.startsWith("_") || e.name.startsWith(".")) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) { walkDemos(p); continue; }
    if (!e.name.endsWith(".tsx")) continue;
    const stem = e.name.replace(/\.tsx$/, "");
    if (MATERIAL_REQUIRED.has(stem)) continue;
    const src = readFileSync(p, "utf8");
    if (!new RegExp(`export const ${stem}\\s*:\\s*React\\.FC\\s*=`).test(src)) continue;
    const rel = relative(demosDir, p).replace(/\.tsx$/, "").split(sep).join("/");
    const [category, slug] = rel.split("/");
    const m = DUR_PAT.exec(src);
    let durExport = m?.[1];
    let duration = 0;
    let durationSource = "export";
    if (!durExport) {
      duration = cardMdFrames(category, slug); durationSource = "card";
      if (!duration) {
        const im = /^const ([A-Z][A-Z0-9_]*(?:DUR|TOTAL|_END|FRAMES)[A-Z0-9_]*)\s*=\s*(\d+)\s*;/m.exec(src);
        if (im) { duration = Number(im[2]); durationSource = "inline"; }
      }
      if (!duration) { duration = 150; durationSource = "default"; }
    }
    demos.push({ stem, durExport, duration, durationSource, rel, category, slug });
  }
};
walkDemos(demosDir);
{
  const dupes = demos.map((d) => d.stem).filter((s, i, a) => a.indexOf(s) !== i);
  if (dupes.length) throw new Error(`duplicate demo component names (card ids use the component name, so it must be unique): ${[...new Set(dupes)].join(", ")}`);
}
writeFileSync(
  join(wb, "src/cards/demo-index.ts"),
  banner +
    'import type React from "react";\n' +
    demos
      .map((d, i) => `import { ${d.stem} as c${i}${d.durExport ? `, ${d.durExport} as d${i}` : ""} } from "@demos/${d.rel}";`)
      .join("\n") +
    `\n\nexport type DemoModule = {
  stem: string;
  slug: string;
  component: React.ComponentType<Record<string, unknown>>;
  duration: number;
  /** Duration source: export = exported by the demo / card = shot card markdown / inline = constant inside the file / default = 150f */
  durationSource: "export" | "card" | "inline" | "default";
};

export const DEMO_MODULES: DemoModule[] = [
` +
    demos
      .map((d, i) => `  { stem: "${d.stem}", slug: "${d.slug}", component: c${i} as unknown as React.ComponentType<Record<string, unknown>>, duration: ${d.durExport ? `d${i}` : d.duration}, durationSource: "${d.durationSource}" },`)
      .join("\n") +
    "\n];\n",
);

const ACRONYMS = { ui: "UI", sfx: "SFX", bgm: "BGM", "3d": "3D", ai: "AI" };
const titleCase = (kebab) =>
  kebab.split("-").filter(Boolean).map((w) => ACRONYMS[w] ?? w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
// -- frozen compatibility index for old projects: not counted in demos / meta / the library --
const legacyDir = join(demosDir, "_legacy");
const legacy = JSON.parse(readFileSync(join(legacyDir, "manifest.json"), "utf8")).cards;
const legacyStems = new Set();
for (const card of legacy) {
  if (!/^\w+$/.test(card.stem) || !/^[a-z0-9-]+\/[a-z0-9-]+\/\w+$/.test(card.path)
      || !Number.isInteger(card.duration) || card.duration < 2 || legacyStems.has(card.stem))
    throw new Error(`invalid legacy demo definition: ${card.stem}`);
  const src = readFileSync(join(legacyDir, `${card.path}.tsx`), "utf8");
  if (!new RegExp(`export const ${card.stem}\\s*:\\s*React\\.FC\\s*=`).test(src))
    throw new Error(`legacy demo export missing: ${card.stem}`);
  legacyStems.add(card.stem);
}
writeFileSync(
  join(wb, "src/cards/legacy-index.ts"),
  banner + 'import type React from "react";\n' +
    legacy.map((c, i) => `import { ${c.stem} as c${i} } from "@demos/_legacy/${c.path}";`).join("\n") +
    `\n\nexport const LEGACY_DEMO_MODULES: {
  stem: string; name: string; category: string; duration: number;
  component: React.ComponentType<Record<string, unknown>>;
}[] = [\n` +
    legacy.map((c, i) => `  { ...${JSON.stringify({ stem: c.stem, name: `${titleCase(c.path.split("/")[1])} \u00b7 ${c.stem}`, category: titleCase(c.path.split("/")[0]), duration: c.duration })}, component: c${i} as unknown as React.ComponentType<Record<string, unknown>> },`).join("\n") +
    "\n];\n",
);

// -- demo metadata: derived from the folder layout and the demo slug (no external catalogue) --
const filesPerSlug = new Map();
for (const d of demos) filesPerSlug.set(d.slug, (filesPerSlug.get(d.slug) ?? 0) + 1);
const meta = {};
for (const d of demos) {
  const card = titleCase(d.slug);
  meta[d.stem] = {
    name: filesPerSlug.get(d.slug) === 1 ? card : `${card} \u00b7 ${d.stem}`,
    card,
    category: titleCase(d.category),
    categoryKey: d.category,
  };
}
const categories = [...new Set(demos.map((d) => d.category))].sort().map(titleCase);
writeFileSync(
  join(wb, "src/cards/demoMeta.ts"),
  banner +
    "// demo component name -> display name / shot card / category (derived from demos/<category>/<slug>/)\n" +
    `export type DemoMeta = { name: string; card: string; category: string; categoryKey: string };\n` +
    `export const DEMO_META: Record<string, DemoMeta> = ${JSON.stringify(meta, null, 2)};\n\n` +
    `/** Categories that contain at least one demo, alphabetical. */\nexport const DEMO_CATEGORIES: string[] = ${JSON.stringify(categories)};\n`,
);

// -- media manifest: scan public/ (project media arrives through symlinks; bgmlib is listed separately) --
const KIND = {
  ".mp4": "video", ".webm": "video", ".mov": "video",
  ".png": "image", ".jpg": "image", ".jpeg": "image", ".webp": "image", ".gif": "image", ".svg": "image",
  ".wav": "audio", ".mp3": "audio", ".m4a": "audio", ".aac": "audio", ".ogg": "audio", ".flac": "audio",
};
const SKIP_TOP = new Set(["bgmlib", "legacy-textures"]);
const media = [];
const walk = (dir, rel) => {
  let ents;
  try { ents = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents.sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.name.startsWith(".")) continue;
    const p = join(dir, e.name);
    const r = rel ? `${rel}/${e.name}` : e.name;
    let st;
    try { st = statSync(p); } catch { continue; } // broken symlink: skip (statSync follows links)
    if (st.isDirectory()) { if (!rel && SKIP_TOP.has(e.name)) continue; walk(p, r); }
    else {
      const kind = KIND[extname(e.name).toLowerCase()];
      if (kind) media.push({ file: r, dir: rel, name: e.name, kind });
    }
  }
};
walk(publicDir, "");
const listAudio = (sub) => {
  const out = [];
  const base = join(publicDir, sub);
  if (!existsSync(base)) return out;
  const push = (rel, cat) => {
    const name = rel.split("/").pop();
    if (KIND[extname(name).toLowerCase()] === "audio") out.push({ file: `${sub}/${rel}`, cat, name: name.replace(/\.[^.]+$/, "") });
  };
  for (const e of readdirSync(base, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.name.startsWith(".")) continue;
    let isDir = false;
    try { isDir = statSync(join(base, e.name)).isDirectory(); } catch { continue; }
    if (isDir) {
      for (const f of readdirSync(join(base, e.name)).sort()) if (!f.startsWith(".")) push(`${e.name}/${f}`, e.name);
    } else push(e.name, "");
  }
  return out;
};
const bgmLib = listAudio("bgmlib");
writeFileSync(
  join(wb, "src/mediaManifest.ts"),
  banner +
    "// Manifest of project public/ media: scanned from the local public/ links (not committed)\n" +
    'export type MediaItem = { file: string; dir: string; name: string; kind: "video" | "image" | "audio" };\n' +
    `export const MEDIA_ITEMS: MediaItem[] = ${JSON.stringify(media, null, 2)};\n\n` +
    "export type LibAudio = { file: string; cat: string; name: string };\n" +
    "/** Repo BGM library assets/audio/bgm/ (linked as public/bgmlib) */\n" +
    `export const BGM_LIB: LibAudio[] = ${JSON.stringify(bgmLib, null, 2)};\n`,
);

// -- metadata of the linked project --
const projLink = join(wb, "proj");
const projLinked = existsSync(projLink);
let projDir = "";
let hasManifest = false;
if (projLinked) {
  try { projDir = dirname(realpathSync(projLink)); } catch { projDir = ""; }
  hasManifest = existsSync(join(projLink, "workbench.ts")) || existsSync(join(projLink, "workbench.tsx"));
}
writeFileSync(
  join(wb, "src/projMeta.ts"),
  banner +
    "// Linked project: generated from the local proj link (not committed)\n" +
    `export const PROJ_LINKED = ${projLinked};\n` +
    `/** Project root (parent of src/; empty when not linked) */\nexport const PROJ_DIR = ${JSON.stringify(projDir)};\n` +
    `/** Whether the project provides a src/workbench.ts manifest (without one it only works as a media library and decompose-import is unavailable) */\nexport const PROJ_HAS_MANIFEST = ${hasManifest};\n`,
);

const srcCount = demos.reduce((a, d) => ((a[d.durationSource] = (a[d.durationSource] ?? 0) + 1), a), {});
console.log(
  `gen-index: ${demos.length} demo cards (duration sources ${JSON.stringify(srcCount)})` +
    `, ${media.length} project media files (including project audio), BGM ${bgmLib.length}` +
    `, project ${projLinked ? `${projDir}${hasManifest ? "" : " (no workbench.ts manifest)"}` : "not linked"}`,
);
