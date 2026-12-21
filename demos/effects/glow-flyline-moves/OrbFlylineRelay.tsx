// orb-flyline-relay: light spot flyline relay: the ambient layer (light spots) and the event layer (flylines) resonate on the same frame: on the frame a flyline lands,
// the light spot behind the node surges brighter for a beat, the background "answering" the foreground.
//
// Second-round redesign (midnight relay, three glass nodes):
// - look = midnight (deep blue night, electric blue, cyan). The three gray cards are replaced by three 240px glass nodes of the vmotion film workflow
//   "Brief -> Storyboard -> Ship" (the brand round swapped in for the voice AI "Tessel" Listen -> Understand -> Act), laid out horizontally with undulation (middle high, sides low), and the flylines are hop-by-hop
//   arcs between the nodes, reading as a "relay" rather than a connection diagram. Behind each node sits a 720-820px light spot (electric blue / cyan / violet-blue),
//   drifting slightly along with the nodes.
// - Resonance (the key to the composition): flyline landing frame = node lit frame = surge start frame of the light spot behind it (one shared constant), the light spot rises in 5f to
//   1+1.6 times brightness and scales up 12%, dissipating over 15f; on the same frame the node gets an outline pulse + a ring of impact. Offset by >= 2f and the "answering" is no longer readable.
// - Flyline: white core + two layers of cyan-blue glow, bright head leading with a comet tail, growth curve with a wind-up at the start and deceleration into the station; 4f after arrival the whole line dissipates over 14f
//   into a row of fine dotted dashes (the energy has been handed over, only the path remains), distinguishing it from flyline-arc's "persistent line".
// - Wrap-up: after C lights up a 72px headline "Say it once. vmotion does the rest." rises word by word (the brand name in cyan),
//   the light spots converge and freeze with out-sine over 110-140f, and the last 25f are truly still.
// - Camera: 1->1.04 very slow push-in throughout, the focus drifts from A to C with the relay (no velocity jumps at start or end).
//
// Timeline (30fps, 165f total):
//   0-20     light spots light up, three nodes rise staggered (0 / 4 / 8f); A lights at 10f (with its own light spot)
//   22-48    line 1 A->B (26f)
//   48       B lights = B light spot surge (same frame)
//   58-82    line 2 B->C (24f)
//   82       C lights = C light spot surge (same frame)
//   92-122   headline rises word by word; both lines have dissipated into fine dotted dashes
//   110-140  light spot drift converges and freezes with out-sine
//   140-165  truly still hold
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, FONT, bezier, mix, ramp } from '../../_fixtures/Polish';
import { LOOKS, Stage, TextReveal, alpha, type } from '../../_fixtures/Look';
import { BRAND } from '../../_fixtures/Brand';

export const ORB_FLYLINE_RELAY_DURATION = 165; // 5.5s: action ends before f98, light spots freeze at f140, the last 25f truly still

const L = LOOKS.midnight;
const TAU = Math.PI * 2;

type Pt = { x: number; y: number };
const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
};
const h = (n: number) => {
  const s = Math.sin(n * 127.3) * 43758.5453;
  return s - Math.floor(s);
};
const grow = bezier(0.45, 0, 0.2, 1);

// Drift time: 0-110 at the same speed, 110-140 out-sine convergence (initial slope = 1), frozen after that
const T0 = 110, TS = 30;
const drift = (f: number) => (f <= T0 ? f : T0 + (2 * TS / Math.PI) * Math.sin((Math.PI / 2) * Math.min(1, (f - T0) / TS)));

// ───────────── Nodes ─────────────
const R = 120;
const LIT_B = 48; // line 1 landing = B lit = B light spot surge
const LIT_C = 82; // line 2 landing = C lit = C light spot surge

type NodeDef = { x: number; y: number; label: string; sub: string; litAt: number; inAt: number; orb: string; orbSize: number; seed: number; icon: React.ReactNode };
const ICON_STROKE = { fill: 'none', strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const NODES: NodeDef[] = [
  {
    x: 400, y: 470, label: 'Brief', sub: 'One prompt · 1 page', litAt: 10, inAt: 0, orb: '#3d63ff', orbSize: 820, seed: 1,
    icon: <g {...ICON_STROKE}><rect x={-18} y={-44} width={36} height={60} rx={18} /><path d="M-34 0 C -34 22 -18 34 0 34 C 18 34 34 22 34 0 M0 34 V48" /></g>,
  },
  {
    x: 960, y: 380, label: 'Storyboard', sub: '8 shots · beat-synced', litAt: LIT_B, inAt: 4, orb: L.accent2, orbSize: 760, seed: 2,
    icon: <g {...ICON_STROKE}><path d="M0 -44 C 4 -14 14 -4 44 0 C 14 4 4 14 0 44 C -4 14 -14 4 -44 0 C -14 -4 -4 -14 0 -44 Z" /><path d="M30 -38 v14 M23 -31 h14" /></g>,
  },
  {
    x: 1520, y: 470, label: 'Ship', sub: 'launch-film.mp4', litAt: LIT_C, inAt: 8, orb: '#7f74ff', orbSize: 720, seed: 3,
    icon: <g {...ICON_STROKE}><path d="M-40 4 L 38 -34 L 14 40 L 2 12 Z M2 12 L 38 -34" /></g>,
  },
];

// Surge for a beat: 5f out rise, 15f dissipation
const surge = (f: number, at: number) => (f < at ? 0 : f <= at + 5 ? ramp(f, at, 5, EASE.out) : 1 - ramp(f, at + 5, 15, EASE.swift));

const edge = (n: NodeDef, deg: number): Pt => ({ x: n.x + R * Math.cos((deg * Math.PI) / 180), y: n.y + R * Math.sin((deg * Math.PI) / 180) });

const LINES = [
  { start: LIT_B - 26, dur: 26, p0: edge(NODES[0], -48), p3: edge(NODES[1], 200), lift: 170 },
  { start: LIT_C - 24, dur: 24, p0: edge(NODES[1], -20), p3: edge(NODES[2], 228), lift: 170 },
].map((l) => {
  const dx = l.p3.x - l.p0.x;
  const top = Math.min(l.p0.y, l.p3.y) - l.lift;
  return { ...l, p1: { x: l.p0.x + dx * 0.22, y: top }, p2: { x: l.p0.x + dx * 0.78, y: top } };
});

const N = 80;
const Flyline: React.FC<{ f: number; ln: typeof LINES[number] }> = ({ f, ln }) => {
  const { start, dur, p0, p1, p2, p3 } = ln;
  if (f < start) return null;
  const e = grow(Math.min(1, (f - start) / dur));
  const growing = f < start + dur;
  const fade = 1 - ramp(f, start + dur + 4, 14, EASE.swift); // the whole line dissipates 4f after arrival
  const dots = ramp(f, start + dur + 6, 14, EASE.out); // leaves a fine dotted-dash path
  const pts: Pt[] = [];
  const n = Math.max(2, Math.ceil(e * N) + 1);
  for (let i = 0; i < n; i++) pts.push(bez(p0, p1, p2, p3, Math.min(i / N, e)));
  const head = bez(p0, p1, p2, p3, e);
  pts[pts.length - 1] = head;
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const segs = [];
  if (fade > 0) {
    for (let i = 0; i < pts.length - 1; i++) {
      const k = Math.min(i / N, e) / Math.max(e, 0.001);
      segs.push(<line key={i} x1={pts[i].x} y1={pts[i].y} x2={pts[i + 1].x} y2={pts[i + 1].y} stroke="#f2f7ff" strokeWidth={3.2} strokeLinecap="butt" strokeOpacity={(0.12 + 0.88 * k * k) * fade} />);
    }
  }
  const comet = pts.slice(Math.max(0, pts.length - 9)).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const full = Array.from({ length: 23 }, (_, i) => bez(p0, p1, p2, p3, (i + 1) / 24));
  return (
    <g>
      {dots > 0 && full.map((p, i) => <circle key={`d${i}`} cx={p.x} cy={p.y} r={2.6} fill={L.accent} opacity={dots * 0.55} />)}
      {fade > 0 && (
        <g>
          <polyline points={poly} fill="none" stroke={L.accent} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={0.12 * fade} />
          <polyline points={poly} fill="none" stroke={L.accent2} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={0.3 * fade} />
          {segs}
        </g>
      )}
      {growing && (
        <g>
          <polyline points={comet} fill="none" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeOpacity={0.6} />
          <circle cx={head.x} cy={head.y} r={44} fill="url(#relayHalo)" />
          <circle cx={head.x} cy={head.y} r={7.5} fill="#ffffff" />
        </g>
      )}
    </g>
  );
};

const Node: React.FC<{ f: number; n: NodeDef; ox: number; oy: number }> = ({ f, n, ox, oy }) => {
  const enter = ramp(f, n.inAt, 22, EASE.snappy);
  const lit = ramp(f, n.litAt, 8, EASE.out);
  const pulse = f < n.litAt ? 0 : f <= n.litAt + 6 ? ramp(f, n.litAt, 6, EASE.out) : mix(1, 0.35, ramp(f, n.litAt + 6, 16, EASE.out));
  const ring = n.litAt > 20 ? ramp(f, n.litAt, 20, EASE.linear) : 0;
  const x = n.x + ox, y = n.y + oy + (1 - enter) * 40;
  const c = n.orb;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, opacity: enter }}>
      {/* Impact ring */}
      {ring > 0 && ring < 1 && (
        <div style={{
          position: 'absolute', left: x, top: y, width: 0, height: 0,
        }}>
          <div style={{
            position: 'absolute', left: -R * mix(1, 2.3, EASE.snappy(ring)), top: -R * mix(1, 2.3, EASE.snappy(ring)),
            width: 2 * R * mix(1, 2.3, EASE.snappy(ring)), height: 2 * R * mix(1, 2.3, EASE.snappy(ring)), borderRadius: '50%',
            border: `${mix(4, 1, ring).toFixed(2)}px solid ${alpha('#e9f6ff', 0.8 * (1 - ring))}`, boxSizing: 'border-box',
          }} />
        </div>
      )}
      {/* Glass nodes */}
      <div style={{
        position: 'absolute', left: x - R, top: y - R, width: 2 * R, height: 2 * R, borderRadius: '50%',
        background: `radial-gradient(circle at 50% 28%, ${alpha('#2a3a66', 0.92)} 0%, ${alpha('#121a30', 0.94)} 62%, ${alpha('#0b1122', 0.96)} 100%)`,
        boxShadow: `inset 0 0 0 1.5px ${alpha(lit > 0 ? c : '#a0beff', 0.14 + 0.66 * pulse)}, inset 0 2px 0 rgba(255,255,255,0.12), ` +
          `inset 0 0 ${(50 * lit).toFixed(1)}px ${alpha(c, 0.28 * lit)}, 0 0 ${(70 * pulse).toFixed(1)}px ${alpha(c, 0.5 * pulse)}, 0 40px 80px -30px rgba(0,0,0,0.9)`,
      }}>
        <svg width={2 * R} height={2 * R} viewBox="-120 -120 240 240" style={{ position: 'absolute', inset: 0 }}>
          <g stroke={lit > 0.5 ? '#ffffff' : L.ink3} style={{ filter: lit > 0.5 ? `drop-shadow(0 0 10px ${alpha(c, 0.8)})` : undefined }}>{n.icon}</g>
        </svg>
      </div>
      {/* Labels */}
      <div style={{ position: 'absolute', left: x - 260, width: 520, top: y + R + 34, textAlign: 'center' }}>
        <div style={{ ...type(52, 650), color: lit > 0.5 ? L.ink : L.ink3 }}>{n.label}</div>
        <div style={{ ...type(32, 450), color: lit > 0.5 ? L.ink2 : alpha(L.ink3, 0.7), marginTop: 10, ...(n.label === 'Ship' ? { fontFamily: FONT.mono, letterSpacing: '0em' } : null) }}>{n.sub}</div>
      </div>
    </div>
  );
};

export const OrbFlylineRelay: React.FC = () => {
  const f = useCurrentFrame();
  const t = drift(f);
  const cam = 1 + 0.04 * ramp(f, 0, 140, EASE.smooth);
  const fx = mix(700, 1200, ramp(f, 10, 100, EASE.smooth));
  const orbIn = 0.3 + 0.7 * ramp(f, 0, 20, EASE.out);

  // Nodes and light spots drift slightly together (nodes drift less = parallax: light spots are behind)
  const offs = NODES.map((n) => {
    const a = h(n.seed * 7 + 1) * TAU, b = h(n.seed * 7 + 2) * TAU;
    return {
      ox: 120 * Math.sin((TAU * t) / (118 + n.seed * 9) + a), oy: 90 * Math.sin((TAU * t) / (134 - n.seed * 11) + b),
    };
  });

  const nodeOffs = offs.map((o) => ({ ox: o.ox * 0.22, oy: o.oy * 0.22 })); // nodes drift only 22%: light spots behind and nodes in front give parallax

  return (
    <AbsoluteFill style={{ background: L.bg[2] }}>
      <Stage look={L} keyLight={{ x: 0.5, y: -0.05 }} fill={null} intensity={0.8} />

      <AbsoluteFill style={{ transform: `scale(${cam})`, transformOrigin: `${fx}px 470px` }}>
        {/* Light spots: one behind each node; always lit after lighting, surging on the same frame at the landing frame */}
        {NODES.map((n, i) => {
          const s = surge(f, n.litAt);
          const base = n.litAt <= 10 ? 0.4 + 0.6 * ramp(f, n.litAt, 10, EASE.out) : 0.35 + 0.65 * ramp(f, n.litAt, 8, EASE.out);
          const k = (0.5 * base) * (1 + 1.6 * s);
          const sz = n.orbSize * (1 + 0.12 * s);
          const x = n.x + offs[i].ox, y = n.y + offs[i].oy;
          return (
            <div key={i} style={{
              position: 'absolute', left: x - sz / 2, top: y - sz / 2, width: sz, height: sz, borderRadius: '50%', mixBlendMode: 'screen', opacity: orbIn,
              background: `radial-gradient(circle closest-side, ${alpha(n.orb, Math.min(1, k))} 0%, ${alpha(n.orb, Math.min(1, k * 0.55))} 25%, ${alpha(n.orb, k * 0.22)} 52%, ${alpha(n.orb, k * 0.06)} 76%, ${alpha(n.orb, 0)} 100%)`,
            }} />
          );
        })}

        <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <defs>
            <radialGradient id="relayHalo">
              <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
              <stop offset="30%" stopColor={alpha(L.accent2, 0.35)} />
              <stop offset="100%" stopColor={alpha(L.accent, 0)} />
            </radialGradient>
          </defs>
          {/* Flyline coordinates follow the node drift: endpoints shift with the node offsets */}
          {LINES.map((ln, i) => {
            const a = nodeOffs[i], b = nodeOffs[i + 1];
            const shift = (p: Pt, w: number) => ({ x: p.x + mix(a.ox, b.ox, w), y: p.y + mix(a.oy, b.oy, w) });
            const moved = { ...ln, p0: shift(ln.p0, 0), p1: shift(ln.p1, 0.25), p2: shift(ln.p2, 0.75), p3: shift(ln.p3, 1) };
            return <Flyline key={i} f={f} ln={moved} />;
          })}
        </svg>

        {NODES.map((n, i) => <Node key={i} f={f} n={n} ox={nodeOffs[i].ox} oy={nodeOffs[i].oy} />)}
      </AbsoluteFill>

      {/* Closing headline (does not move with the camera push, sits steady at the lower edge of the frame) */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 862, textAlign: 'center' }}>
        <TextReveal text={`Say it once. ${BRAND.name} does the rest.`} by="word" variant="rise" start={92} each={18} gap={3.5}
          style={{ ...type(72, 700), color: L.ink }}
          unitStyle={(i) => (i === 3 ? { color: L.accent2 } : {})} />
      </div>
    </AbsoluteFill>
  );
};
