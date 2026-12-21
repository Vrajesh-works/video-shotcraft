// Riso beat pump (riso-beat-pump): a combined rhythm of beat-punch-in (beat-synced stutter push) x riso-misregistration-hit
// (print misregistration). Beat frames [30,54,78,102] (one beat every 24f). On each hit frame:
// 1) The whole frame jumps to scale 1.08 in a single frame (no ease-in), then decays back to 1 within 14f as exp(-t/3);
// 2) The title splits into two multiply-blended G.mid/G.ink color plates, offset apart; the initial offset grows each beat: 4/7/11/16px
//    (each plate goes the opposite way, so total separation is 8/14/22/32px), with a 12f damped cosine oscillation converging to registration;
// 3) The matching beat tick dot at the bottom flashes dark and stays dark. Structure: 0-29f hold; 30-115f four beats; 116-139f fully still.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { G, Card, TitleBlock } from '../../_fixtures/Fixtures';

const HITS = [30, 54, 78, 102]; // beat hit frames
const AMP = [4, 7, 11, 16]; // initial single-plate offset per beat (px), growing each beat
const PUMP_WIN = 14; // scale pump window: returns to exactly 1 after 14f (guarantees a fully still ending)
const SPLIT_WIN = 12; // misregistration window: returns to exactly 0 after 12f (margin <0.4px, hard-cut registration)

// Single-color plate with the same glyph shape as TitleBlock (misregistration needs a tintable copy)
const Plate: React.FC<{ color: string; dx: number; dy: number }> = ({ color, dx, dy }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `translate(${dx}px, ${dy}px)`,
      mixBlendMode: 'multiply',
    }}
  >
    <div
      style={{
        fontFamily: 'Helvetica, Arial, sans-serif',
        fontWeight: 800,
        fontSize: 160,
        color,
        letterSpacing: -1,
        whiteSpace: 'nowrap',
      }}
    >
      ON THE BEAT
    </div>
  </div>
);

export const RisoBeatPump: React.FC = () => {
  const frame = useCurrentFrame();

  // find the most recent beat already hit (24f spacing > 14f window, so only one beat is ever active)
  let beatIdx = -1;
  for (let i = 0; i < HITS.length; i++) {
    if (frame >= HITS[i]) beatIdx = i;
  }
  const t = beatIdx >= 0 ? frame - HITS[beatIdx] : Infinity;

  // 1) Whole-frame pump: full value on the hit frame (t=0 is already max, no ease-in), exponential decay back to 1
  const pump = t < PUMP_WIN ? 1 + 0.08 * Math.exp(-t / 3) : 1;

  // 2) Title misregistration: damped cosine oscillation (period 6f, two wobbles), exactly 0 outside the window = registered
  const split = t < SPLIT_WIN;
  const m = split ? Math.cos((2 * Math.PI * t) / 6) * Math.exp(-t / 3) : 0;
  const dx = beatIdx >= 0 ? AMP[beatIdx] * m : 0;
  const dy = dx * 0.45; // a little y, so it looks like a misaligned plate

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: G.bg,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* whole-frame container: the scale pump applies to all content */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${pump})`,
          transformOrigin: 'center center',
        }}
      >
        {/* title area: plain text and the two-plate misregistration swap exclusively */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 660 }}>
          {!split && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <TitleBlock text="ON THE BEAT" size={160} />
            </div>
          )}
          {split && (
            <>
              <Plate color={G.mid} dx={-dx} dy={dy} />
              <Plate color={G.ink} dx={dx} dy={-dy} />
            </>
          )}
        </div>

        {/* a row of 3 small cards below */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 660,
            display: 'flex',
            justifyContent: 'center',
            gap: 44,
          }}
        >
          <Card w={330} h={200} seed={2} />
          <Card w={330} h={200} seed={5} />
          <Card w={330} h={200} seed={8} />
        </div>

        {/* beat ticks: flash dark on hit (8f scale pulse 1.8->1) and stay dark */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 950,
            display: 'flex',
            justifyContent: 'center',
            gap: 60,
          }}
        >
          {HITS.map((hit, i) => {
            const dt = frame - hit;
            const on = dt >= 0;
            const s = on && dt < 8 ? 1 + 0.8 * (1 - dt / 8) : 1;
            return (
              <div
                key={i}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  background: on ? G.ink : G.bar,
                  transform: `scale(${s})`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
