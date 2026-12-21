// fracture: Fracture Reassemble (a motion-lab final converted to native Remotion)
// A 5×5 grid of tiles reassembles from a random 3D shard state (± large displacement + random rotation on three axes) into a whole poster,
// settling in a ripple from the center outward by Manhattan distance; after the hold all the shards accelerate spinning and fly out of frame, away from the center.
// Forward = opening, reversed = transition. Design coordinates 480×270 (DesignStage scales up proportionally), parameters calibrated in this coordinate system.
//
// Quality upgrade:
// - the 25 tiles cut **one and the same poster** (each tile offsets its background-position by its own grid slot), so only when assembled do you see the full picture,
//   rather than 25 tiles each with its own colors forming a patchwork; the poster = cool dark field + soft light at the upper left + a glowing horizon arc at the bottom + a title
// - the title is printed on the poster (each tile carries its own piece of the type) and lights up in the hold segment; on exit the type is torn away with the shards, no longer fading out separately
// - tiles are shaded by orientation (the more edge-on to the lens the darker), a 1px lit highlight on the top edge; for the last ~10f of landing a damped small swing = a "click" into the slot
// - during the hold the whole poster pushes in very slowly by 3%; the flight segments (assemble / scatter) are wrapped in CameraMotionBlur, the hold segment is not
// - the background changes from the dead-flat #0b0b10 to a hued soft-light dark field + an ambient glow behind the poster that rises with how assembled it is
// - DesignStage uses raster="zoom": the type in the 3D tiles is rasterized at the target resolution, not relying on transform-enlarged bitmaps (Q2)
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { DesignStage, E, rand, seg, useT } from '../../_fixtures/Motion';
import { bezier, Backdrop, FONT, Grain } from '../../_fixtures/Polish';
import { VmotionWordmark } from '../../_fixtures/Brand';

export const FRACTURE_DURATION = 156; // 5200ms @30fps

const N = 5;
const ACCENT_HUE = 218; // template accent hue, replaceable per project (the poster's whole palette is derived from it)
const PW = 380; // poster (after assembly) design size
const PH = 230;
const TW = PW / N; // 76: grid pitch
const TH = PH / N; // 46
const SEAM = 0.5; // seam (design px, 2px after scale-up): after assembly it still reads as tiles, without cutting strokes out of the type

// Assembly curve: soft start, fast middle, long deceleration before landing (more "sucked" into the slot than a symmetric inOutCubic)
const landEase = bezier(0.42, 0, 0.3, 1);

// Poster base image (the whole thing, drawn at PW×PH; each tile takes its own cell)
const h = ACCENT_HUE;
const POSTER_BG = [
  // glowing horizon arc at the bottom: a thin bright ring + outer soft halo
  `radial-gradient(circle at 64% 168%, rgba(0,0,0,0) 0 61%, hsla(${h},80%,78%,0.85) 61.6%, hsla(${h},70%,62%,0.28) 63.2%, hsla(${h},60%,50%,0) 70%)`,
  // ground light inside the arc
  `radial-gradient(ellipse 70% 55% at 64% 100%, hsla(${h},70%,55%,0.32) 0%, hsla(${h},70%,45%,0) 70%)`,
  // key light at the upper left
  `radial-gradient(ellipse 55% 75% at 18% 0%, hsla(${h},45%,78%,0.30) 0%, hsla(${h},45%,70%,0) 65%)`,
  // base color: cool dark vertical gradient
  `linear-gradient(165deg, hsl(${h},30%,21%) 0%, hsl(${h},34%,12%) 55%, hsl(${h},38%,8%) 100%)`,
].join(', ');

// Tile parameter table: grid slot + entry random shard state + exit direction (seeds exactly the same as effect.js)
const TILES = Array.from({ length: N * N }, (_, seed) => {
  const r = Math.floor(seed / N);
  const c = seed % N;
  // exit direction: away from the frame center (the center tiles get a random angle), guaranteeing all fly out of frame
  const ang =
    r === 2 && c === 2
      ? rand(seed + 300) * Math.PI * 2
      : Math.atan2(r - 2 + (rand(seed + 310) - 0.5) * 0.8, c - 2 + (rand(seed + 320) - 0.5) * 0.8);
  return {
    r,
    c,
    dx: (rand(seed) - 0.5) * 900,
    dy: (rand(seed + 50) - 0.5) * 600,
    dz: (rand(seed + 100) - 0.3) * 700,
    rx: (rand(seed + 150) - 0.5) * 360,
    ry: (rand(seed + 200) - 0.5) * 360,
    rz: (rand(seed + 250) - 0.5) * 360,
    exX: Math.cos(ang) * (620 + rand(seed + 330) * 260),
    exY: Math.sin(ang) * (470 + rand(seed + 340) * 220),
    exR: (rand(seed + 350) - 0.5) * 300,
    wob: rand(seed + 360) < 0.5 ? -1 : 1, // direction of the slot-in swing
    delay: (Math.abs(r - 2) + Math.abs(c - 2)) * 0.045,
  };
});

// Type on the poster: kicker + vmotion wordmark (mark + lowercase wordmark; printed on the poster, sliced with the tiles)
const PosterType: React.FC<{ on: number }> = ({ on }) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      width: PW,
      height: PH,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      // bottom padding 16 (= kicker height + gap): the wordmark center lands right on the center of the 3rd row of tiles (y=115), so the mark is not cut open by a horizontal seam
      paddingBottom: 16,
      boxSizing: 'border-box',
      fontFamily: FONT.sans,
      color: '#f3f5fb',
      opacity: on,
    }}
  >
    <div style={{ fontSize: 8.5, fontWeight: 600, letterSpacing: '0.24em', color: `hsla(${h},70%,86%,0.85)` }}>
      INTRODUCING
    </div>
    {/* at font size 22 the row is centered, and the mark lands exactly inside the 2nd column of tiles (x≈76-119), not crossing a vertical seam */}
    <VmotionWordmark size={22} tone="dark" gap={9} />
  </div>
);

const Scene: React.FC = () => {
  const t = useT();
  const T = FRACTURE_DURATION - 1; // t → frame conversion
  const typeOn = seg(t, 0.42, 0.52, E.outCubic);
  // hold segment very slow push-in (starts at 0.45, keeps speed through the scatter without a hard stop)
  const push = 1 + 0.03 * seg(t, 0.45, 1, E.inOutQuad);
  // assembly progress → ambient light behind the poster
  const whole = seg(t, 0.28, 0.55, E.outCubic) * (1 - seg(t, 0.7, 0.86, E.inQuad));
  return (
    <DesignStage raster="zoom">
      <Backdrop tone="dark" light={{ x: 0.5, y: 0.08 }} accent={`hsl(${h},70%,60%)`} grain={0} vignette={0.55} />
      {/* ambient light behind the poster: lights up when assembled, as if the poster is glowing */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 52% 56% at 50% 52%, hsla(${h},70%,58%,0.26) 0%, hsla(${h},70%,50%,0) 70%)`,
          opacity: whole,
        }}
      />
      <div style={{ position: 'absolute', inset: 0, perspective: 900, overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: PW,
            height: PH,
            margin: `${-PH / 2}px 0 0 ${-PW / 2}px`,
            transformStyle: 'preserve-3d',
            transform: `scale(${push})`,
          }}
        >
          {TILES.map((tl, i) => {
            const land = tl.delay + 0.34;
            const tin = seg(t, tl.delay, land, landEase);
            // exit window tightened: the latest corner tiles take off from 0.79 and finish flying before 0.97 (the original take-off at 0.85 left them not yet out of frame at t=1)
            const tout = seg(t, 0.7 + tl.delay * 0.5, 0.7 + tl.delay * 0.5 + 0.18, E.inCubic);
            const inv = 1 - tin; // entry: shard state → in place
            // slot-in swing: within ~10f of landing, one damped rotateX swing (≤2.5°) + a slight press into z
            const since = (t - land) * T; // frames elapsed since landing
            const settle = since > 0 && since < 14 ? Math.exp(-since / 3.2) * Math.sin(since * 0.75) : 0;
            const rx = tl.rx * inv + tl.wob * 2.5 * settle;
            const ry = tl.ry * inv;
            const rz = tl.rz * inv + tl.exR * tout;
            const tz = tl.dz * inv - 4 * Math.abs(settle);
            // orientation shading: the more the normal deviates from the lens the darker (cosθ = cos rx · cos ry)
            const facing = Math.abs(Math.cos((rx * Math.PI) / 180) * Math.cos((ry * Math.PI) / 180));
            const shade = (1 - facing) * 0.6;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: tl.c * TW + SEAM / 2,
                  top: tl.r * TH + SEAM / 2,
                  width: TW - SEAM,
                  height: TH - SEAM,
                  borderRadius: 1.6,
                  overflow: 'hidden',
                  transform: `translate3d(${tl.dx * inv + tl.exX * tout}px,${tl.dy * inv + tl.exY * tout}px,${tz}px)
          rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
                  opacity: Math.min(1, tin * 2.5), // no fade-out on exit, the solid pieces fly out of frame
                  boxShadow: `inset 0 0.35px 0 rgba(255,255,255,0.16), inset 0 0 0 0.3px rgba(255,255,255,0.07)`,
                }}
              >
                {/* this cell's poster slice (base image + type), offset in reverse by grid slot */}
                <div style={{ position: 'absolute', left: -tl.c * TW - SEAM / 2, top: -tl.r * TH - SEAM / 2, width: PW, height: PH, background: POSTER_BG }}>
                  <PosterType on={typeOn} />
                </div>
                {/* orientation shading */}
                {shade > 0.004 && <div style={{ position: 'absolute', inset: 0, background: `rgba(4,6,12,${shade.toFixed(3)})` }} />}
              </div>
            );
          })}
        </div>
      </div>
    </DesignStage>
  );
};

export const Fracture: React.FC = () => {
  const t = useT();
  // only the flight segments get motion blur: assembly (t<0.53) and scatter (t>0.7); the hold segment is for reading the type, kept sharp
  const flying = t < 0.53 || t > 0.7;
  return (
    <AbsoluteFill>
      {flying ? (
        <CameraMotionBlur shutterAngle={170} samples={8}>
          <Scene />
        </CameraMotionBlur>
      ) : (
        <Scene />
      )}
      {/* grain placed outside the blur (multi-sampling would smooth the grain away) */}
      <Grain opacity={0.08} blend="soft-light" />
    </AbsoluteFill>
  );
};
