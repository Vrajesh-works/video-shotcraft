import { createRef } from "react";
import type { PlayerRef } from "@remotion/player";

/** Globally shared Player handle: timeline seek and keyboard playback control both go through it */
export const playerRef = createRef<PlayerRef>();

export const seekTo = (frame: number) => {
  playerRef.current?.seekTo(Math.max(0, Math.round(frame)));
};

export const togglePlay = () => {
  const p = playerRef.current;
  if (!p) return;
  if (p.isPlaying()) p.pause();
  else p.play();
};
