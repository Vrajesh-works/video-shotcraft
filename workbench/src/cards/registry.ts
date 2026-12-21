import type { CardDef } from "./types";
import type { ClipData } from "../types";
import { textBasicCard } from "./text-basic";
import { titleCardCard } from "./inkpress/title-card";
import { captionStripCard } from "./inkpress/caption-strip";
import { flashCutCard } from "./inkpress/flash-cut";
import { audioClipCard, imageClipCard, videoClipCard } from "./media-cards";
import { BG_CARDS } from "./background-cards";
import { DEMO_CARDS } from "./demoCards";
import { PROJECT_CARDS } from "./projectCards";
import { LEGACY_CARDS } from "./legacyCards";
import { buildCardRegistry } from "./buildRegistry";

/** Registry (first id wins):
 *  - Native workbench cards: generic text / Ink Press title card / caption strip / flash transition (all schema-parameterised)
 *  - Media cards: audio / video / image (project public/ and the repo SFX library both use them)
 *  - Background cards
 *  - Film unit cards: shots / transitions / captions / overlays from the linked project workbench.ts manifest
 *  - Motion library: every demo component under demos/ (static index from gen-index)
 *  - Legacy compatibility cards: only in CARDS, not in CARD_LIST used by the library and Studio */
const ALL: CardDef[] = [
  textBasicCard,
  titleCardCard,
  captionStripCard,
  flashCutCard,
  audioClipCard,
  videoClipCard,
  imageClipCard,
  ...BG_CARDS,
  ...PROJECT_CARDS,
  ...DEMO_CARDS,
];

const registry = buildCardRegistry(ALL, LEGACY_CARDS);
export const CARD_LIST: CardDef[] = registry.cardList;
export const CARDS: Record<string, CardDef> = registry.cards;

export const isVisualClip = (clip: ClipData) => {
  const card = CARDS[clip.cardId];
  return !!card && card.kind !== "audio";
};
