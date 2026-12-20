import {Composition, type CalculateMetadataFunction} from 'remotion';
import {DEMO_PROPS} from './demoProps';
import {Episode} from './episode/Episode';
import {Thumbnail} from './episode/Thumbnail';
import {WebGLSmoke} from './smoke/WebGLSmoke';
import type {EpisodeProps} from './types';

// Duration and fps always come from the resolved props, never from code.
const fromProps: CalculateMetadataFunction<EpisodeProps> = ({props}) => ({
  durationInFrames: Math.max(1, props.durationInFrames),
  fps: props.fps,
});

const Landscape: React.FC<EpisodeProps> = (p) => <Episode {...p} layout="landscape" />;
const Portrait: React.FC<EpisodeProps> = (p) => <Episode {...p} layout="portrait" />;

export const Root: React.FC = () => (
  <>
    <Composition id="Episode-16x9" component={Landscape} width={1920} height={1080} fps={30} durationInFrames={900} defaultProps={DEMO_PROPS} calculateMetadata={fromProps} />
    <Composition id="Episode-9x16" component={Portrait} width={1080} height={1920} fps={30} durationInFrames={900} defaultProps={DEMO_PROPS} calculateMetadata={fromProps} />
    <Composition id="Thumbnail-16x9" component={Thumbnail} width={1280} height={720} fps={30} durationInFrames={1} defaultProps={DEMO_PROPS} />
    <Composition id="WebGLSmoke" component={WebGLSmoke} width={1920} height={1080} fps={30} durationInFrames={30} defaultProps={DEMO_PROPS} />
  </>
);
