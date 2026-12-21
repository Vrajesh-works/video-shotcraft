// cel-flash-stomp: a combined variant of stomp-typography (word-by-word beat stomps) x
// background-cel-flash (solid color background flash). Three big words hard-cut in one per beat and fill the screen,
// each stamped down at a tilt like a rubber stamp (scale 1.18->0.98->1 bounce + alternating +-2.5 deg rotate);
// from the frame a word lands, the background layer flashes every 2f between G.bg and a darker gray, while the text layer sits on top
// perfectly still. Flashing only the background is the key to this combo (anime special-move title card feel). The third word flashes double with higher contrast.
// Keyframes: 0 "SHIP" hard cut in (rot +2.5 deg) -> 0-6 bounce down -> 6-11 background flash (#cfcfca, 2f alternation x 6f)
// -> 30 "FASTER" hard cut (rot -2.5 deg) -> 30-36 bounce down -> 36-41 background flash
// -> 60 "TODAY" hard cut (rot 0 deg) -> 60-66 bounce down -> 66-73 background flash doubled (8f, #c4c4c0)
// + 66-80 bottom label bar fades in -> 80-144 fully still (at least 45f, no per-frame noise layer).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, TitleBlock } from '../../_fixtures/Fixtures';

type Word = {
  text: string;
  start: number; // hard-cut entrance frame
  end: number; // shown until this frame (the next word hard cuts in)
  rot: number; // stamp tilt angle
  flashLen: number; // total frames of background flash after landing
  flashDark: string; // darker gray used for the flash cut
};

const LAND = 6; // entrance bounce duration: lands at start+6, flash begins on the same frame
const WORDS: Word[] = [
  { text: 'SHIP', start: 0, end: 30, rot: 2.5, flashLen: 6, flashDark: '#cfcfca' },
  { text: 'FASTER', start: 30, end: 60, rot: -2.5, flashLen: 6, flashDark: '#cfcfca' },
  { text: 'TODAY', start: 60, end: 9999, rot: 0, flashLen: 8, flashDark: '#c4c4c0' },
];

export const CelFlashStomp: React.FC = () => {
  const frame = useCurrentFrame();
  const word = WORDS.find((w) => frame >= w.start && frame < w.end)!;
  const t = frame - word.start;

  // bounce: scale 1.18 -> 0.98 (2% overshoot) -> 1, done within 6f, poly(5) ease-out
  const scale =
    t < 4
      ? interpolate(t, [0, 4], [1.18, 0.98], {
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.poly(5)),
        })
      : interpolate(t, [4, LAND], [0.98, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.quad),
        });

  // background flash: from the landing frame (start+LAND), alternate every 2f between the darker gray and G.bg, for flashLen frames in total
  const ft = t - LAND;
  const flashing = ft >= 0 && ft < word.flashLen;
  const bg = flashing && Math.floor(ft / 2) % 2 === 0 ? word.flashDark : G.bg;

  // bottom label bar fades in on the same frame the third word lands (66-80)
  const labelOp = interpolate(frame, [66, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <div style={{ width: 1920, height: 1080, background: bg, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 120, top: 96 }}>
        <TitleBlock text="CEL FLASH STOMP" size={54} />
      </div>
      {/* text layer sits independently above the background: it does not move while the background flashes */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 800,
            fontSize: 210,
            color: G.ink,
            letterSpacing: -4,
            transform: `scale(${scale}) rotate(${word.rot}deg)`,
          }}
        >
          {word.text}
        </div>
      </div>
      {/* bottom label bar: fades in on the same frame the third word lands */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 96,
          background: G.ink,
          opacity: labelOp,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          padding: '0 120px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ width: 40, height: 40, borderRadius: 10, background: G.sideBar }} />
        <div style={{ height: 16, width: 320, background: G.mid, borderRadius: 8 }} />
        <div style={{ marginLeft: 'auto', height: 16, width: 180, background: G.sideBar, borderRadius: 8 }} />
      </div>
    </div>
  );
};
