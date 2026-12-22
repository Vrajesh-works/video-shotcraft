// One episode, two aspect ratios. Everything comes from EpisodeProps, so the
// 16:9 and 9:16 renders share timing, audio and lip sync frame for frame.
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {AvatarScene} from '../avatar/AvatarScene';
import {CaptionRow} from '../components/CaptionRow';
import {STAGE_SCENES} from '../scenes/registry';
import {WIPE_FRAMES, colX, resolveStyle, stageBackground} from '../style/tokens';
import type {EpisodeProps, Layout} from '../types';
import {ColorWipe} from './ColorWipe';
import {ProgressRule, VerticalFrame} from './VerticalFrame';

export const Episode: React.FC<EpisodeProps & {layout: Layout}> = (props) => {
  const {layout, scenes, audio, avatar, mouthCues, energy, energyHz, series} = props;
  const style = resolveStyle(props.style);
  const portrait = layout === 'portrait';

  return (
    <AbsoluteFill style={{background: stageBackground(style.page)}}>
      {scenes.map((scene) => {
        let body: React.ReactNode;
        if (scene.type === 'avatar') {
          body = (
            <AvatarScene
              scene={scene}
              style={style}
              layout={layout}
              avatarSrc={avatar.src}
              rig={avatar.rig}
              cues={mouthCues}
              energy={energy}
              energyHz={energyHz}
              series={series}
            />
          );
        } else {
          const Stage = STAGE_SCENES[scene.type];
          const stage = <Stage scene={scene} style={style} />;
          if (portrait) {
            body = (
              <VerticalFrame scene={scene} style={style} series={series}>
                {stage}
              </VerticalFrame>
            );
          } else {
            const needsCaption = (scene.type === 'manim' || scene.type === 'media') && scene.caption;
            body = (
              <AbsoluteFill>
                {stage}
                {needsCaption ? (
                  <div style={{position: 'absolute', left: colX(0) - 24, bottom: 64, padding: '0 24px 20px', background: style.page}}>
                    <CaptionRow text={scene.caption!} lead={scene.chapter} style={style} size={40} width={900} />
                  </div>
                ) : null}
              </AbsoluteFill>
            );
          }
        }
        return (
          <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames} name={`${scene.type}:${scene.id}`}>
            {body}
          </Sequence>
        );
      })}

      {scenes.slice(1).map((scene, i) => (
        <Sequence key={`wipe-${scene.id}`} from={Math.max(0, scene.from - WIPE_FRAMES / 2)} durationInFrames={WIPE_FRAMES} name="wipe">
          <ColorWipe color={i % 2 === 0 ? style.signal : style.rule} vertical={portrait} />
        </Sequence>
      ))}

      {portrait ? <ProgressRule color={style.signal} /> : null}

      {audio.voice ? <Audio src={staticFile(audio.voice)} /> : null}
      {(audio.sfx ?? []).map((s, i) => (
        <Sequence key={`sfx-${i}`} from={s.frame} name="sfx">
          <Audio src={staticFile(s.src)} volume={s.volume ?? 0.6} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
