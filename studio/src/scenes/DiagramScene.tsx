// Boxes-and-arrows diagram built step by step. Works for system design, a
// process, a family tree, a supply chain, a plot outline: anything that is
// things plus relations. Nodes wipe in, edges grow along their length.
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Grid} from '../components/Grid';
import {ClipText} from '../components/ClipText';
import {FONT, MONO} from '../style/fonts';
import {colX, snapEase, stageBackground} from '../style/tokens';
import type {DiagramEdge, DiagramNode} from '../types';
import type {StageSceneProps} from './types';

const edgeId = (e: DiagramEdge) => `${e.from}->${e.to}`;

// Where the segment from a box centre towards (tx, ty) leaves the box.
const exitPoint = (cx: number, cy: number, w: number, h: number, tx: number, ty: number) => {
  const dx = tx - cx;
  const dy = ty - cy;
  if (dx === 0 && dy === 0) return {x: cx, y: cy};
  const sx = Math.abs(dx) > 0 ? w / 2 / Math.abs(dx) : Infinity;
  const sy = Math.abs(dy) > 0 ? h / 2 / Math.abs(dy) : Infinity;
  const s = Math.min(sx, sy);
  return {x: cx + dx * s, y: cy + dy * s};
};

export const DiagramScene: React.FC<StageSceneProps> = ({scene, style}) => {
  const frame = useCurrentFrame();
  const nodes: DiagramNode[] = scene.props.nodes ?? [];
  const edges: DiagramEdge[] = scene.props.edges ?? [];
  const heading = (scene.props.heading as string | undefined) ?? '';

  const steps: string[][] =
    scene.props.steps && scene.props.steps.length > 0
      ? scene.props.steps
      : [...nodes.map((n) => [n.id]), ...edges.map((e) => [edgeId(e)])];

  const span = Math.max(8, Math.floor((scene.durationInFrames * 0.75) / Math.max(1, steps.length)));
  const startOf = new Map<string, number>();
  steps.forEach((ids, i) => ids.forEach((id) => startOf.set(id, 8 + i * span)));
  const lastStep = steps.length - 1;
  const lastIds = new Set(steps[lastStep] ?? []);
  const reveal = (id: string, dur = 14) => {
    const s = startOf.get(id) ?? 8;
    return interpolate(frame, [s, s + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: snapEase});
  };

  const top = heading ? 230 : 120;
  const areaH = 1080 - top - 110;
  const pos = (n: DiagramNode) => ({
    cx: colX(0) + n.x * (1920 - colX(0) * 2),
    cy: top + n.y * areaH,
    w: n.w ?? 300,
    h: n.h ?? 120,
  });
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT, color: style.ink}}>
      <Grid color={style.rule} />
      {heading ? (
        <div style={{position: 'absolute', left: colX(0), top: 96}}>
          <ClipText text={heading} style={{fontSize: 64, fontWeight: 800, letterSpacing: '-0.03em'}} />
        </div>
      ) : null}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <marker id="arrow-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={style.ink} />
          </marker>
          <marker id="arrow-signal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill={style.signal} />
          </marker>
        </defs>
        {edges.map((e) => {
          const a = byId.get(e.from);
          const b = byId.get(e.to);
          if (!a || !b) return null;
          const pa = pos(a);
          const pb = pos(b);
          const p1 = exitPoint(pa.cx, pa.cy, pa.w + 16, pa.h + 16, pb.cx, pb.cy);
          const p2 = exitPoint(pb.cx, pb.cy, pb.w + 16, pb.h + 16, pa.cx, pa.cy);
          const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
          const p = interpolate(frame, [startOf.get(edgeId(e)) ?? 8, (startOf.get(edgeId(e)) ?? 8) + 16], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const color = e.accent ? style.signal : style.ink;
          return (
            <g key={edgeId(e)} opacity={p > 0 ? 1 : 0}>
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p1.x + (p2.x - p1.x) * p}
                y2={p1.y + (p2.y - p1.y) * p}
                stroke={color}
                strokeWidth={e.accent ? 5 : 3}
                markerEnd={p > 0.98 && len > 1 ? `url(#arrow-${e.accent ? 'signal' : 'ink'})` : undefined}
              />
              {e.label && p > 0.6 ? (
                <text
                  x={(p1.x + p2.x) / 2}
                  y={(p1.y + p2.y) / 2 - 14}
                  textAnchor="middle"
                  fontFamily={MONO}
                  fontSize={24}
                  fill={e.accent ? style.signal : style.grey}
                >
                  {e.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      {nodes.map((n) => {
        const {cx, cy, w, h} = pos(n);
        const p = reveal(n.id);
        const highlight = n.accent || lastIds.has(n.id);
        return (
          <div
            key={n.id}
            style={{
              position: 'absolute',
              left: cx - w / 2,
              top: cy - h / 2,
              width: w,
              height: h,
              background: n.accent ? style.signal : style.paper,
              border: `2px solid ${highlight ? (n.accent ? style.signal : style.ink) : style.grey}`,
              clipPath: `inset(${(1 - p) * 100}% 0 0 0)`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '0 24px',
              boxSizing: 'border-box',
            }}
          >
            <div style={{fontSize: 40, fontWeight: 700, letterSpacing: '-0.02em', color: n.accent ? style.onSignal : style.ink, lineHeight: 1.05}}>{n.label}</div>
            {n.sub ? <div style={{fontFamily: MONO, fontSize: 20, color: n.accent ? style.onSignal : style.grey, marginTop: 8}}>{n.sub}</div> : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
