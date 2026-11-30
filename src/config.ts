export const FPS = 60, W = 1920, H = 1080;
export const INTRO_SEC = 4, OUTRO_SEC = 3;
export const INTRO_FRAMES = INTRO_SEC * FPS, OUTRO_FRAMES = OUTRO_SEC * FPS;
export const GAP = 30;        // 0.5 s dip to black between parts
export const DISS = 30;       // 0.5 s cross dissolve
export const LEAD = 6;        // sound first, picture second (frames)
export const SHOW_CAPTIONS = true; // render the supplied SRT captions
export const LETTERBOX = false;     // true = consistent 2.39:1 bars on the whole video

export const THEME = { amber: '#E3A24F', white: '#F2EEE6' };
export const MIX = { music: 0.045, room: 0.03 }; // music ~ -27 dB under voice, room tone 3%

export const PART_SEC = [91.402, 70.844, 77.871, 79.647, 71.393, 63.869, 125.649]; // from ffprobe
export const TAIL_SEC = 8; // final silence + one soft low note
export const partFrames = PART_SEC.map((s, i) => Math.ceil(s * FPS) + (i === 6 ? TAIL_SEC * FPS : 0));
export const partStart = partFrames.map((_, i) => INTRO_FRAMES + partFrames.slice(0, i).reduce((a, b) => a + b + GAP, 0));
export const TOTAL = INTRO_FRAMES + partFrames.reduce((a, b) => a + b, 0) + GAP * 6 + OUTRO_FRAMES;

export type Move = 'push' | 'pull' | 'slideL' | 'slideR' | 'panL' | 'panR' | 'macro';
export interface Shot {
  t: number; src: string; move: Move;
  c?: 'wide' | 'mid' | 'macro';      // crop: wide / medium / macro corner
  o?: [number, number];              // crop origin (%)
  f?: 'in' | 'out';                  // focus pull over 3 s
  fx?: string;                       // dust,fog,flicker,rain,crt,sweep
  px?: boolean | number;             // foreground/background parallax
  sh?: boolean | number;             // tiny intermittent handheld shake
  m?: boolean | number;              // match cut (same framing as previous empty frame)
  h?: boolean | number;              // hard cut (no dissolve)
  rate?: number;
}
const s = (t: number, src: string, move: Move, o: Partial<Shot> = {}): Shot => ({ t, src, move, ...o });
export const isClip = (k: string) => k.startsWith('c_');
export const CLIP_RATE: Record<string, number> = { c_foggy: .9, c_door: .85, c_eagle: .7, c_tail: .78, c_crt: .78, c_yacht: .78, c_past: .55, c_back: .7 };

const P1: Shot[] = [
  s(0, 'c_foggy', 'push', { fx: 'rain,fog' }),
  s(3.4, 'side', 'push', { px: 1, fx: 'rain,flicker' }),
  s(7.6, 'court', 'panL', { fx: 'fog,rain' }),
  s(10.7, 'spot', 'slideR', { fx: 'dust' }),
  s(15.4, 'dust', 'macro', { c: 'mid', o: [30, 35], f: 'in', fx: 'dust' }),
  s(20, 'frame', 'pull', { fx: 'dust' }),
  s(22.6, 'cork', 'push'),
  s(25.7, 'manA', 'pull', { fx: 'fog' }),
  s(29.9, 'motion', 'push', { fx: 'flicker' }),
  s(34.8, 'court', 'push', { c: 'mid', o: [50, 60], px: 1, fx: 'fog' }),
  s(43.3, 'frame', 'slideL', { c: 'mid', fx: 'dust' }),
  s(56.5, 'book', 'macro', { c: 'mid', o: [70, 60], f: 'in' }),
  s(64.8, 'rainy', 'panR', { fx: 'rain,fog' }),
  s(77.2, 'corridor', 'push', { px: 1, fx: 'flicker' }),
  s(87.8, 'bell', 'macro', { c: 'macro', o: [50, 45], f: 'in', fx: 'flicker' }),
];
const P2: Shot[] = [
  s(0, 'stone', 'push', { px: 1, sh: 1 }),
  s(11.5, 'bell', 'macro', { c: 'macro', o: [30, 55], f: 'out', fx: 'flicker', sh: 1 }),
  s(14.6, 'c_door', 'push', { sh: 1, h: 1 }),                     // buzzer close-up -> door opening
  s(17.0, 'side', 'slideL', { c: 'mid', sh: 1, h: 1 }),           // JOLT 1
  s(25.3, 'desk', 'push', { px: 1, sh: 1 }),
  s(34.6, 'handcuffs', 'macro', { c: 'mid', o: [50, 60], f: 'in', sh: 1 }),
  s(43.4, 'workbench', 'push'),
  s(52.0, 'handcuffs', 'macro', { c: 'macro', o: [15, 80], f: 'out' }),
  s(60.6, 'clock', 'push', { c: 'mid', o: [50, 50], fx: 'flicker' }),
  s(67.6, 'frame', 'pull', { fx: 'dust' }),
];
const P3: Shot[] = [
  s(0, 'corridor', 'push', { px: 1, sh: 1, fx: 'flicker' }),
  s(8.2, 'canvas', 'macro', { c: 'mid', o: [55, 40], f: 'in', sh: 1 }),
  s(20.9, 'spot', 'slideL', { fx: 'dust,sweep', sh: 1 }),
  s(29.6, 'frame', 'pull', { m: 1, fx: 'dust,sweep' }),           // empty frame -> empty frame match cut
  s(38.0, 'dust', 'pull', { m: 1, fx: 'dust,sweep' }),
  s(46.8, 'eagle', 'macro', { c: 'macro', o: [50, 55], f: 'in' }),
  s(49.5, 'c_eagle', 'push', { h: 1 }),                           // JOLT 2 + metal ting
  s(56.2, 'lamp', 'slideR', { fx: 'flicker,dust,sweep' }),
  s(60.2, 'vhs', 'macro', { c: 'mid', o: [50, 50], f: 'in' }),
  s(69.1, 'manB', 'pull', { fx: 'fog,dust' }),
];
const P4: Shot[] = [
  s(0, 'carry', 'push', { px: 1, fx: 'fog' }),
  s(6.9, 'c_tail', 'push', { fx: 'fog' }),
  s(12.8, 'workbench', 'macro', { c: 'macro', o: [85, 70], f: 'out' }),
  s(16.8, 'police', 'panL', { fx: 'fog,flicker' }),
  s(24.5, 'court', 'pull', { c: 'mid', fx: 'fog' }),
  s(35, 'clock', 'macro', { c: 'mid', o: [50, 50], f: 'in' }),
  s(42.1, 'frame', 'slideL', { c: 'mid', fx: 'dust' }),
  s(52.6, 'desk', 'macro', { c: 'mid', o: [25, 60], f: 'in' }),
  s(62, 'cork', 'push', { c: 'mid', o: [40, 50] }),
  s(72.2, 'manA', 'pull', { fx: 'fog' }),
];
const P5: Shot[] = [
  s(0, 'crt', 'push', { fx: 'crt' }),
  s(8.2, 'c_crt', 'push', { fx: 'crt' }),
  s(14.1, 'sedan', 'push', { px: 1, fx: 'fog' }),
  s(23.9, 'doorway', 'macro', { c: 'mid', o: [50, 40], f: 'out' }),
  s(34.3, 'cork', 'push', { c: 'mid', o: [45, 50] }),
  s(43.9, 'stone', 'pull', { fx: 'fog' }),
  s(47.5, 'desk', 'push', { px: 1, h: 1 }),                       // JOLT 3
  s(56.2, 'frame', 'slideR', { c: 'mid', fx: 'dust' }),
  s(64.7, 'cork', 'macro', { c: 'macro', o: [85, 20], f: 'in' }),
];
const P6: Shot[] = [
  s(0, 'rainy', 'panL', { fx: 'fog' }),
  s(7, 'laptop', 'macro', { c: 'mid', o: [50, 50], f: 'in' }),
  s(20.7, 'binoc', 'push', { px: 1, h: 1 }),                      // JOLT 4
  s(27.7, 'c_yacht', 'push'),
  s(33.6, 'yacht', 'panR', { fx: 'fog' }),
  s(39.2, 'bundle', 'push', { c: 'mid', o: [40, 55], fx: 'dust' }),
  s(51.5, 'side', 'slideR', { fx: 'flicker' }),
  s(60.7, 'clock', 'macro', { c: 'macro', o: [70, 35], f: 'out' }),
];
const P7: Shot[] = [
  s(0, 'cork', 'push', { c: 'mid', o: [55, 50], fx: 'fog' }),
  s(12.2, 'stone', 'push', { px: 1, fx: 'fog' }),
  s(23, 'book', 'macro', { c: 'mid', o: [60, 55], f: 'in' }),
  s(35.5, 'cork', 'macro', { c: 'macro', o: [20, 30], f: 'out' }),
  s(48.7, 'clock', 'push', { c: 'mid', o: [50, 50], fx: 'flicker' }),
  s(59.4, 'c_past', 'macro', { h: 1, fx: 'dust' }),               // JOLT 5 - the twist gallery, slowest move
  s(67.8, 'dust', 'macro', { c: 'mid', o: [40, 45], f: 'in', fx: 'dust,sweep' }),
  s(77.5, 'manB', 'pull', { fx: 'fog' }),
  s(84.4, 'court', 'push', { c: 'mid', o: [50, 60], px: 1, fx: 'fog,flicker' }),
  s(91.8, 'c_back', 'pull'),
  s(98.5, 'spot', 'slideL', { fx: 'dust,sweep' }),
  s(108.9, 'lamp', 'pull', { fx: 'flicker,dust,sweep' }),         // calm end-screen zone
  s(118.7, 'frame', 'pull', { m: 1, fx: 'dust,sweep' }),          // last empty frame
];
export const PARTS: Shot[][] = [P1, P2, P3, P4, P5, P6, P7];

// [part, cutTimeSec] - music to near silence, quick dip to black, then hit + new image
export const JOLTS: [number, number][] = [[2, 17.0], [3, 49.5], [5, 47.5], [6, 20.7], [7, 59.4]];

export interface Txt { p: number; t: number; text: string; kind: 'type' | 'fade'; color?: 'amber' | 'white'; dur?: number; tiny?: boolean }
export const TEXTS: Txt[] = [
  { p: 1, t: 87.8, text: '1:24 AM', kind: 'type', color: 'amber' },
  { p: 3, t: 69.1, text: '81 MINUTES', kind: 'fade', color: 'white' },
  { p: 4, t: 0.3, text: '2:45 AM', kind: 'type', color: 'amber' },
  { p: 4, t: 16.8, text: '8:15 AM', kind: 'type', color: 'amber' },
  { p: 4, t: 72.2, text: '$10,000,000 REWARD', kind: 'fade', color: 'amber' },
  { p: 6, t: 23.0, text: 'If this story pulled you in, subscribe.', kind: 'fade', color: 'white', dur: 3, tiny: true },
  { p: 7, t: 104.1, text: '$10,000,000 REWARD', kind: 'fade', color: 'amber' },
];

// [part, time, file, gain] - each starts LEAD frames early (sound first)
export const SFX: [number, number, string, number][] = [
  [1, 2.4, 'siren', .05], [1, 4.0, 'foot', .10], [1, 7.6, 'boom', .30], [1, 12.4, 'echo', .10], [1, 16.9, 'creak', .08],
  [1, 21.0, 'thud', .10], [1, 25.7, 'heart', .28], [1, 30.2, 'echo', .08], [1, 41, 'foot', .08], [1, 56.6, 'creak', .07],
  [1, 66, 'siren', .05], [1, 79.5, 'foot', .08], [1, 87.8, 'buzzer', .20],
  [2, 0.4, 'foot', .09], [2, 11.5, 'buzzer', .18], [2, 14.6, 'creak', .18], [2, 17.0, 'boom', .28], [2, 26, 'foot', .08],
  [2, 34.6, 'cuff', .10], [2, 46.3, 'tape', .14], [2, 52, 'cuff', .08], [2, 60.6, 'echo', .10],
  [3, 0.3, 'foot', .09], [3, 8.4, 'fabric', .08], [3, 14.1, 'fabric', .08], [3, 29.8, 'creak', .07], [3, 42.8, 'creak', .07],
  [3, 49.5, 'ting', .22], [3, 60.2, 'foot', .08], [3, 69.1, 'echo', .10],
  [4, 0.1, 'carDoor', .14], [4, 3.7, 'carDoor', .12], [4, 6.9, 'engine', .14], [4, 16.8, 'siren', .07], [4, 24.5, 'radio', .08],
  [4, 45.9, 'siren', .05], [4, 65.4, 'radio', .07],
  [5, 0.2, 'static', .06], [5, 8.0, 'rewind', .12], [5, 8.2, 'static', .07], [5, 33, 'creak', .07], [5, 47.5, 'boom', .28],
  [5, 53.9, 'echo', .09], [5, 64.7, 'radio', .07],
  [6, 7.1, 'typing', .12], [6, 20.7, 'boom', .28], [6, 29, 'rope', .07], [6, 33.6, 'sonar', .05], [6, 45, 'creak', .05], [6, 60.7, 'tick', .12],
  [7, 55.4, 'swell', .22], [7, 59.4, 'boom', .14], [7, 84.4, 'echo', .08], [7, 91.8, 'creak', .05],
  [7, 130.2, 'lownote', .25],                                     // after the last voice line: silence, then one soft low note
];
// looping beds: part, from, to, gain start, gain end
export const BEDS: { file: string; p: number; t0: number; t1: number; g0: number; g1: number }[] = [
  { file: 'rain', p: 1, t0: 0, t1: 70, g0: .05, g1: .05 },
  { file: 'city', p: 1, t0: 0, t1: 90, g0: .05, g1: .05 },
  { file: 'tick', p: 4, t0: 12.8, t1: 79.6, g0: .02, g1: .11 },  // clock gets louder as hours pass
  { file: 'hum', p: 5, t0: 0, t1: 14.1, g0: .07, g1: .07 },      // CRT hum on monitor shots only
  { file: 'water', p: 6, t0: 27.7, t1: 39.2, g0: .06, g1: .06 },
];
