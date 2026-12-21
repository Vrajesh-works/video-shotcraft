// Ink bleed reveal (ink-bleed-reveal): an ink-wash transition (track-mask method).
// Old scene: a chapter title page on warm white paper (small monospaced chapter number + large serif title + hairline + subtitle), with static paper grain;
// the new scene FakeDashboard(A) is placed inside an SVG <foreignObject> wrapped in a <mask>: a white circle at the ink drop point (800,420) serves as the track mask.
// Three layers of ink (outside in): 1. wet halo, a very faint dark ring where the paper is soaked with water (large radius, heavy feathering);
// 2. ink edge, a deep indigo-ink fringed bleed edge whose radius leads the new scene by 20-42px: translucent heavily feathered outer rim, dense inner core, reads as "wet ink";
// 3. new scene, "developed" out from behind the ink edge, its content always sharp, scale 1.035→1 settling lightly (the developing feel).
// The three mask circles share feTurbulence(baseFrequency 0.02, octaves 3, seed 7 fixed) + feDisplacementMap
// (scale 60→160 growing with frames) to make the fringed bleed edge: the filter only kneads the mask shape, not the picture.
// Beats: 0-14 hold the old scene → 14-22 ink drop lands (a small ink dot overshoots and drops) → 20-98 radius 0→1450
// (Easing.out(quad)) plus a ±8% low-frequency sine disturbance (decaying to 0 over frames 78-98, bleeding to fill the screen) →
// 100-130 remove the mask and lay down the new scene directly, truly still for 30f.
import React, { useId } from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { FakeDashboard } from '../../_fixtures/Fixtures';
import { EASE, FONT, ramp, mix, Grain } from '../../_fixtures/Polish';

export const INK_BLEED_REVEAL_DURATION = 130;

const SERIF = 'ui-serif, "New York", "Iowan Old Style", Georgia, "Times New Roman", serif';
const PAPER = '#f3efe6'; // warm white paper
const INK = '#1a1c29'; // ink with a touch of indigo (no pure black)
const PAPER_INK = '#2a2620'; // type color printed on the paper

// Old scene: chapter title page (paper + printed type): the title is the vmotion brand tagline, the subtitle is the pitch line
const PaperPage: React.FC = () => (
  <div style={{
    position: 'absolute', inset: 0, background: `radial-gradient(ellipse 80% 70% at 42% 38%, #f8f5ee 0%, ${PAPER} 55%, #e9e4d8 100%)`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <div style={{ textAlign: 'center', color: PAPER_INK }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 22, letterSpacing: '0.32em', color: '#8a8173', marginBottom: 34 }}>
        CHAPTER 02
      </div>
      <div style={{ fontFamily: SERIF, fontSize: 112, fontWeight: 500, lineHeight: 1.04, letterSpacing: '-0.025em' }}>
        Frame motion.
        <br />
        <span style={{ fontStyle: 'italic' }}>Craft the shot.</span>
      </div>
      <div style={{ width: 120, height: 1.5, background: '#b7ab97', margin: '44px auto 30px' }} />
      <div style={{ fontFamily: SERIF, fontSize: 34, color: '#6f675a', letterSpacing: '-0.005em' }}>
        Every shot, tuned in one place.
      </div>
    </div>
    {/* paper grain: static grain (step very large = never changes frame, pixels constant in still segments) */}
    <Grain opacity={0.07} step={100000} freq={0.9} blend="multiply" />
  </div>
);

export const InkBleedReveal: React.FC = () => {
  const frame = useCurrentFrame();
  // filter/mask IDs are generated per instance so multiple instances on one stage do not cross-reference (the ":" of useId is invalid inside url() and must be sanitized)
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bleedId = `inkBleed-${uid}`;
  const featherId = `inkFeather-${uid}`;
  const haloId = `inkHalo-${uid}`;
  const maskNew = `inkMaskNew-${uid}`;
  const maskInk = `inkMaskInk-${uid}`;
  const maskHalo = `inkMaskHalo-${uid}`;

  // ink drop point: upper left of the frame center
  const cx = 800;
  const cy = 420;

  // base radius: frames 20-98, 0 → 1450px (farthest corner ~1300px + bleed edge displacement margin 150px)
  const baseR = interpolate(frame, [20, 98], [0, 1450], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // ±8% low-frequency sine disturbance = uneven fast and slow bleeding; frames 78-98 amplitude decays to 0, ensuring it can be truly still after filling
  const wobbleEnv = interpolate(frame, [78, 98], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const r = Math.max(0, baseR * (1 + 0.08 * Math.sin(frame * 0.32) * wobbleEnv));
  // ink edge lead: narrow at the start (20px), widest mid-bleed (~42px): the ink runs ahead on the paper, the picture develops later
  const lead = 20 + 22 * Math.sin(Math.PI * ramp(frame, 20, 78, EASE.linear));
  const rInk = r > 0.5 ? r + lead : 0; // outer rim of the ink edge (translucent, heavily feathered)
  const rCore = r > 0.5 ? r + lead * 0.45 : 0; // ink core (dense, lightly feathered)
  // wet halo: expands ~110px beyond the ink edge, very faint
  const rHalo = r > 0.5 ? r + lead + 110 : 0;

  // bleed edge divergence: displacement scale 60 → 160 (the more it bleeds the more the edge scatters and the longer the finger forks)
  const dispScale = interpolate(frame, [20, 98], [60, 160], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // ink drop: 14-22f a small ink dot overshoots and lands, then is swallowed by the spreading ink edge
  const drop = ramp(frame, 14, 8, EASE.overshoot);
  const dropR = 16 * drop;

  // new scene development: scale 1.035 → 1 (20-100f, ease-out), must return exactly to 1 before the mask is removed
  const develop = mix(1.035, 1, ramp(frame, 20, 80, EASE.out));

  // from frame 100 the mask is fully white: remove the SVG and lay down the new scene directly, ensuring the ending is pixel-level truly still
  const settled = frame >= 100;

  return (
    <div style={{ width: 1920, height: 1080, background: PAPER, position: 'relative', overflow: 'hidden' }}>
      {!settled && <PaperPage />}

      {settled ? (
        <div style={{ position: 'absolute', inset: 0 }}>
          <FakeDashboard variant="A" />
        </div>
      ) : (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, display: 'block' }}>
          <defs>
            {/* filter is attached only to the mask circles: it kneads the mask edge, not the picture content */}
            <filter id={bleedId} x="-40%" y="-40%" width="180%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={dispScale} xChannelSelector="R" yChannelSelector="G" />
            </filter>
            {/* ink edge: the same fringed displacement + 1.6px feather = the soft edge of wet ink */}
            <filter id={featherId} x="-40%" y="-40%" width="180%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={dispScale * 1.08} xChannelSelector="R" yChannelSelector="G" result="d" />
              <feGaussianBlur in="d" stdDeviation="3.2" />
            </filter>
            <filter id={`${featherId}c`} x="-40%" y="-40%" width="180%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={dispScale * 1.03} xChannelSelector="R" yChannelSelector="G" result="d" />
              <feGaussianBlur in="d" stdDeviation="1" />
            </filter>
            {/* wet halo: heavily feathered, leaving only a ring of barely-there darkness */}
            <filter id={haloId} x="-40%" y="-40%" width="180%" height="180%">
              <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={dispScale * 1.3} xChannelSelector="R" yChannelSelector="G" result="d" />
              <feGaussianBlur in="d" stdDeviation="34" />
            </filter>
            <mask id={maskHalo} maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
              <rect x="0" y="0" width="1920" height="1080" fill="black" />
              {rHalo > 0 && <circle cx={cx} cy={cy} r={rHalo} fill="white" filter={`url(#${haloId})`} />}
            </mask>
            <mask id={maskInk} maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
              <rect x="0" y="0" width="1920" height="1080" fill="black" />
              {rInk > 0 && <circle cx={cx} cy={cy} r={rInk} fill="white" filter={`url(#${featherId})`} />}
              {dropR > 0.5 && <circle cx={cx} cy={cy} r={dropR} fill="white" />}
            </mask>
            <mask id={`${maskInk}c`} maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
              <rect x="0" y="0" width="1920" height="1080" fill="black" />
              {rCore > 0 && <circle cx={cx} cy={cy} r={rCore} fill="white" filter={`url(#${featherId}c)`} />}
              {dropR > 0.5 && <circle cx={cx} cy={cy} r={dropR * 0.86} fill="white" />}
            </mask>
            <mask id={maskNew} maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
              <rect x="0" y="0" width="1920" height="1080" fill="black" />
              {r > 0.5 && <circle cx={cx} cy={cy} r={r} fill="white" filter={`url(#${bleedId})`} />}
            </mask>
          </defs>
          {/* 1. wet halo */}
          <rect x="0" y="0" width="1920" height="1080" fill="#5a4e3a" opacity={0.12} mask={`url(#${maskHalo})`} />
          {/* 2. ink edge (including the landing ink drop) */}
          <rect x="0" y="0" width="1920" height="1080" fill={INK} opacity={0.42} mask={`url(#${maskInk})`} />
          <rect x="0" y="0" width="1920" height="1080" fill={INK} opacity={0.86} mask={`url(#${maskInk}c)`} />
          {/* 3. new scene develops */}
          <g mask={`url(#${maskNew})`}>
            <foreignObject x="0" y="0" width="1920" height="1080">
              <div style={{ width: 1920, height: 1080, transform: `scale(${develop})`, transformOrigin: `${cx}px ${cy}px` }}>
                <FakeDashboard variant="A" />
              </div>
            </foreignObject>
          </g>
        </svg>
      )}
    </div>
  );
};
