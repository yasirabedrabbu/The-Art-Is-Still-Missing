import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const run = (c, a) => execFileSync(c, a, { stdio: 'inherit' });
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const norm = s => s.replace(/[ _]+/g, '_').toLowerCase();

for (const d of ['raw/a', 'raw/s', 'raw/v', 'public/img', 'public/clip', 'public/voice', 'public/srt', 'public/sfx', 'out']) fs.mkdirSync(d, { recursive: true });

const zips = fs.readdirSync('.').filter(f => f.toLowerCase().endsWith('.zip'));
const find = k => { const z = zips.find(x => x.toLowerCase().includes(k)); if (!z) throw new Error(`zip containing "${k}" not found in ${process.cwd()}`); return z; };
run('tar', ['-xf', find('audio'), '-C', 'raw/a']);
run('tar', ['-xf', find('srt'), '-C', 'raw/s']);
run('tar', ['-xf', find('image'), '-C', 'raw/v']);

const A = walk('raw/a'), S = walk('raw/s'), V = walk('raw/v');

// voice + srt
for (let n = 1; n <= 7; n++) {
  const re = new RegExp(`part\\s*${n}\\b`, 'i');
  const a = A.find(f => re.test(path.basename(f)) && f.toLowerCase().endsWith('.mp3'));
  const s = S.find(f => re.test(path.basename(f)) && f.toLowerCase().endsWith('.srt'));
  if (!a || !s) throw new Error(`Part ${n}: audio or srt missing`);
  fs.copyFileSync(a, `public/voice/p${n}.mp3`);
  fs.copyFileSync(s, `public/srt/p${n}.srt`);
}

const pick = (prefix, ext) => V.find(f => norm(path.basename(f)).startsWith(norm(prefix)) && f.toLowerCase().endsWith(ext));

const IMG = {
  handcuffs: 'Hands_in_handcuffs', doorway: 'Man_standing_in_doorway', desk: 'Museum_security_desk', corridor: 'Man_walking_down',
  workbench: 'Basement_workbench', vhs: 'Hand_holding_blank_VHS', side: 'Empty_lit_dark_side', crt: 'CRT_security_monitor', cork: 'Cork_board',
  clock: 'Clock_hanging', carry: 'Man_carrying_bundle', sedan: 'Sedan_parked', police: 'Police_car', bell: 'Glowing_doorbell',
  stone: 'Man_standing_at_stone', rainy: 'Rainy_Boston', court: 'Moonlit_museum', frame: 'Empty_gilded_frame', bundle: 'Cloth_bundle',
  yacht: 'Yacht_silhouette', laptop: 'Laptop', binoc: 'Binoculars', lamp: 'Lamp_illuminates', canvas: 'Canvas_threads',
  eagle: 'Bronze_eagle_ornament_on_table_b869', manA: 'Man_standing_before_empty_frame_11fbfe08', manB: 'Man_standing_before_empty_frame_171d9f0b',
  motion: 'Motion_sensor', spot: 'Spotlights', book: 'Open_book', dust: 'Dust_in_gilded',
};
const CLIP = {
  foggy: 'Foggy_Boston', door: 'Wooden_door', eagle: 'Bronze_eagle_ornament_on_table_cc53', tail: 'Sedan_taillights',
  crt: 'CRT_monitor_flickering', yacht: 'Yacht_lights', past: 'Camera_moving_past', back: 'Camera_pulling_back',
};

for (const [k, p] of Object.entries(IMG)) {
  const f = pick(p, '.jpg'); if (!f) { console.error('MISSING image', k, p); continue; }
  run('ffmpeg', ['-v', 'error', '-y', '-i', f, '-vf', 'scale=2688:1512:flags=lanczos', '-q:v', '2', `public/img/${k}.jpg`]);
}
for (const [k, p] of Object.entries(CLIP)) {
  const f = pick(p, '.mp4'); if (!f) { console.error('MISSING clip', k, p); continue; }
  run('ffmpeg', ['-v', 'error', '-y', '-i', f, '-an', '-vf',
    'scale=1920:1080:flags=lanczos,minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:vsbmc=1,unsharp=5:5:.5',
    '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', `public/clip/${k}.mp4`]);
}
console.log('prep done');