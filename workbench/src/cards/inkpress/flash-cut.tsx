import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type { CardDef } from "../types";

// Warm white flash transition: parameterised version (derived from template/src/aifl/FlashCut.tsx)
// A warm white bloom straddling the hard cut, 5f on each side: the peak sits at 40% (FIXED). Open parameters: peak opacity and the warm colour.

interface Props {
  peak?: number;
  color?: string;
  duration?: number;
}

const FlashCut: React.FC<Props> = ({ peak = 0.85, color = "#fff8eb", duration = 10 }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, duration * 0.4, duration], [0, peak, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        opacity: o,
        background: `radial-gradient(ellipse at 50% 45%, ${color}, ${color}8c 55%, transparent 80%)`,
      }}
    />
  );
};

export const flashCutCard: CardDef = {
  id: "inkpress-flash-cut",
  name: "Warm white flash",
  category: "Workbench",
  durationInFrames: 10,
  accent: "#f7c948",
  durationProp: "duration",
  component: FlashCut as React.ComponentType<Record<string, unknown>>,
  summary: "Place it 5 frames before the hard cut, straddling 5 frames on each side; it only covers the seam and is not a decorative glow",
  schema: [
    { type: "slider", key: "peak", label: "Peak opacity", default: 0.85, min: 0.2, max: 1, step: 0.05 },
    { type: "color", key: "color", label: "Warm white", default: "#fff8eb" },
  ],
};
