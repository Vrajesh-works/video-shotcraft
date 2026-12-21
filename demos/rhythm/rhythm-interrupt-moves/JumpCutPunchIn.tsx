// Three-step jump-cut punch-in (jump-cut-punch-in): rhythm editing | Godard jump cut / documentary punch-in.
// FakeDashboard A with a fixed composition, the zoom center pinned to the center of the middle card (Deploys) in row 2
// (1071px, 817px). Three tween-free hard cuts zoom in step by step: the jump itself deliberately uses zero interpolate,
// landing in place on the cut frame. Each cut frame overlays a 2f whole-picture brightness 0.92 darkening pulse as a tick.
// Keyframes: 0-34 scale 1.0 -> frame 35 jumps straight to 1.6 (35-36 darkening pulse) -> frame 70 jumps straight to 2.6
// (70-71 darkening pulse) -> last step 86-134 fully still (49f >= 45f).
// Texture: zoom uses CSS zoom (layout-level scaling, Chromium rasterizes at the enlarged size, so text edges stay sharp at 2.6x, Q2);
// each of the first two steps has a very slow 0.8% in-out drift push-in (no velocity jump at start or end) so the freeze is not dead, while the jump stays a hard cut;
// the last step is truly still after a 16f ease-out. The target card has a real "selected state" in the UI (thin accent ring + soft halo),
// and on the third jump, "that is the one", the selection ring deepens one notch; the vignette tightens with each step to pull the eye toward the target, with 4.5% grain throughout.
import React from 'react';
import { AbsoluteFill, Freeze, useCurrentFrame } from 'remotion';
import { G, FakeDashboard } from '../../_fixtures/Fixtures';
import { EASE, Grain, Vignette, mix, ramp } from '../../_fixtures/Polish';

export const JUMP_CUT_PUNCH_IN_DURATION = 135; // 35f wide + 35f medium + 65f last step (including 49f of true stillness)

// target card (middle card of row 2 in the 3x2 grid) geometry:
// sidebar 220 + padding 36; card width (1920-220-72-56)/3 = 524.67, card height (1080-72-72-28)/2 = 454
const CARD_L = 220 + 36 + 524.67 + 28; // ≈808.67
const CARD_T = 72 + 36 + 454 + 28; // 590
const CARD_W = 524.67;
const CARD_H = 454;
const ORIGIN_X = CARD_L + CARD_W / 2; // ≈1071
const ORIGIN_Y = CARD_T + CARD_H / 2; // 817

const JUMP_1 = 35;
const JUMP_2 = 70;
const STEPS = [1.0, 1.6, 2.6]; // step ratio >= 1.5x, otherwise it reads as the picture shaking

// three-step hard-cut levels (zero tween)
const stepAt = (f: number): number => (f < JUMP_1 ? 0 : f < JUMP_2 ? 1 : 2);

// drift within a step: first two steps push 0.8% in-out over 35f (live camera), last step pushes 0.8% with a 16f ease-out then stops
const driftAt = (f: number): number => {
  const st = stepAt(f);
  if (st === 0) return mix(1, 1.008, ramp(f, 0, JUMP_1, EASE.smooth));
  if (st === 1) return mix(1, 1.008, ramp(f, JUMP_1, JUMP_2 - JUMP_1, EASE.smooth));
  return mix(1, 1.008, ramp(f, JUMP_2, 16, EASE.out));
};

// 2f darkening pulse on the jump-cut frame (whole-picture brightness 0.92)
const pulseAt = (f: number): number =>
  (f >= JUMP_1 && f <= JUMP_1 + 1) || (f >= JUMP_2 && f <= JUMP_2 + 1) ? 0.92 : 1;

export const JumpCutPunchIn: React.FC = () => {
  const frame = useCurrentFrame();
  const st = stepAt(frame);
  const s = STEPS[st]; // level scale: uses CSS zoom (layout-level, changes only once per level)
  const drift = driftAt(frame); // drift within a step: uses transform (sub-pixel smooth, triggers no reflow)
  const b = pulseAt(frame);

  // selection ring: present quietly in the first two steps, from the third jump, "that is the one", a deepening of one notch with an 8f ease-out (element layer, does not animate the picture)
  const lock = ramp(frame, JUMP_2, 8, EASE.out);
  const ringA = mix(0.42, 0.85, lock);
  const haloA = mix(0.07, 0.14, lock);

  return (
    <AbsoluteFill style={{ background: G.canvas, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: b < 1 ? `brightness(${b})` : undefined,
          transform: `scale(${drift})`,
          transformOrigin: `${ORIGIN_X}px ${ORIGIN_Y}px`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            // zoom enlarges its own left/top too: left = O/s - O => the zoom center O stays put on screen (same origin jump cut)
            left: ORIGIN_X / s - ORIGIN_X,
            top: ORIGIN_Y / s - ORIGIN_Y,
            width: 1920,
            height: 1080,
            zoom: s,
          }}
        >
          <FakeDashboard variant="A" />
          {/* target card selected state: 1.5px thin accent ring + soft halo, zooms along with the composition */}
          <div
            style={{
              position: 'absolute',
              left: CARD_L - 5,
              top: CARD_T - 5,
              width: CARD_W + 10,
              height: CARD_H + 10,
              borderRadius: 19,
              border: `1.5px solid rgba(91,99,211,${ringA.toFixed(3)})`,
              boxShadow: `0 0 0 5px rgba(91,99,211,${haloA.toFixed(3)}), 0 18px 48px -18px rgba(91,99,211,${(haloA * 1.6).toFixed(3)})`,
              boxSizing: 'border-box',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
      {/* lens vignette: the closer the step, the heavier it presses, drawing the eye to the target card */}
      <Vignette strength={[0.1, 0.14, 0.18][st]} inner={0.52} color="#1a1c24" cx={ORIGIN_X / 1920} cy={0.56} />
      {/* grain freezes once the last step finishes pushing (86f), so the tail of the last step is pixel-level truly still */}
      <Freeze frame={JUMP_2 + 16} active={frame >= JUMP_2 + 16}>
        <Grain opacity={0.045} />
      </Freeze>
    </AbsoluteFill>
  );
};
