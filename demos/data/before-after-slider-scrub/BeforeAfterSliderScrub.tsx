// before-after-slider-scrub: before/after comparison slider
// Two versions of FakeDashboard stacked: before = a low-contrast gray veiled version ("before processing"), after = the normal sharp version.
// A vertical divider bar with a round handle: it whips from 8% at the left end to 70% (overshoots to 76% and bounces back),
// then sweeps back slowly to stop at 40%. Where the bar has passed, the after layer is revealed (clip-path inset follows the bar's x).
// The speed contrast of a fast whip then a slow sweep is the key to the rhythm. Everything is still after f=110 (40f).
//
// Quality upgrade: before changes from the self-darkened "grayscale + gray overlay" version to a believable unprocessed state (slight defocus + desaturation + a low-contrast hazy matte);
// the corner tags become real Before / After capsules, each growing inside its own layer and clipped together by the divider; the divider bar becomes a 2px white line +
// hairline outline + soft shadows on both sides, the handle a white knob with an inner highlight + vector double arrows; there is a 4f anticipation pull-back before the whip, and on the whip the handle
// stretches horizontally by speed + directional motion blur, returning to zero after settling.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { G, FakeDashboard } from '../../_fixtures/Fixtures';
import { EASE, FONT, Grain, SpeedBlur, mix, ramp, softShadow, tracking, velocity } from '../../_fixtures/Polish';

export const BEFORE_AFTER_SLIDER_SCRUB_DURATION = 150; // 110f action + 40f truly still

// Timeline (bar position as a percentage of frame width)
const PRE = 10; // anticipation: 10→14 first pulls back left 1.5% (the "wind-up" before the whip)
const T0 = 14; // whip start
const FLING = 26; // whip: 14→26 (12f rushing to 76%)
const BOUNCE = 38; // bounce-back: 26→38 settling at 70%
const HOLD = 56; // pause so it can be read clearly
const SCRUB = 104; // slow sweep: 56→104 (48f back to 40%): the speed is about 1/5 of the whip

const posAt = (f: number): number => {
  if (f < T0) return mix(8, 6.5, ramp(f, PRE, T0 - PRE, EASE.smooth));
  if (f < FLING) return mix(6.5, 76, ramp(f, T0, FLING - T0, EASE.out));
  if (f < BOUNCE) return mix(76, 70, ramp(f, FLING, BOUNCE - FLING, EASE.smooth));
  if (f < HOLD) return 70;
  return mix(70, 40, ramp(f, HOLD, SCRUB - HOLD, EASE.smooth));
};

const W = 1920;
const H = 1080;

// Corner tag capsules: placed in the empty middle of the top bar (not pressing on card titles / the sidebar); before is white with dark text, after is dark with white text + an accent dot
const Tag: React.FC<{ label: string; x: number; accent?: boolean; muted?: boolean }> = ({ label, x, accent, muted }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: 15,
      height: 42,
      padding: '0 18px 0 15px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      borderRadius: 21,
      background: accent ? G.ink1 : 'rgba(255,255,255,0.88)',
      border: accent ? '1px solid rgba(255,255,255,0.08)' : `1px solid ${G.hairlineStrong}`,
      boxShadow: `inset 0 1px 0 rgba(255,255,255,${accent ? 0.12 : 0.9}), ${softShadow(accent ? 10 : 4)}`,
      fontFamily: FONT.sans,
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: tracking(20, false),
      color: accent ? '#ffffff' : muted ? G.ink2 : G.ink1,
      whiteSpace: 'nowrap',
    }}
  >
    <span
      style={{
        width: 9,
        height: 9,
        borderRadius: 5,
        background: accent ? '#8f96f0' : G.ink3,
        boxShadow: accent ? '0 0 0 3px rgba(143,150,240,0.22)' : 'none',
      }}
    />
    {label}
  </div>
);

export const BeforeAfterSliderScrub: React.FC = () => {
  const frame = useCurrentFrame();
  const p = posAt(frame); // bar position %
  const x = (p / 100) * W;

  // speed (px/frame): drives handle stretch and motion blur, 0 when still
  const vx = velocity((f) => (posAt(f) / 100) * W, frame);
  const speed = Math.abs(vx);
  const squish = 1 + Math.min(speed / 110, 1) * 0.18; // peak 1.18
  const press = 1 - 0.06 * Math.sin(Math.PI * ramp(frame, PRE, FLING - PRE, EASE.linear)); // during the whip the handle is "pinched" and shrinks slightly

  return (
    <AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      {/* before: a believable "before processing": slight defocus + desaturation + low contrast, then a layer of warm gray haze on top */}
      <div style={{ position: 'absolute', inset: 0, filter: 'blur(1.6px) saturate(0.18) contrast(0.72) brightness(1.04)' }}>
        <FakeDashboard variant="A" />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(214,212,206,0.30), rgba(196,194,188,0.38))' }} />
      <Tag label="Before" x={1372} muted />

      {/* after: the normal sharp version, revealed to the left of the bar; the After corner tag grows in this layer and is clipped together with the divider */}
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${W - x}px 0 0)` }}>
        <FakeDashboard variant="A" />
        {/* x shifts right with the breadcrumb that grew longer after FakeDashboard was branded (vmotion › Overview), leaving ~20px on both sides (period switch / the divider when frozen) */}
        <Tag label="After" x={646} accent />
      </div>

      {/* reveal edge: a very faint 24px contact shadow on the after side, giving the two layers a front-back relationship (clipped inside after) */}
      <div
        style={{
          position: 'absolute',
          left: x - 24,
          top: 0,
          width: 24,
          height: H,
          background: 'linear-gradient(90deg, rgba(16,18,26,0), rgba(16,18,26,0.07))',
        }}
      />

      {/* divider bar + round handle: on the whip the handle stretches horizontally by speed, and the bar and handle get directional motion blur together */}
      <SpeedBlur vx={vx} amount={0.12} max={14}>
        {/* divider bar: 2px white line + hairline outline + soft shadows on both sides */}
        <div
          style={{
            position: 'absolute',
            left: x - 1,
            top: 0,
            width: 2,
            height: H,
            background: '#ffffff',
            boxShadow: '0 0 0 1px rgba(16,18,26,0.10), 0 0 22px rgba(16,18,26,0.22)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: x - 38,
            top: H / 2 - 38,
            width: 76,
            height: 76,
            borderRadius: 38,
            background: 'linear-gradient(180deg, #ffffff, #f4f4f2)',
            border: `1px solid ${G.hairlineStrong}`,
            boxShadow: `inset 0 1px 0 #ffffff, ${softShadow(14 + Math.min(speed / 8, 18))}`,
            transform: `scale(${press * squish}, ${press})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
        >
          <svg width={36} height={20} viewBox="0 0 36 20" style={{ display: 'block' }}>
            <path d="M11 3 L4 10 L11 17" fill="none" stroke={G.ink2} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M25 3 L32 10 L25 17" fill="none" stroke={G.ink2} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </SpeedBlur>

      <Grain opacity={0.04} />
    </AbsoluteFill>
  );
};
