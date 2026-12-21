// trailer-bumper | opening rapid-cut teaser
// The structure is everything: a 9f triple rapid cut (A full page / B full page / A middle column "Top pages" card 2.2x in-your-face close-up) -> 6f pure black breather
// -> the formal opening title fades in with a slight rise over 16f and freezes. Each rapid-cut shot carries a 1->1.04 gentle push-in inside it.
// True stillness at the end: once the title letter spacing finishes tightening in 30f (63f), all animation ends and it holds still for 77f (>40f).
// Texture: the three shots have distinct compositions (wide / page-change wide / close-up), the close-up zoom uses CSS zoom to rasterize at the target size (Q2);
// all three shots share one lens vignette + grain, as if shot by the same camera; the black is a truly pure black empty frame (one beat of silence);
// the opening title card is a finished-grade title: soft glow base + eyebrow + main title (vmotion all-lowercase wordmark) + subtitle (brand tagline), and while the main title fades in and rises slightly its letter spacing eases from
// 0.05em to -0.012em (the "breathing" of a trailer title), the subtitle follows 6f later, and after 63f the whole frame is frozen.
import React from 'react';
import { AbsoluteFill, Freeze, useCurrentFrame, interpolate, Easing } from 'remotion';
import { G, FakeDashboard } from '../../_fixtures/Fixtures';
import { Backdrop, EASE, FONT, Grain, Vignette, mix, ramp, tracking } from '../../_fixtures/Polish';
import { BRAND, PITCH } from '../../_fixtures/Brand';

export const TRAILER_BUMPER_DURATION = 140; // rapid cuts 27f + black 6f + title entrance 30f + stillness 77f

// timeline (frames)
const CUT_1 = 0; // shot 1: variant A full page
const CUT_2 = 9; // shot 2: variant B full page
const CUT_3 = 18; // shot 3: variant A middle column card, 2.2x in-your-face close-up
const BLACK = 27; // pure black silence
const TITLE = 33; // formal opening
const TITLE_IN = 16; // title fade-in + slight rise duration
const SETTLED = TITLE + 30; // letter spacing done tightening = the last animated frame of the whole piece

// gentle push-in inside each rapid-cut shot: local 0->9f within the shot, scale 1->1.04 (constant speed: a steady creep over 9f, reading as one breath across cut points)
const push = (frame: number, start: number) =>
  interpolate(frame, [start, start + 9], [1, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

// shot 3 focus point: center of the top card "Top pages" in the middle column (/changelog rows etc.) -> pushed to screen center
const FOCUS_X = 1071;
const FOCUS_Y = 335;
const CLOSE = 2.2;

const Shot: React.FC<{ children: React.ReactNode; s: number }> = ({ children, s }) => (
  <AbsoluteFill style={{ background: G.canvas, overflow: 'hidden' }}>
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: '50% 50%' }}>{children}</AbsoluteFill>
    <Vignette strength={0.18} inner={0.5} color="#1a1c24" />
    <Grain opacity={0.05} />
  </AbsoluteFill>
);

export const TrailerBumper: React.FC = () => {
  const frame = useCurrentFrame();

  // -- segments 1-3: triple rapid cut --
  if (frame < BLACK) {
    if (frame < CUT_2) {
      // shot 1: A full page + gentle push-in
      return (
        <Shot s={push(frame, CUT_1)}>
          <FakeDashboard variant="A" />
        </Shot>
      );
    }
    if (frame < CUT_3) {
      // shot 2: B full page + gentle push-in
      return (
        <Shot s={push(frame, CUT_2)}>
          <FakeDashboard variant="B" />
        </Shot>
      );
    }
    // shot 3: A middle column card 2.2x in-your-face close-up (CSS zoom layout-level enlargement), with the same gentle push-in
    return (
      <Shot s={push(frame, CUT_3)}>
        <div
          style={{
            position: 'absolute',
            // zoom enlarges its own left/top too: left = 960/s - cx => the focus point lands at screen center
            left: 960 / CLOSE - FOCUS_X,
            top: 540 / CLOSE - FOCUS_Y,
            width: 1920,
            height: 1080,
            zoom: CLOSE,
          }}
        >
          <FakeDashboard variant="A" />
        </div>
      </Shot>
    );
  }

  // -- segment 4: pure black silence 6f, must be pure black with nothing in it --
  if (frame < TITLE) {
    return <AbsoluteFill style={{ background: '#000000' }} />;
  }

  // -- segment 5: formal opening: the title card fades in + rises slightly over 16f, letter spacing eases in over 30f, then freezes --
  const opacity = interpolate(frame, [TITLE, TITLE + TITLE_IN], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const rise = interpolate(frame, [TITLE, TITLE + TITLE_IN], [44, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const track = mix(0.05, -0.012, ramp(frame, TITLE, SETTLED - TITLE, EASE.out));
  const eyebrow = ramp(frame, TITLE + 2, 16, EASE.out);
  const sub = ramp(frame, TITLE + 6, 18, EASE.out);
  // the opening base "lights up" out of the black: background fades from black to the soft glow base over 12f (no hard jump to bright white after the black)
  const lightUp = ramp(frame, TITLE, 12, EASE.out);

  return (
    <AbsoluteFill style={{ background: '#000000', overflow: 'hidden', fontFamily: FONT.sans }}>
      <Freeze frame={SETTLED} active={frame >= SETTLED}>
        <AbsoluteFill style={{ opacity: lightUp }}>
          <Backdrop tone="light" light={{ x: 0.5, y: 0.36 }} vignette={0.2} />
        </AbsoluteFill>
      </Freeze>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `translateY(${rise}px)`,
          }}
        >
          <div
            style={{
              opacity: eyebrow,
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: '0.18em',
              color: G.accent,
              marginBottom: 30,
            }}
          >
            INTRODUCING
          </div>
          <div
            style={{
              opacity,
              fontFamily: BRAND.font,
              fontWeight: 800,
              fontSize: 176,
              lineHeight: 1,
              color: G.ink1,
              letterSpacing: `${track.toFixed(4)}em`,
              textAlign: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            {BRAND.name}
          </div>
          <div
            style={{
              opacity: sub,
              marginTop: 38,
              fontSize: 40,
              fontWeight: 500,
              color: G.ink2,
              letterSpacing: tracking(40),
            }}
          >
            {PITCH.en.taglines[1]}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
