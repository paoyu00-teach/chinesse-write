import type {Scene, SongConfig} from '../types';
import timing from '../../public/changting/timing.json';
import clips from '../../public/changting/scenes.json';

const DURATION = 192.1;
const COVER = 'changting/cover.jpg';

// Background plan: every clip listed in public/changting/scenes.json (e.g. Veo clips in
// public/changting/clips/) plays in its time range; any gap is filled with the portrait.
const withCoverInGaps = (list: Scene[]): Scene[] => {
  const sorted = [...list].sort((a, b) => a.from - b.from);
  const out: Scene[] = [];
  let t = 0;
  for (const s of sorted) {
    if (s.from - t > 0.5) out.push({from: t, to: s.from, src: COVER, type: 'image'});
    out.push(s);
    t = Math.max(t, s.to);
  }
  if (DURATION - t > 0.5) out.push({from: t, to: DURATION, src: COVER, type: 'image'});
  return out;
};

export const changting: SongConfig = {
  id: 'changting',
  title: '長亭燈',
  subtitle: '柳永',
  artist: 'paoyu',
  audio: 'changting/song.mp3',
  duration: DURATION,
  phrases: timing,
  scenes: withCoverInGaps(clips as Scene[]),
};
