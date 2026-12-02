// Clean narration before it reaches Remotion.
// Removes hiss / room noise / hum, then normalises each part consistently.
// Usage: npm run clean:audio
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const IN_DIR = path.join(ROOT, 'public', 'voice');
const OUT_DIR = path.join(ROOT, 'public', 'voice-clean');
const PARTS = [1, 2, 3, 4, 5, 6, 7];

// High-pass removes rumble, low-pass removes hiss above speech,
// afftdn learns the noise floor and subtracts it, light compression
// evens out the read, loudnorm keeps every part at the same level.
const FILTER = [
  'highpass=f=85',
  'lowpass=f=12000',
  'afftdn=nr=12:nf=-32:tn=1',
  'acompressor=threshold=-18dB:ratio=3:attack=8:release=180:makeup=2',
  'loudnorm=I=-16:TP=-1.5:LRA=5',
  'aresample=48000',
].join(',');

fs.mkdirSync(OUT_DIR, { recursive: true });

let failed = 0;
for (const n of PARTS) {
  const input = path.join(IN_DIR, `p${n}.mp3`);
  const output = path.join(OUT_DIR, `p${n}.mp3`);

  if (!fs.existsSync(input)) {
    console.error(`[clean-voice] missing input: ${input}`);
    failed++;
    continue;
  }

  console.log(`[clean-voice] p${n}.mp3`);
  const r = spawnSync('ffmpeg', [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-i', input,
    '-af', FILTER,
    '-ar', '48000', '-ac', '2',
    '-c:a', 'libmp3lame', '-b:a', '192k',
    output,
  ], { stdio: 'inherit' });

  if (r.status !== 0) {
    console.error(`[clean-voice] ffmpeg failed for p${n}`);
    failed++;
  }
}

if (failed) {
  console.error(`[clean-voice] ${failed} part(s) failed`);
  process.exit(1);
}
console.log('[clean-voice] done: public/voice-clean/p1..p7.mp3');
