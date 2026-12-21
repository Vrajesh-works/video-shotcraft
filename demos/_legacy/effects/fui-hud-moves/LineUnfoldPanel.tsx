// line-unfold-panel: a line unfolds into a panel (Jarvis/FUI motif)
// Dark background. Two entrance beats: a 3px thin line is pulled out from the midpoint to both sides very fast (5f) -> once it is full width it
// expands vertically into a Card panel (9f, out easing) -> content fades in after a delay.
// After a still hold, it exits in reverse: squashes into a line (7f) -> the line shrinks to a dot -> switches off, like an old CRT powering down.
// f0-12 empty stage; entrance f12-34; panel held to f78; exit f78-98; final stillness at least 42f (140f).
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, Card } from '../../_fixtures/Fixtures';

const PANEL_W = 760;
const PANEL_H = 460;
const CX = 960;
const CY = 540;

// -- Entrance timeline --
const T0 = 12; // start of light-up
const LINE_END = T0 + 5; // line pull-out done at f17
const UNFOLD_END = LINE_END + 9; // panel expansion done at f26
const CONTENT_END = UNFOLD_END + 8; // content fade-in done at f34

// -- Exit timeline --
const OUT0 = 78; // start of squash
const COLLAPSE_END = OUT0 + 7; // squashed to a line at f85
const SHRINK_END = COLLAPSE_END + 6; // line shrunk to a dot at f91
const OFF = SHRINK_END + 4; // dot switched off at f95

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

export const LineUnfoldPanel: React.FC = () => {
  const frame = useCurrentFrame();

  // entrance: scaleX (line pulled out) fast in, fast stop, stays at 1 after entrance
  const inSX = interpolate(frame, [T0, LINE_END], [0.004, 1], {
    easing: Easing.out(Easing.poly(4)),
    ...clamp,
  });
  // entrance: scaleY (vertical expansion), the line stage is held at 3px
  const inSY = interpolate(frame, [LINE_END, UNFOLD_END], [3 / PANEL_H, 1], {
    easing: Easing.out(Easing.cubic),
    ...clamp,
  });
  // content fade-in (starts only once the panel is more than half expanded)
  const contentOp = interpolate(frame, [UNFOLD_END - 3, CONTENT_END], [0, 1], {
    easing: Easing.out(Easing.quad),
    ...clamp,
  });

  // exit: squash Y back to a line first, then shrink X back to a dot
  const outSY = interpolate(frame, [OUT0, COLLAPSE_END], [1, 3 / PANEL_H], {
    easing: Easing.in(Easing.cubic),
    ...clamp,
  });
  const outSX = interpolate(frame, [COLLAPSE_END, SHRINK_END], [1, 0.004], {
    easing: Easing.in(Easing.poly(4)),
    ...clamp,
  });
  // content withdraws before the squash
  const contentOutOp = interpolate(frame, [OUT0 - 4, OUT0 + 2], [1, 0], clamp);

  const sx = frame < OUT0 ? inSX : outSX;
  const sy = frame < OUT0 ? inSY : outSY;

  // final dot switches off: opacity drops fast. After f >= OFF the whole element is conditionally unmounted -> truly still
  const dotOp = interpolate(frame, [SHRINK_END, OFF], [1, 0], {
    easing: Easing.in(Easing.quad),
    ...clamp,
  });

  const alive = frame >= T0 && frame < OFF;
  // in the panel stage (sy large enough) show the card content; in the line/dot stage show a glowing bar
  const isPanel = sy > 0.15;

  return (
    <div style={{ width: 1920, height: 1080, background: '#1c1c1b', overflow: 'hidden', position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          top: 120,
          width: '100%',
          textAlign: 'center',
          fontFamily: 'Helvetica, Arial, sans-serif',
          fontWeight: 800,
          fontSize: 52,
          color: G.mid,
          letterSpacing: 2,
        }}
      >
        LINE UNFOLD PANEL
      </div>
      {alive && (
        <div
          style={{
            position: 'absolute',
            left: CX - PANEL_W / 2,
            top: CY - PANEL_H / 2,
            width: PANEL_W,
            height: PANEL_H,
            transform: `scaleX(${sx}) scaleY(${sy})`,
            transformOrigin: '50% 50%',
            opacity: dotOp,
          }}
        >
          {isPanel ? (
            <>
              <Card w={PANEL_W} h={PANEL_H} seed={3} style={{ border: `2px solid ${G.mid}`, boxShadow: '0 0 40px rgba(255,255,255,0.18)' }} />
              {/* content layer controls its own opacity: a dark plate on top simulates "content not lit yet" */}
              <div
                style={{
                  position: 'absolute',
                  inset: 2,
                  borderRadius: 12,
                  background: G.card,
                  opacity: 1 - Math.min(contentOp, contentOutOp),
                }}
              />
            </>
          ) : (
            // line/dot stage: a white glowing bar fills the whole box (squashed into a line by scale)
            <div style={{ width: '100%', height: '100%', background: '#ffffff', boxShadow: '0 0 60px rgba(255,255,255,0.9)', borderRadius: 2 }} />
          )}
        </div>
      )}
    </div>
  );
};
