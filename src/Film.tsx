import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, Easing, Sequence, cancelRender, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { BEDS, DISS, FPS, JOLTS, LEAD, MIX, Move, PARTS, SFX, SHOW_CAPTIONS, TEXTS, THEME, TOTAL, Txt, isClip, partFrames, partStart } from './config';
import { C, Look } from './fx';
import { R, ShotView } from './Shot';

const { fontFamily } = loadFont('normal', { weights: ['300', '500'] });

// ---------- SRT ----------
type Cue = { s: number; e: number; text: string };
const parseSrt = (raw: string): Cue[] => raw.replace(/^\uFEFF/, '').trim().split(/\r?\n\r?\n/).map(b => {
  const l = b.split(/\r?\n/); const m = l[1]?.match(/(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)/);
  if (!m) return null;
  return { s: +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000, e: +m[5] * 3600 + +m[6] * 60 + +m[7] + +m[8] / 1000, text: l.slice(2).join(' ') };
}).filter(Boolean) as Cue[];
const useCues = () => {
  const [cues, set] = useState<Cue[][] | null>(null);
  const [h] = useState(() => delayRender('srt'));
  useEffect(() => {
    Promise.all([1, 2, 3, 4, 5, 6, 7].map(n => fetch(staticFile(`srt/p${n}.srt`)).then(r => r.text()).then(parseSrt)))
      .then(r => { set(r); continueRender(h); }).catch(cancelRender);
  }, [h]);
  return cues;
};
const snap = (cues: Cue[], t: number, tol = .25) => { let b = t, d = tol; for (const c of cues) { const x = Math.abs(c.s - t); if (x < d) { d = x; b = c.s; } } return b; };

// ---------- layout: cuts land on SRT cues, dissolves overlap, no repeated move twice in a row ----------
const FLIP: Record<Move, Move> = { panL: 'panR', panR: 'panL', slideL: 'slideR', slideR: 'slideL', push: 'pull', pull: 'push', macro: 'macro' };
const layout = (pi: number, cues: Cue[][]): R[] => {
  const sh = PARTS[pi], end = partFrames[pi];
  const st = sh.map((s, i) => (i ? Math.round(snap(cues[pi], s.t) * FPS) : 0));
  const dis = sh.map((s, i) => i > 0 && !s.h && !s.m && (isClip(s.src) || isClip(sh[i - 1].src)));
  const out: R[] = [];
  sh.forEach((s0, i) => {
    const s = { ...s0 };
    if (s.m) { s.c = 'wide'; s.o = [50, 46]; s.px = false; }
    const prev = out[i - 1];
    if (prev && !s.m && prev.move === s.move && prev.c === s.c) { s.move = FLIP[s.move]; if (s.move === 'macro') s.f = prev.f === 'in' ? 'out' : 'in'; }
    out.push({ ...s, t: st[i], len: (st[i + 1] ?? end) - st[i] + (dis[i + 1] ? DISS : 0), dis: dis[i] });
  });
  return out;
};

const PartView: React.FC<{ pi: number; cues: Cue[][] }> = ({ pi, cues }) => {
  const f = useCurrentFrame(), end = partFrames[pi], fo = pi === 6 ? 90 : 12; // dip to black between parts
  const op = Math.min(interpolate(f, [0, 12], [pi ? 0 : 1, 1], C), interpolate(f, [end - fo, end], [1, 0], C));
  return (
    <AbsoluteFill style={{ opacity: op, background: '#000' }}>
      {layout(pi, cues).map((s, i) => (
        <Sequence key={i} from={s.t} durationInFrames={s.len}><ShotView s={s} /></Sequence>))}
    </AbsoluteFill>
  );
};

// ---------- text ----------
const Label: React.FC<{ t: Txt }> = ({ t }) => {
  const f = useCurrentFrame(), dur = (t.dur ?? 2) * FPS;
  const a = Math.min(interpolate(f, [0, 15], [0, 1], C), interpolate(f, [dur - 20, dur], [1, 0], C));
  const n = t.kind === 'type' ? Math.floor(interpolate(f, [0, .7 * FPS], [0, t.text.length], C)) : t.text.length;
  const rise = interpolate(f, [0, 20], [10, 0], { ...C, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: t.tiny ? 'flex-end' : 'center', padding: t.tiny ? '0 90px 70px' : '0 0 150px' }}>
      <div style={{ fontFamily, fontWeight: 300, letterSpacing: t.tiny ? '.12em' : '.3em', fontSize: t.tiny ? 26 : 58, color: t.color === 'amber' ? THEME.amber : THEME.white, opacity: a * (t.tiny ? .8 : 1), transform: `translateY(${rise}px)`, textShadow: '0 2px 22px rgba(0,0,0,.85)' }}>
        <span>{t.text.slice(0, n)}</span><span style={{ opacity: 0 }}>{t.text.slice(n)}</span>
      </div>
    </AbsoluteFill>
  );
};
const Captions: React.FC<{ cues: Cue[][] }> = ({ cues }) => {
  const f = useCurrentFrame();
  const pi = partStart.reduce((a, s, i) => (f >= s ? i : a), 0), t = (f - partStart[pi]) / FPS;
  const c = cues[pi].find(x => t >= x.s && t <= x.e);
  return c ? <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 60 }}><div style={{ fontFamily, fontSize: 40, color: THEME.white, textShadow: '0 2px 12px #000' }}>{c.text}</div></AbsoluteFill> : null;
};

// ---------- jolt: quick dip to black ----------
const Dip: React.FC<{ cuts: number[] }> = ({ cuts }) => {
  const f = useCurrentFrame();
  const o = cuts.reduce((m, c) => Math.max(m, interpolate(f, [c - 24, c - 12, c - 1, c + 12], [0, 1, 1, 0], C)), 0);
  return <AbsoluteFill style={{ background: '#000', opacity: o }} />;
};

// ---------- audio ----------
const Bed: React.FC<{ file: string; from: number; len: number; vol: (f: number) => number }> = ({ file, from, len, vol }) => (
  <Sequence from={from} durationInFrames={len}>
    <Audio src={staticFile(`sfx/${file}.wav`)} loop loopVolumeCurveBehavior="extend" volume={f => vol(f) * Math.min(1, f / 60, (len - f) / 60)} />
  </Sequence>
);
const Soundtrack: React.FC<{ jolts: number[]; G: (p: number, t: number) => number }> = ({ jolts, G }) => {
  const ps7 = partStart[6], finalLine = G(7, 121.0);
  const duck = (f: number) => jolts.reduce((m, c) => Math.min(m, 1 - .97 * interpolate(f, [c - 48, c - 36, c + 30, c + 42], [0, 1, 1, 0], C)), 1); // ~1 s near silence
  const noMusicOnFinalLine = (f: number) => interpolate(f, [finalLine - 130, finalLine - 15], [1, 0], C);
  return (<>
    <Bed file="room" from={0} len={TOTAL} vol={() => MIX.room} />
    <Sequence from={0}>
      <Audio src={staticFile('sfx/droneA.wav')} loop loopVolumeCurveBehavior="extend"
        volume={f => MIX.music * Math.min(1, f / 180) * duck(f) * interpolate(f, [ps7, ps7 + 150], [1, 0], C)} />
    </Sequence>
    <Sequence from={ps7 - 90}>
      <Audio src={staticFile('sfx/droneB.wav')} loop loopVolumeCurveBehavior="extend"
        volume={f => { const a = f + ps7 - 90; return MIX.music * 1.1 * interpolate(f, [0, 240], [0, 1], C) * duck(a) * noMusicOnFinalLine(a); }} />
    </Sequence>
    {PARTS.map((_, i) => <Sequence key={i} from={partStart[i]}><Audio src={staticFile(`voice/p${i + 1}.mp3`)} /></Sequence>)}
    {SFX.map(([p, t, file, gain], i) => <Sequence key={i} from={Math.max(0, G(p, t) - LEAD)}><Audio src={staticFile(`sfx/${file}.wav`)} volume={gain} /></Sequence>)}
    {BEDS.map((b, i) => { const from = G(b.p, b.t0), len = G(b.p, b.t1) - from;
      return <Bed key={i} file={b.file} from={from} len={len} vol={f => b.g0 + (b.g1 - b.g0) * (f / len)} />; })}
    {[0, 1, 2, 3, 4, 5].map(i => <Sequence key={`t${i}`} from={partStart[i] + partFrames[i] - 6}><Audio src={staticFile('sfx/lowtone.wav')} volume={.22} /></Sequence>)}
  </>);
};

// ---------- the film ----------
export const Film: React.FC = () => {
  const cues = useCues();
  if (!cues) return null;
  const G = (p: number, t: number) => partStart[p - 1] + Math.round(snap(cues[p - 1], t) * FPS);
  const jolts = JOLTS.map(([p, t]) => G(p, t));
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Look>
        {PARTS.map((_, i) => <Sequence key={i} from={partStart[i]} durationInFrames={partFrames[i]}><PartView pi={i} cues={cues} /></Sequence>)}
        {TEXTS.map((t, i) => <Sequence key={i} from={G(t.p, t.t)} durationInFrames={(t.dur ?? 2) * FPS}><Label t={t} /></Sequence>)}
        {SHOW_CAPTIONS && <Captions cues={cues} />}
        <Dip cuts={jolts} />
      </Look>
      <Soundtrack jolts={jolts} G={G} />
    </AbsoluteFill>
  );
};