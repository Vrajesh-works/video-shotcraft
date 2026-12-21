import type React from "react";
import type { PropField } from "./types";

/** Film project manifest: the project exports `WORKBENCH: WorkbenchManifest` from `src/workbench.ts`,
 *  and the workbench uses it to split the film into multi-track clips (shots / transitions / captions / overlays / SFX / music).
 *  The structure is plain data plus component references; the project file does not need to import this file (structural compatibility is enough).
 *  All time values are **absolute frames**, matching <Sequence from durationInFrames> in Main.tsx one to one. */

export type ManifestUnit = {
  /** Key into a theme's unitDefaults; omitted for components without theme support. */
  themeKey?: string;
  /** Unique id (shot id / transition index ...); after import it becomes part of the clip label */
  id: string;
  /** Name shown on the timeline (defaults to id) */
  label?: string;
  /** Absolute start frame */
  from: number;
  /** Frame count */
  duration: number;
  component: React.ComponentType<Record<string, unknown>>;
  /** Props actually passed in the film (= the initial values of the clip properties) */
  props?: Record<string, unknown>;
  /** Editable properties; empty by default = the unit can only change timing / speed / layers */
  schema?: PropField[];
  /** Prop name that receives the clip source length (such as "duration" / "dur"), see CardDef.durationProp */
  durationProp?: string;
  /** Units sharing one card write the same cardId (for example four title cards that are all PaperTitleCard); by default units are grouped by component reference */
  cardId?: string;
  /** Card name (shown in the library; units with the same cardId take the first non-empty value) */
  cardName?: string;
  accent?: string;
};

export type ManifestAudio = {
  from: number;
  /** Frame count; defaults to 90 (aligned with the default SFX Sequence length in Main.tsx) */
  duration?: number;
  /** Path under public/, e.g. "audio/whoosh-big.mp3" */
  src: string;
  volume: number;
  label?: string;
};

export type WorkbenchManifest = {
  /** Optional visual presets. Existing manifests require no changes. */
  themes?: ManifestTheme[];
  defaultTheme?: string;
  /** Prop injected into themed components in both preview and export. */
  themeProp?: string;
  paletteProp?: string;
  name: string;
  fps: number;
  width: number;
  height: number;
  /** Total frames of the film */
  total: number;
  /** Stage background colour (the background of the outermost AbsoluteFill in Main) */
  background?: string;
  /** Version number (optional). If given it decides "is this the same version of the film"; otherwise a hash of the manifest content is used
   *  (timetable / label / props / unit-to-card grouping topology / component displayName / SFX table), and a change in any of them counts as a new version */
  revision?: string;
  shots: ManifestUnit[];
  /** Transition layer (flash / light bar ...) */
  transitions?: ManifestUnit[];
  /** Captions / narration strips */
  captions?: ManifestUnit[];
  /** Overlays present for the whole film (grid / vignette / watermark ...) */
  overlays?: ManifestUnit[];
  sfx?: ManifestAudio[];
  bgm?: ManifestAudio[];
  /** Z order of the overlay layers (top to bottom); defaults to transitions > captions > overlays, matching the Ink Press template */
  order?: ("transitions" | "captions" | "overlays")[];
  /** Original film composition (the whole Main); registered in Studio as ProjOriginal for frame-by-frame comparison with the import */
  original?: React.ComponentType<Record<string, unknown>>;
};

export type ManifestTheme = {
  palette?: Record<string, string>;
  id: string;
  /** Plain display name; shown as written */
  label: string;
  background?: string;
  unitDefaults?: Record<string, Record<string, unknown>>;
};

export const UNIT_KINDS = ["shot", "transition", "caption", "overlay"] as const;
export type UnitKind = (typeof UNIT_KINDS)[number];

export const unitsOf = (m: WorkbenchManifest, kind: UnitKind): ManifestUnit[] =>
  kind === "shot" ? m.shots : (m[`${kind}s`] ?? []);

/** Unit to card id grouping: an explicit cardId wins; otherwise units sharing the same component **reference** share one card, and the card id is the id of the first unit of the group
 *  (`proj:<kind>:<cardId|first unit id>`). projectCards builds cards and the content hash below uses this same grouping,
 *  so a change that only shows up in the reference relationship (a unit switching component; most components have no displayName) also changes the hash,
 *  and clips in an old save that point at the old card are not carried forward to render the wrong component */
export const groupUnits = (m: WorkbenchManifest): Map<ManifestUnit, string> => {
  const out = new Map<ManifestUnit, string>();
  for (const kind of UNIT_KINDS) {
    const groups = new Map<unknown, ManifestUnit[]>();
    for (const u of unitsOf(m, kind)) {
      const k = u.cardId ?? u.component;
      const g = groups.get(k);
      if (g) g.push(u);
      else groups.set(k, [u]);
    }
    // One id per group. When an explicit cardId collides with the "first unit id" of another group, or unit ids repeat, the group that appears later gets a
    // `~2`/`~3` suffix in order (the naming stays a deterministic function of the manifest, so the hash is stable), and the console reminds the author to change the id
    const used = new Set<string>();
    for (const units of groups.values()) {
      const base = `proj:${kind}:${units[0].cardId ?? units[0].id}`;
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}~${n}`;
      if (id !== base)
        console.warn(`[workbench] manifest card id collision: ${base} is already used by another group of units, this group uses ${id}. Give the unit a different id or write an explicit cardId`);
      used.add(id);
      for (const u of units) out.set(u, id);
    }
  }
  return out;
};

/** FNV-1a 32-bit, 8 hex digits: enough to tell whether the content changed, not for security */
const fnv1a = (s: string) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
};

/** Canonical string of the serialisable part of the manifest: it covers everything that gets copied into ClipData or decides which card a clip points at:
 *  timing / label / props / durationProp / grouped card id (see groupUnits) / audio table.
 *  Components contribute only an explicit displayName (.name is rewritten by HMR / minification, and including it would make dev and build mistake the same film for a new version
 *  and needlessly discard user edits); changes of component reference show up through the card id topology */
const canonical = (m: WorkbenchManifest): string => {
  const cardOf = groupUnits(m);
  const unit = (u: ManifestUnit) =>
    [
      cardOf.get(u) ?? "", u.id, u.label ?? "", u.from, u.duration, u.durationProp ?? "",
      (u.component as { displayName?: string }).displayName ?? "", JSON.stringify(u.props ?? {}),
      ...(u.themeKey ? [u.themeKey] : []),
    ].join("|");
  const audio = (kind: string, a: ManifestAudio) => [kind, a.from, a.duration ?? "", a.src, a.volume, a.label ?? ""].join("|");
  return [
    m.name, m.fps, m.width, m.height, m.total, m.background ?? "", (m.order ?? []).join(","),
    ...(m.themes ? [JSON.stringify(m.themes), m.defaultTheme ?? '', m.themeProp ?? ''] : []),
    ...UNIT_KINDS.flatMap((kind) => unitsOf(m, kind).map(unit)),
    ...(m.sfx ?? []).map((a) => audio("sfx", a)),
    ...(m.bgm ?? []).map((a) => audio("bgm", a)),
  ].join("\n");
};

/** Stable identifier of "which version of the film": stored in ProjectData.source, and `?import=project` uses it to decide whether a save is stale */
export const manifestKey = (m: WorkbenchManifest) =>
  `${m.name}@${m.total}f#${m.revision ?? fnv1a(canonical(m))}`;
