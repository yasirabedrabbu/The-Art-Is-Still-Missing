import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from 'remotion';
import { FPS, W, H, LETTERBOX } from './config';

export const C = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const GRAIN_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='512' height='512'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent(GRAIN_SVG)}")`;

export const Grain: React.FC<{ opacity: number }> = ({ opacity }) => {
  const f = useCurrentFrame(), k = Math.floor(f / 4); // ~15 fps cadence: same film feel, far less bitrate
  return <AbsoluteFill style={{ backgroundImage: GRAIN, backgroundSize: '640px', backgroundPosition: `${random(`gx${k}`) * 640}px ${random(`gy${k}`) * 640}px`, mixBlendMode: 'overlay', opacity }} />;
};

// ONE adjustment layer for the whole video
export const Look: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ filter: 'contrast(1.1) saturate(.82) brightness(.96) sepia(.1)' }}>{children}</AbsoluteFill>
    <AbsoluteFill style={{ background: '#0d1f24', mixBlendMode: 'lighten', opacity: .16 }} />   {/* gray/teal shadows */}
    <AbsoluteFill style={{ background: '#ffb05a', mixBlendMode: 'soft-light', opacity: .14 }} /> {/* warm amber highlights */}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.6) 100%)' }} />
    <Grain opacity={.16} />
    {LETTERBOX && (<>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: (H - W / 2.39) / 2, background: '#000' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: (H - W / 2.39) / 2, background: '#000' }} />
    </>)}
  </AbsoluteFill>
);

export const Dust: React.FC = () => {
  const f = useCurrentFrame();
  const ps = useMemo(() => Array.from({ length: 42 }, (_, i) => ({ x: random(`dx${i}`) * 100, y: random(`dy${i}`) * 100, r: 1.5 + random(`dr${i}`) * 3.5, sp: .4 + random(`ds${i}`) * 1.2, ph: random(`dp${i}`) * 6.28, a: .3 + random(`da${i}`) * .6 })), []);
  return <AbsoluteFill style={{ opacity: .18 }}>{ps.map((p, i) => (
    <div key={i} style={{ position: 'absolute', left: `${(p.x + Math.sin(f / 90 + p.ph) * 2 + 100) % 100}%`, top: `${(((p.y - f * p.sp * .03) % 100) + 100) % 100}%`, width: p.r, height: p.r, borderRadius: '50%', background: '#ffd9a0', opacity: p.a, filter: 'blur(.8px)' }} />))}</AbsoluteFill>;
};

export const Fog: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: .12, overflow: 'hidden' }}>{[0, 1, 2].map(k => (
    <div key={k} style={{ position: 'absolute', top: `${10 + k * 25}%`, left: `${(((f * (.05 + k * .03) + k * 45) % 150) - 30)}%`, width: '90%', height: '60%', background: 'radial-gradient(closest-side, rgba(210,200,190,.6), transparent)' }} />))}</AbsoluteFill>;
};

export const Flicker: React.FC = () => {
  const f = useCurrentFrame();
  const n = (Math.sin(f * .9) + Math.sin(f * 2.3 + 1) + random(`fk${Math.floor(f / 2)}`) * 2 - 1) / 3;
  return <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 35%, rgba(255,170,70,.9), transparent 65%)', mixBlendMode: 'screen', opacity: .035 + .02 * n }} />; // 2–5%
};

export const Rain: React.FC = () => { // Part 1 only
  const f = useCurrentFrame();
  const ls = useMemo(() => Array.from({ length: 80 }, (_, i) => ({ x: random(`rx${i}`) * (W + 300), y: random(`ry${i}`) * H, l: 40 + random(`rl${i}`) * 50, v: 1400 + random(`rv${i}`) * 800 })), []);
  return <AbsoluteFill style={{ opacity: .14 }}><svg width={W} height={H}>{ls.map((l, i) => {
    const y = ((l.y + f / FPS * l.v) % (H + 200)) - 100, x = l.x - y * .21;
    return <line key={i} x1={x} y1={y} x2={x - l.l * .21} y2={y + l.l} stroke="#c9c2b8" strokeWidth={1.2} />;
  })}</svg></AbsoluteFill>;
};

export const Crt: React.FC = () => { // Part 5 monitor shots only
  const f = useCurrentFrame();
  return (<>
    <AbsoluteFill style={{ background: 'repeating-linear-gradient(to bottom, rgba(0,0,0,.4) 0 2px, transparent 2px 4px)', opacity: .2 }} />
    <AbsoluteFill style={{ overflow: 'hidden', opacity: .08 }}><div style={{ position: 'absolute', left: 0, right: 0, height: 160, top: ((f * 3) % (H + 300)) - 150, background: 'linear-gradient(transparent, rgba(255,255,255,.8), transparent)' }} /></AbsoluteFill>
    <Grain opacity={.2} />
    <AbsoluteFill style={{ background: '#fff', opacity: .02 + .02 * random(`cf${f}`) }} />
  </>);
};

export const Sweep: React.FC<{ p: number }> = ({ p }) => ( // slow amber light sweep
  <AbsoluteFill style={{ overflow: 'hidden', mixBlendMode: 'screen', opacity: .16 }}>
    <div style={{ position: 'absolute', top: '-20%', height: '140%', width: '70%', left: 0, transform: `translateX(${interpolate(p, [0, 1], [-80, 130])}%)`, background: 'linear-gradient(100deg, transparent 0%, rgba(255,175,70,.9) 50%, transparent 100%)' }} />
  </AbsoluteFill>
);
export const ease = Easing.bezier(0.45, 0, 0.55, 1);