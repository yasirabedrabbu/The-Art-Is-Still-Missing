import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, Easing, Img, Sequence, cancelRender, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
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
  return {
    s: +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000,
    e: +m[5] * 3600 + +m[6] * 60 + +m[7] + +m[8] / 1000,
    text: l.slice(2).join('\n').replace(/<[^>]+>/g, '').trim(),
  };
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
type StickerTrigger = { word: string; image: string; side: 'left' | 'right'; priority: number };
const STICKER_TRIGGERS: StickerTrigger[] = [
  { word: 'reward', image: 'cork', side: 'right', priority: 1 },
  { word: 'empty frame', image: 'frame', side: 'left', priority: 2 },
  { word: '81 minutes', image: 'court', side: 'right', priority: 3 },
  { word: 'dutch room', image: 'court', side: 'left', priority: 4 },
  { word: 'security', image: 'crt', side: 'left', priority: 5 },
  { word: 'footage', image: 'crt', side: 'right', priority: 6 },
  { word: 'cctv', image: 'crt', side: 'right', priority: 7 },
  { word: 'video', image: 'crt', side: 'right', priority: 8 },
  { word: 'door', image: 'doorway', side: 'right', priority: 9 },
  { word: 'handcuffs', image: 'handcuffs', side: 'left', priority: 10 },
  { word: 'craigslist', image: 'laptop', side: 'right', priority: 11 },
  { word: 'yacht', image: 'yacht', side: 'right', priority: 12 },
  { word: 'book', image: 'book', side: 'left', priority: 13 },
  { word: 'missing', image: 'dust', side: 'left', priority: 14 },
  { word: 'inside job', image: 'desk', side: 'right', priority: 15 },
];

// Max two stickers per part, one per image, strongest cues first.
const stickerPlan = (part: Cue[]): Set<number> => {
  const best = new Map<string, { idx: number; priority: number }>();
  part.forEach((cue, idx) => {
    const text = cue.text.toLowerCase();
    const trig = STICKER_TRIGGERS.find(t => text.includes(t.word));
    if (!trig) return;
    const prev = best.get(trig.image);
    if (!prev || trig.priority < prev.priority) best.set(trig.image, { idx, priority: trig.priority });
  });
  return new Set([...best.values()].sort((a, b) => a.priority - b.priority).slice(0, 2).map(x => x.idx));
};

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
  const { fps } = useVideoConfig();
  const pi = partStart.reduce((a, s, i) => (f >= s ? i : a), 0), t = (f - partStart[pi]) / FPS;
  const c = cues[pi].find(x => t >= x.s && t <= x.e);
  if (!c) return null;
  const words = c.text.split(/\s+/).filter(Boolean);
  const total = words.reduce((n, w) => n + w.length + 2, 0);
  let acc = 0;
  const bounds = words.map(w => {
    const start = acc / total;
    acc += w.length + 2;
    return [start, acc / total] as const;
  });
  const progress = interpolate(t, [c.s, c.e], [0, 1], C);
  const local = f - Math.floor((partStart[pi] + c.s * FPS - 5));
  const alpha = interpolate(t, [c.e, c.e + .2], [1, 0], C);
  const partCues = cues[pi];
  const cueIndex = partCues.indexOf(c);
  const stickerIdx = stickerPlan(partCues);
  const sticker = stickerIdx.has(cueIndex) ? STICKER_TRIGGERS.find(x => c.text.toLowerCase().includes(x.word)) : undefined;
  const cueStart = partStart[pi] + c.s * FPS;
  return (
    <>
      <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', padding: '0 110px 84px', pointerEvents: 'none', opacity: alpha }}>
        <div style={{ maxWidth: 1560, textAlign: 'center', fontFamily, fontWeight: 500, fontSize: 48, lineHeight: '1.35', letterSpacing: '.02em' }}>
          {words.map((w, i) => {
          const a = spring({ frame: local - i * 2, fps, config: { damping: 16, stiffness: 170, mass: .7 } });
          const active = progress >= bounds[i][0] && progress < bounds[i][1];
          const past = progress >= bounds[i][1];
          return <span key={`${w}-${i}`} style={{
            display: 'inline-block', marginRight: 14,
            opacity: a * (active || past ? 1 : .45),
            color: active ? THEME.amber : THEME.white,
            transform: `translateY(${(1 - a) * 18}px) scale(${active ? 1.07 : 1})`,
            textShadow: '0 2px 14px rgba(0,0,0,.95), 0 0 2px rgba(0,0,0,.9)',
          }}>{w}</span>;
          })}
        </div>
      </AbsoluteFill>
      {sticker && <CaseSticker image={sticker.image} side={sticker.side} local={f - cueStart} dur={(c.e - c.s) * FPS} />}
    </>
  );
};

// ---------- jolt: quick dip to black ----------
const Dip: React.FC<{ cuts: number[] }> = ({ cuts }) => {
  const f = useCurrentFrame();
  const o = cuts.reduce((m, c) => Math.max(m, interpolate(f, [c - 24, c - 12, c - 1, c + 12], [0, 1, 1, 0], C)), 0);
  return <AbsoluteFill style={{ background: '#000', opacity: o }} />;
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame: f - Math.round(1.1 * fps), fps, config: { damping: 18, stiffness: 120 } });
  const mark = spring({ frame: f - Math.round(.45 * fps), fps, config: { damping: 16, stiffness: 170 } });
  const out = interpolate(f, [Math.round(3.35 * fps), Math.round(4 * fps)], [1, 0], C);
  return (
    <AbsoluteFill style={{ opacity: out, background: '#07090a', overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 42%, #243238 0%, #0b1113 42%, #030506 100%)' }} />
      <AbsoluteFill style={{ background: 'repeating-linear-gradient(0deg, rgba(227,162,79,.025) 0 1px, transparent 1px 7px), linear-gradient(120deg, rgba(4,8,10,.88), rgba(4,8,10,.35), rgba(4,8,10,.92))' }} />
      <div style={{ position: 'absolute', left: 86, top: 62, fontFamily, fontSize: 18, letterSpacing: 5, color: THEME.amber, opacity: mark }}>
        UNSEALED ARCHIVE / CASE FILE
      </div>
      <div style={{ position: 'absolute', right: 86, top: 62, fontFamily, fontSize: 16, letterSpacing: 3, color: THEME.white, opacity: mark * .65 }}>FILE 001 · 07 PARTS</div>
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ opacity: title, transform: `translateY(${(1 - title) * 30}px)` }}>
          <ArchiveMark progress={mark} />
          <div style={{ fontFamily, fontSize: 22, letterSpacing: 10, color: THEME.amber, marginBottom: 26 }}>THE UNSOLVED FILE</div>
          <div style={{ fontFamily, fontWeight: 500, fontSize: 92, lineHeight: 1.05, letterSpacing: 7, color: THEME.white, textShadow: '0 5px 30px #000' }}>
            THE ART IS<br />STILL MISSING
          </div>
          <div style={{ width: 180, height: 2, background: THEME.amber, margin: '34px auto 24px', transform: `scaleX(${title})` }} />
          <div style={{ fontFamily, fontSize: 20, letterSpacing: 5, color: THEME.white, opacity: .72 }}>A CASE FILE IN SEVEN PARTS</div>
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 86, bottom: 72, fontFamily, fontSize: 16, letterSpacing: 3, color: THEME.white, opacity: mark * .7 }}>SEARCH · CAUTION · EXPLAIN</div>
      <div style={{ position: 'absolute', right: 86, bottom: 72, fontFamily, fontSize: 16, letterSpacing: 3, color: THEME.amber, opacity: mark * .7 }}>{`01 / ${String(PARTS.length).padStart(2, '0')}`}</div>
      <div style={{ position: 'absolute', bottom: 34, width: '100%', textAlign: 'center', fontFamily, fontSize: 15, letterSpacing: 3, color: THEME.white, opacity: .5 }}>
        EVIDENCE FIRST · RUMORS LAST
      </div>
    </AbsoluteFill>
  );
};

const ArchiveMark: React.FC<{ progress: number }> = ({ progress }) => (
  <div style={{ width: 150, height: 118, margin: '0 auto 28px', opacity: progress, transform: `translateY(${(1 - progress) * 18}px) scale(${.7 + progress * .3})`, filter: 'drop-shadow(0 8px 18px rgba(0,0,0,.55))' }}>
    <Img src={staticFile('logo.svg')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
  </div>
);

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const inA = interpolate(f, [0, 24], [0, 1], C);
  const outA = interpolate(f, [durationInFrames - 30, durationInFrames], [1, 0], C);
  const a = inA * outA;
  return (
    <AbsoluteFill style={{ opacity: a, background: '#050708', justifyContent: 'center', alignItems: 'center', textAlign: 'center', overflow: 'hidden' }}>
      <Img src={staticFile('img/frame.jpg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(.12) blur(2px)' }} />
      <div style={{ position: 'absolute', width: 760, height: 760, border: `1px solid rgba(227,162,79,.3)`, borderRadius: '50%', transform: `rotate(${f * 1.4}deg) scale(${.9 + inA * .1})`, opacity: inA }}>
        <div style={{ position: 'absolute', top: -7, left: '50%', width: 14, height: 14, borderRadius: '50%', background: THEME.amber, boxShadow: '0 0 28px 8px rgba(227,162,79,.35)' }} />
      </div>
      <div style={{ position: 'relative', width: 1180, padding: '58px 80px', background: 'rgba(7,9,10,.9)', border: `1px solid rgba(227,162,79,.5)`, boxShadow: '0 25px 100px #000', transform: `translateY(${(1 - inA) * 28}px)` }}>
        <ArchiveMark progress={inA} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily, fontSize: 16, letterSpacing: 5, color: THEME.amber }}>
          <span>END OF FILE</span><span>ARCHIVE 001 · 07 PARTS</span>
        </div>
        <div style={{ marginTop: 25, fontFamily, fontSize: 22, letterSpacing: 6, color: THEME.white, opacity: .7 }}>THE ART IS STILL MISSING</div>
        <div style={{ marginTop: 12, fontFamily, fontSize: 76, letterSpacing: 5, lineHeight: 1, color: THEME.white }}>CASE<br />UNRESOLVED.</div>
        <div style={{ marginTop: 26, fontFamily, fontSize: 22, letterSpacing: 2, color: THEME.white, opacity: .72 }}>Some questions survive the evidence.</div>
        <div style={{ height: 3, marginTop: 32, background: 'rgba(242,238,230,.18)' }}><div style={{ height: '100%', width: `${Math.min(100, f * 3.4)}%`, background: THEME.amber, boxShadow: '0 0 14px rgba(227,162,79,.7)' }} /></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 25, fontFamily, fontSize: 17, letterSpacing: 4, color: THEME.amber }}>
          <span>FOLLOW THE EVIDENCE</span><span>SUBSCRIBE · STAY CURIOUS</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CaseSticker: React.FC<{ image: string; side?: 'left' | 'right'; local: number; dur: number }> = ({ image, side = 'right', local, dur }) => {
  const { fps } = useVideoConfig();
  const a = spring({ frame: local - 4, fps, config: { damping: 15, stiffness: 150 } });
  const out = interpolate(local, [dur - 8, dur], [1, 0], C);
  const x = side === 'right' ? 80 : -80;
  return (
    <div style={{
      position: 'absolute', top: '16%', [side]: 64, width: 380, padding: 13,
      background: 'rgba(239, 228, 198, .96)', color: '#171512',
      border: '2px solid #171512', boxShadow: '11px 13px 0 rgba(0,0,0,.3)',
      clipPath: 'polygon(2% 1%, 98% 0, 100% 96%, 94% 100%, 72% 98%, 48% 100%, 25% 98%, 1% 100%, 0 5%)',
      opacity: a * out, transform: `translateX(${(1 - a) * x}px) rotate(${side === 'right' ? 3 : -3}deg)`,
    }}>
      <div style={{ position: 'absolute', top: 8, left: '50%', width: 22, height: 22, borderRadius: '50%', background: '#9b252b', border: '3px solid #57151a', boxShadow: '0 2px 4px rgba(0,0,0,.5)', zIndex: 2 }} />
      <div style={{ height: 215, overflow: 'hidden', clipPath: 'polygon(2% 3%, 96% 0, 100% 94%, 94% 100%, 5% 97%, 0 6%)' }}>
        <Img src={staticFile(`img/${image}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(.35) contrast(1.12)' }} />
      </div>
    </div>
  );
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
    {/* Dedicated transitions: the added intro/outro have their own audible punctuation. */}
    <Sequence from={Math.round(.35 * FPS)}><Audio src={staticFile('sfx/boom.wav')} volume={.28} /></Sequence>
    <Sequence from={Math.round(2.35 * FPS)}><Audio src={staticFile('sfx/lowtone.wav')} volume={.2} /></Sequence>
    <Sequence from={TOTAL - Math.round(2.6 * FPS)}><Audio src={staticFile('sfx/lownote.wav')} volume={.3} /></Sequence>
    {PARTS.map((_, i) => <Sequence key={i} from={partStart[i]}><Audio src={staticFile(`voice-clean/p${i + 1}.mp3`)} /></Sequence>)}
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
        <Sequence from={0} durationInFrames={Math.round(4 * FPS)}><Intro /></Sequence>
        <Sequence from={TOTAL - Math.round(3 * FPS)} durationInFrames={Math.round(3 * FPS)}><Outro /></Sequence>
      </Look>
      <Soundtrack jolts={jolts} G={G} />
    </AbsoluteFill>
  );
};
