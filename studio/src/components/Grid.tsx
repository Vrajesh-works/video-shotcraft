import {AbsoluteFill} from 'remotion';
import {STAGE, colX} from '../style/tokens';

// Faint 12-column grid. Visible structure is part of the style; keep it quiet.
export const Grid: React.FC<{color: string; opacity?: number; width?: number; height?: number}> = ({
  color,
  opacity = 0.5,
  width = STAGE.w,
  height = STAGE.h,
}) => {
  const sx = width / STAGE.w;
  const lines = Array.from({length: STAGE.cols + 1}, (_, i) =>
    i === STAGE.cols ? (STAGE.w - STAGE.margin) * sx : colX(i) * sx,
  );
  return (
    <AbsoluteFill style={{opacity}}>
      <svg width={width} height={height}>
        {lines.map((x, i) => (
          <line key={i} x1={x} x2={x} y1={0} y2={height} stroke={color} strokeWidth={1} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
