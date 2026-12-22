// Embeds a pre-rendered clip (Manim output, a screen recording) or a still.
// A clip shorter than its scene holds its last frame; longer clips are cut.
import {AbsoluteFill, Freeze, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {stageBackground} from '../style/tokens';
import {FONT, MONO} from '../style/fonts';
import type {StageSceneProps} from './types';

const isImage = (src: string) => /\.(png|jpe?g|webp|gif|svg)$/i.test(src);

export const MediaScene: React.FC<StageSceneProps> = ({scene, style}) => {
  const src = scene.props.src as string | null | undefined;
  const clipFrames = (scene.props.clipFrames as number | undefined) ?? scene.durationInFrames;
  const fit = scene.props.fit ?? 'contain';
  const mediaStyle: React.CSSProperties = {width: '100%', height: '100%', objectFit: fit};

  if (!src) {
    // Missing clip: render a labelled placeholder instead of failing the job.
    return (
      <AbsoluteFill style={{background: stageBackground(style.page), fontFamily: FONT, alignItems: 'center', justifyContent: 'center'}}>
        <div style={{border: `2px dashed ${style.grey}`, padding: '48px 64px', textAlign: 'center'}}>
          <div style={{fontSize: 48, fontWeight: 700, color: style.ink}}>{scene.type === 'manim' ? 'Manim clip not rendered' : 'Media missing'}</div>
          <div style={{fontFamily: MONO, fontSize: 24, color: style.grey, marginTop: 16}}>{String(scene.props.scene ?? scene.props.file ?? scene.id)}</div>
        </div>
      </AbsoluteFill>
    );
  }

  if (isImage(src)) {
    return (
      <AbsoluteFill style={{background: stageBackground(style.page)}}>
        <Img src={staticFile(src)} style={mediaStyle} />
      </AbsoluteFill>
    );
  }

  const playFrames = Math.max(1, Math.min(clipFrames, scene.durationInFrames));
  return (
    <AbsoluteFill style={{background: stageBackground(style.page)}}>
      <Sequence durationInFrames={playFrames} layout="none">
        <OffthreadVideo src={staticFile(src)} muted style={mediaStyle} />
      </Sequence>
      {scene.durationInFrames > playFrames ? (
        <Sequence from={playFrames} layout="none">
          <Freeze frame={playFrames - 1}>
            <OffthreadVideo src={staticFile(src)} muted style={mediaStyle} />
          </Freeze>
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
