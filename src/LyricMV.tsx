import React, {useEffect, useState} from 'react';
import '@fontsource/noto-serif-tc/500.css';
import '@fontsource/noto-serif-tc/700.css';
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type {Phrase, Scene, SongConfig} from './types';

const FONT = '"Noto Serif TC", serif';
const WARM = '#ffd9a0';
const HAN = /[一-鿿]/;
const XFADE = 0.8; // seconds of cross-fade between background scenes

const useFonts = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    document.fonts.ready.then(() => continueRender(handle));
  }, [handle]);
};

// ---------- background ----------

const SceneLayer: React.FC<{scene: Scene; index: number}> = ({scene, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const len = (scene.to - scene.from) * fps;
  const opacity = interpolate(frame, [0, XFADE * fps], [index === 0 ? 1 : 0, 1], {
    extrapolateRight: 'clamp',
  });
  const style: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover'};

  if (scene.type === 'video') {
    return (
      <AbsoluteFill style={{opacity}}>
        {/* Veo clips are ~8s; if a scene is longer, slow the clip down so it fills it */}
        <OffthreadVideo
          src={staticFile(scene.src)}
          muted
          playbackRate={Math.min(1, (scene.clipSeconds ?? 8) / (scene.to - scene.from + XFADE))}
          style={style}
        />
      </AbsoluteFill>
    );
  }
  // slow push-in with a gentle drift, alternating direction per scene
  const p = frame / len;
  const scale = interpolate(p, [0, 1], [1.04, 1.16]);
  const dx = interpolate(p, [0, 1], [0, index % 2 === 0 ? -30 : 30]);
  const dy = interpolate(p, [0, 1], [0, -18]);
  return (
    <AbsoluteFill style={{opacity}}>
      <Img
        src={staticFile(scene.src)}
        style={{...style, transform: `translate(${dx}px, ${dy}px) scale(${scale})`}}
      />
    </AbsoluteFill>
  );
};

const Background: React.FC<{scenes: Scene[]; fps: number}> = ({scenes, fps}) => (
  <AbsoluteFill style={{backgroundColor: '#0b0b0d'}}>
    {scenes.map((s, i) => {
      const from = Math.round(s.from * fps);
      // overlap with the next scene so they cross-fade
      const to = Math.round((s.to + (i < scenes.length - 1 ? XFADE : 0)) * fps);
      return (
        <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)} layout="none">
          <SceneLayer scene={s} index={i} />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

// ---------- atmosphere ----------

const Embers: React.FC<{intensity: number}> = ({intensity}) => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(36).fill(0).map((_, i) => {
        const speed = 18 + random(`s${i}`) * 30;
        const size = 3 + random(`z${i}`) * 6;
        const x0 = random(`x${i}`) * width;
        const cycle = (height + 100) / speed;
        const local = (t + random(`o${i}`) * cycle) % cycle;
        const y = height + 50 - local * speed;
        const x = x0 + Math.sin(t * 0.6 + i) * 30;
        const life = local / cycle;
        const o = Math.sin(life * Math.PI) * (0.35 + 0.5 * random(`a${i}`)) * intensity;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              background: WARM,
              opacity: o,
              boxShadow: `0 0 ${size * 3}px ${size}px rgba(255,190,110,0.55)`,
              filter: 'blur(0.5px)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- lyrics ----------

// Break long phrases at 、 so a line never gets too wide.
const splitLines = (text: string): string[] => {
  if (text.length <= 16) return [text];
  const parts = text.split('、');
  const lines: string[] = [];
  let cur = '';
  for (const p of parts) {
    const next = cur ? `${cur}、${p}` : p;
    if (cur && next.length > 16) {
      lines.push(cur + '、');
      cur = p;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
};

// `hideAt`: when the next line starts appearing, so two lines never overlap.
const LyricLine: React.FC<{phrase: Phrase; t: number; hideAt: number}> = ({phrase, t, hideAt}) => {
  const fadeIn = interpolate(t, [phrase.start - 0.12, phrase.start + 0.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outEnd = Math.min(phrase.end + 0.35, hideAt);
  const fadeOut = interpolate(t, [outEnd - 0.2, outEnd], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lift = interpolate(fadeIn, [0, 1], [18, 0]);

  // give every visible character (incl. punctuation) the time of its Chinese char
  let han = 0;
  const lines = splitLines(phrase.text).map((line) =>
    [...line].map((ch) => {
      const time = phrase.chars[Math.min(han, phrase.chars.length - 1)] ?? phrase.start;
      if (HAN.test(ch)) han++;
      return {ch, time};
    }),
  );

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 120,
        textAlign: 'center',
        opacity: fadeIn * fadeOut,
        transform: `translateY(${lift}px)`,
      }}
    >
      {lines.map((chars, li) => (
        <div key={li} style={{fontFamily: FONT, fontWeight: 700, fontSize: 64, lineHeight: 1.45, letterSpacing: 6}}>
          {chars.map(({ch, time}, ci) => {
            const sung = interpolate(t, [time - 0.05, time + 0.2], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <span
                key={ci}
                style={{
                  color: sung > 0.5 ? '#fff7ea' : 'rgba(255,255,255,0.55)',
                  textShadow: `0 2px 12px rgba(0,0,0,0.85), 0 0 ${22 * sung}px rgba(255,190,110,${0.9 * sung})`,
                  display: 'inline-block',
                  transform: `translateY(${-4 * sung}px)`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ---------- title & ending ----------

const TitleCard: React.FC<{song: SongConfig; t: number}> = ({song, t}) => {
  const o =
    interpolate(t, [0.2, 1.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) *
    interpolate(t, [9, 11], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: 130,
        top: 110,
        opacity: o,
        fontFamily: FONT,
        color: '#fff7ea',
        textShadow: '0 2px 18px rgba(0,0,0,0.8)',
        display: 'flex',
        gap: 26,
        alignItems: 'flex-start',
      }}
    >
      <div style={{writingMode: 'vertical-rl', fontSize: 120, fontWeight: 700, letterSpacing: 24}}>
        {song.title}
      </div>
      <div style={{writingMode: 'vertical-rl', fontSize: 40, fontWeight: 500, letterSpacing: 14, marginTop: 120, color: WARM}}>
        {song.subtitle}
      </div>
    </div>
  );
};

const EndCard: React.FC<{song: SongConfig; t: number; start: number}> = ({song, t, start}) => {
  const o = interpolate(t, [start, start + 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return (
    <AbsoluteFill
      style={{
        opacity: o,
        backgroundColor: `rgba(8,8,10,${0.55 * o})`,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: FONT,
        color: '#fff7ea',
        textShadow: '0 0 30px rgba(255,190,110,0.6)',
      }}
    >
      <div style={{fontSize: 150, fontWeight: 700, letterSpacing: 40}}>{song.title}</div>
      <div style={{fontSize: 40, marginTop: 30, color: WARM, letterSpacing: 12}}>
        {song.subtitle} · {song.artist}
      </div>
    </AbsoluteFill>
  );
};

// ---------- composition ----------

export const LyricMV: React.FC<{song: SongConfig}> = ({song}) => {
  useFonts();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const idx = song.phrases.findLastIndex((p) => t >= p.start - 0.12);
  const current = idx >= 0 ? song.phrases[idx] : null;
  const hideAt = idx + 1 < song.phrases.length ? song.phrases[idx + 1].start - 0.12 : Infinity;
  const section = [...song.phrases].reverse().find((p) => p.start <= t)?.section ?? 'Intro';
  const chorusGlow = section === 'Chorus' ? 1 : 0.45;
  const lastEnd = song.phrases[song.phrases.length - 1].end;

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <Audio src={staticFile(song.audio)} />
      <Background scenes={song.scenes} fps={fps} />
      {/* readability + mood: dark bottom, soft vignette, warm lantern tint */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(to top, rgba(6,6,10,0.88) 0%, rgba(6,6,10,0.55) 28%, rgba(6,6,10,0.05) 55%), radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)',
        }}
      />
      <AbsoluteFill style={{background: 'rgba(255,150,60,1)', mixBlendMode: 'soft-light', opacity: 0.18 + 0.17 * chorusGlow}} />
      <Embers intensity={chorusGlow} />
      <TitleCard song={song} t={t} />
      {current && t < current.end + 0.4 ? <LyricLine phrase={current} t={t} hideAt={hideAt} /> : null}
      <EndCard song={song} t={t} start={lastEnd + 0.5} />
    </AbsoluteFill>
  );
};
