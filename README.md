# The Art Is Still Missing

A 9:51 evidence-led documentary about the 1990 Isabella Stewart Gardner Museum heist, built as a Remotion composition and rendered in GitHub Actions.

This repository is the production source for one video in the **Unsealed Archive** channel. It is not a template.

## Status

- Narration, captions, and audio cleanup are locked.
- Captions corrected (times, Stewart, Chez Tortoni, IRA).
- Word-triggered sticker overlays removed.
- Visual rebuild (chapter cards, evidence plates, maps, timelines) is the next stage.
- No render from this working copy is authoritative; the master is produced by the Actions workflow.

Full creative and technical specification: [`docs/PRODUCTION_BLUEPRINT_The-Art-Is-Still-Missing.md`](docs/PRODUCTION_BLUEPRINT_The-Art-Is-Still-Missing.md).

## Stack

| Item | Value |
|---|---|
| Framework | Remotion 4.0.250 + React 18 |
| Output | 1920×1080, 60 fps, H.264, Rec.709 |
| Audio | AAC 256 kbps, 48 kHz, −14 LUFS, true peak ≤ −1.5 dBTP |
| Runtime | ~9:51 |
| Render | GitHub Actions (`.github/workflows/render.yml`) |

## Commands

```bash
npm ci                # install dependencies
npm run studio        # Remotion Studio preview
npm run typecheck     # TypeScript check
npm run clean:audio   # build public/voice-clean/p1..p7.mp3 (needs ffmpeg)
npm run sfx           # generate public/sfx from tools/make-sfx.mjs
npm run render        # local render to out/raw.mp4 (not the delivery path)
```

`clean:audio` requires `ffmpeg` on `PATH`. In CI it runs before the render.

## Structure

```
src/
  Film.tsx        composition, intro/outro, captions, audio
  Shot.tsx        shot rendering and per-shot motion/fx
  config.ts       FPS, dimensions, parts, shots, text, beds
  fx.tsx          grade, grain, dust, fog, rain, CRT
public/
  img/            62 stills
  clip/           8 video clips
  sfx/            26 generated effects
  voice/          narration p1..p7.mp3
  srt/            captions p1..p7.srt (canonical)
  logo.svg        channel mark
tools/
  make-sfx.mjs    deterministic SFX/music generator
  clean-voice.mjs narration denoise + loudness
docs/
  PRODUCTION_BLUEPRINT_The-Art-Is-Still-Missing.md
```

`public/voice-clean/` and `out/` are generated and git-ignored.

## Render

1. Push to `main`.
2. Run **Render video** in GitHub Actions.
3. Optional `frames` input for a partial test render (for example `0-1200`).
4. Download the artifact `Unsealed-Archive-Art-Still-Missing`.

The workflow typechecks, validates assets, cleans narration, generates SFX, renders, normalizes to −14 LUFS, and uploads the MP4.

## Locked decisions

- 16:9 only; no letterbox.
- Inter only; no serif.
- `$10,000,000 REWARD` stays in both Part 4 and Part 7.
- No word-triggered stickers, no `CaseSticker` overlays.
- No continuous hum/city beds; only intentional diegetic sound (Part 4 clock).
- Short end card; no mid-roll subscribe CTA.
- Encoding: CRF 20, JPEG intermediates 90, grain 0.16 at ~15 fps cadence, target 350–550 MB.
