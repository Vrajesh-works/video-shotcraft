// Props used by Remotion Studio and the smoke test when no episode is staged.
// Real renders always pass --props=public/episode/props.json.
import type {EpisodeProps, MouthCue} from './types';
import {hash01} from './lib/visemes';

const FPS = 30;
const SHAPES = ['B', 'C', 'D', 'C', 'B', 'E', 'A', 'F', 'C', 'G', 'H', 'B', 'D', 'X'];

// Fake "speech": deterministic mouth shapes, 70 to 160 ms each.
const fakeCues = (seconds: number): MouthCue[] => {
  const out: MouthCue[] = [];
  let t = 0;
  let i = 0;
  while (t < seconds) {
    const d = 0.07 + hash01(i) * 0.09;
    const pause = hash01(i + 999) > 0.93;
    out.push({start: t, end: t + d, value: pause ? 'X' : SHAPES[Math.floor(hash01(i + 77) * SHAPES.length)]});
    t += pause ? d * 3 : d;
    i++;
  }
  return out;
};

const s = (sec: number) => Math.round(sec * FPS);

export const DEMO_PROPS: EpisodeProps = {
  fps: FPS,
  durationInFrames: s(30),
  title: 'How a cache makes slow things fast',
  series: 'Vmotion / Demo',
  audio: {voice: null},
  avatar: {src: null, rig: 'auto'},
  mouthCues: fakeCues(30),
  thumbnail: {headline: 'Why your app feels slow', kicker: 'Ep 01', accentWord: 'slow'},
  scenes: [
    {id: 'hook', type: 'avatar', from: 0, durationInFrames: s(5), chapter: 'Intro', caption: 'Your app is slow for one boring reason.', props: {framing: 'bust'}},
    {id: 'ch1', type: 'title', from: s(5), durationInFrames: s(4), chapter: 'The problem', props: {kicker: '01', headline: 'Every request goes all the way down'}},
    {
      id: 'flow',
      type: 'diagram',
      from: s(9),
      durationInFrames: s(7),
      chapter: 'The problem',
      caption: 'Without a cache, every read hits the database.',
      props: {
        heading: 'Read path',
        nodes: [
          {id: 'client', label: 'Client', x: 0.08, y: 0.45, sub: 'browser'},
          {id: 'api', label: 'API', x: 0.42, y: 0.45, sub: '12 ms'},
          {id: 'cache', label: 'Cache', x: 0.42, y: 0.05, accent: true, sub: 'hit: 1 ms'},
          {id: 'db', label: 'Database', x: 0.85, y: 0.45, sub: '180 ms'},
        ],
        edges: [
          {from: 'client', to: 'api', label: 'GET /feed'},
          {from: 'api', to: 'db', label: 'SELECT'},
          {from: 'api', to: 'cache', label: 'lookup', accent: true},
        ],
        steps: [['client'], ['api', 'client->api'], ['db', 'api->db'], ['cache', 'api->cache']],
      },
    },
    {id: 'stat', type: 'stat', from: s(16), durationInFrames: s(4), chapter: 'The fix', props: {value: 180, suffix: 'x', label: 'faster reads on a cache hit'}},
    {id: 'list', type: 'bullets', from: s(20), durationInFrames: s(5), chapter: 'The fix', props: {heading: 'Cache it when', items: ['Reads beat writes', 'Stale for a second is fine', 'The key is cheap to build']}},
    {id: 'outro', type: 'avatar', from: s(25), durationInFrames: s(5), chapter: 'Takeaway', caption: 'Cache the reads you repeat. Measure first.', props: {framing: 'close', side: 'left'}},
  ],
};
