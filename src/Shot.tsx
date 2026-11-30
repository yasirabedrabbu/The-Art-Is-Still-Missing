import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { CLIP_RATE, DISS, FPS, Shot, isClip } from './config';
import { C, Crt, Dust, Flicker, Fog, Rain, Sweep, ease } from './fx';

export type R = Shot & { len: number; dis: boolean };
const MASK = 'radial-gradient(ellipse 60% 60% at 50% 55%, transparent 40%, #000 85%)'; // edges move faster = foreground parallax

export const ShotView: React.FC<{ s: R }> = ({ s }) => {
  const f = useCurrentFrame(), clip = isClip(s.src);
  const p = ease(Math.min(1, f / Math.max(1, s.len - 1)));
  const L = (a: number, b: number) => a + (b - a) * p;
  let z = 1, tx = 0, ty = 0;
  switch (s.move) {                                              // every move is eased, slow
    case 'push': z = L(1, 1.12); break;
    case 'pull': z = L(1.12, 1); break;
    case 'slideL': z = 1.08; tx = L(-2.6, 2.6); ty = Math.sin(f / FPS * .5) * .25; break;
    case 'slideR': z = 1.08; tx = L(2.6, -2.6); ty = Math.sin(f / FPS * .5) * .25; break;
    case 'panL': z = 1.1; tx = L(-3.6, 3.6); ty = L(-.5, .5) + Math.sin(f / FPS * .7) * .3; break;
    case 'panR': z = 1.1; tx = L(3.6, -3.6); ty = L(.5, -.5) + Math.sin(f / FPS * .7) * .3; break;
    case 'macro': z = L(1, 1.08); break;
  }
  const base = { wide: 1, mid: 1.35, macro: 1.9 }[s.c ?? 'wide'];
  const gate = s.sh ? Math.pow(Math.max(0, Math.sin(f / FPS / 1.7)), 2) : 0; // intermittent, never constant
  const nx = (Math.sin(f * .37) + Math.sin(f * .91 + 2) * .5) * 2.4 * gate;
  const ny = (Math.sin(f * .43 + 1) + Math.sin(f * 1.07) * .5) * 2.4 * gate;
  const rot = Math.sin(f * .29) * .09 * gate;
  const zz = s.sh ? z * 1.025 : z;
  const o = s.o ?? [50, 50];
  const bIn = s.f === 'in' ? 14 * (1 - ease(Math.min(1, f / (3 * FPS)))) : 0;                      // soft -> sharp (3 s)
  const bOut = s.f === 'out' ? 14 * ease(Math.max(0, Math.min(1, (f - (s.len - 3 * FPS)) / (3 * FPS)))) : 0; // sharp -> soft
  const blur = bIn + bOut;
  const T = (sc: number) => `translate(${tx}%, ${ty}%) translate(${nx}px, ${ny}px) rotate(${rot}deg) scale(${sc})`;

  const layer = (sc: number, extra: React.CSSProperties = {}) => {
    const st: React.CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transformOrigin: `${o[0]}% ${o[1]}%`, transform: T(sc), filter: `blur(${blur}px) brightness(.93) saturate(.85)`, ...extra };
    return clip
      ? <OffthreadVideo src={staticFile(`clip/${s.src.slice(2)}.mp4`)} muted playbackRate={s.rate ?? CLIP_RATE[s.src] ?? 1} style={st} />
      : <Img src={staticFile(`img/${s.src}.jpg`)} style={st} />;
  };
  const fx = (s.fx ?? '').split(',');
  const op = s.dis ? interpolate(f, [0, DISS], [0, 1], C) : 1;
  return (
    <AbsoluteFill style={{ opacity: op, overflow: 'hidden' }}>
      {layer(base * zz)}
      {s.px && !clip && layer(base * (1 + (zz - 1) * 1.9), { WebkitMaskImage: MASK, maskImage: MASK })}
      {fx.includes('fog') && <Fog />}
      {fx.includes('dust') && <Dust />}
      {fx.includes('flicker') && <Flicker />}
      {fx.includes('rain') && <Rain />}
      {fx.includes('crt') && <Crt />}
      {fx.includes('sweep') && <Sweep p={p} />}
    </AbsoluteFill>
  );
};