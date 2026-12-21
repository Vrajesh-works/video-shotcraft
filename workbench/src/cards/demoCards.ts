import type { CardDef } from "./types";
import { DEMO_MODULES } from "./demo-index";
import { DEMO_CATEGORIES, DEMO_META } from "./demoMeta";

/** Shot card motion library: every demos/<category>/<card>/<Stem>.tsx is wired in (scripts/gen-index.mjs generates a static index).
 *  The inclusion rule matches assets/scripts/smoke-render-demos.py: the file exports both `<Stem>: React.FC`
 *  and a `*_DURATION` / `*_DUR` constant. Demos are driven by top-level constants and take no props, so the schema is empty;
 *  once on a track they can be trimmed / retimed / frozen / layer-transformed. For per-property tuning, lift the CONFIG constants into props + schema
 *  (pattern in references/workbench.md).
 *  Cards with motion-lab lineage (DesignStage + useT) normalise time to the Sequence length: a longer clip slows the animation;
 *  other cards run on absolute frames: past the original length the last frame holds. */
export const DEMO_CARDS: CardDef[] = DEMO_MODULES.map((m) => {
  const meta = DEMO_META[m.stem];
  return {
    id: `demo:${m.stem}`,
    name: meta?.name ?? m.stem,
    category: meta?.category ?? "Motion library",
    durationInFrames: Math.max(2, Math.round(m.duration)),
    component: m.component,
    schema: [],
    accent: "#c58a2a",
  };
});

export { DEMO_CATEGORIES };
