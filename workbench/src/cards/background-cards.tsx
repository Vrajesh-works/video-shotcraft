import React from "react";
import { AbsoluteFill } from "remotion";
import type { CardDef } from "./types";

// -- Preset backgrounds: static backdrops laid on the bottom track. Components do not depend on useCurrentFrame, so library thumbnails can render them as they are --
// Colours come from the Ink Press template (paper #f2eee6 / ink black) and the synapse-style dark base #0a0908.

const Solid: React.FC<{ color?: string }> = ({ color = "#f2eee6" }) => (
  <AbsoluteFill style={{ background: color }} />
);

const solidCard = (id: string, name: string, color: string, accent: string): CardDef => ({
  id,
  name,
  category: "Background",
  durationInFrames: 300,
  accent,
  component: Solid as React.ComponentType<Record<string, unknown>>,
  schema: [{ type: "color", key: "color", label: "Base colour", default: color }],
});

/** Warm paper base plus a centre glow (the same radial lift as PaperTitleCard) */
const Paper: React.FC<{ color?: string; glow?: number }> = ({ color = "#f2eee6", glow = 0.85 }) => (
  <AbsoluteFill
    style={{
      background: color,
      backgroundImage: `radial-gradient(1100px 750px at 50% 42%, rgba(255,252,244,${glow}), transparent 65%)`,
    }}
  />
);

export const BG_CARDS: CardDef[] = [
  solidCard("bg-paper", "Paper · Warm white", "#f2eee6", "#e6dfd0"),
  solidCard("bg-white", "Pure white", "#ffffff", "#e8e8ea"),
  solidCard("bg-ink", "Ink black", "#0a0908", "#3a3a3f"),
  {
    id: "bg-paper-glow",
    name: "Paper · Centre glow",
    category: "Background",
    durationInFrames: 300,
    accent: "#e6dfd0",
    component: Paper as React.ComponentType<Record<string, unknown>>,
    schema: [
      { type: "color", key: "color", label: "Base colour", default: "#f2eee6" },
      { type: "slider", key: "glow", label: "Glow strength", default: 0.85, min: 0, max: 1, step: 0.05 },
    ],
  },
];
