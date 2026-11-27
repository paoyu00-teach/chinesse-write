export type Phrase = {
  text: string;
  section: string;
  start: number; // seconds
  end: number;
  chars: number[]; // time each Chinese character is sung
};

// One background shot. Images get a slow camera move; videos (e.g. Veo clips) play muted.
export type Scene = {
  from: number; // seconds
  to: number;
  src: string; // file inside public/
  type: 'image' | 'video';
  clipSeconds?: number; // length of the video file (default 8, Veo's clip length)
};

export type SongConfig = {
  id: string;
  title: string;
  subtitle: string;
  artist: string;
  audio: string;
  duration: number;
  phrases: Phrase[];
  scenes: Scene[];
};
