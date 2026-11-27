import React from 'react';
import {Composition} from 'remotion';
import {LyricMV} from './LyricMV';
import {changting} from './songs/changting';

const FPS = 30;

export const Root: React.FC = () => (
  <>
    <Composition
      id="changting"
      component={LyricMV}
      width={1920}
      height={1080}
      fps={FPS}
      durationInFrames={Math.ceil(changting.duration * FPS)}
      defaultProps={{song: changting}}
    />
  </>
);
