---
name: csl-2d-animation
description: Build CSL faceless 2D animated explainer videos from a voice-over (HTML + GSAP scenes, Playwright frame render, ffmpeg mix). Use when Rohan sends a voice-over mp3 and wants an animated 2D video in the CSL look.
---

# CSL 2D animation pipeline (proven on Part 1, 67 s, 16:9)

Works with the CSL brand pack and csl-video-editor rules: navy #0B1F3A, gold #F2B33D, Poppins only, real logo files only, no AI-generated visuals, no invented facts or numbers on screen. Mark current facts "Please verify this before publishing". Never touch the original uploads; write outputs to the "cma rohan YouTube long videos" folder, one final file per video.

## Steps
1. Transcribe with word timings: `python3 template/tr.py <vo.mp3>` (faster-whisper small; needs `pip install "av<16"`). Fix misheard words by hand (Whisper wrote "right" for "write").
2. Plan the whole script as a scene table first: time, spoken line, on-screen visual, character, SFX. Show Rohan before the heavy build.
3. Copy `template/build/`. Edit `index.html` (scene DOMs, CSS), `captions.js` (word-synced captions), `scenes.js` (one paused GSAP master timeline `T`; `window.seek(t)=T.time(t,false)`; `window.CUES` = SFX list `{t,n,v}`; `window.DUR`).
4. Check stills: `node template/still.js 5 12.2 30` then view them. Keep content above y 900 (captions at y 925-1005) and away from right edge (camera drift).
5. Render all frames in parallel (4 workers): `for w in 0 1 2 3; do node render_frames.js $w 4 <frames> & done` (frames = ceil(dur*30)). About 1.5 min per 67 s.
6. Cues + audio: `node cues.js > cues.json`; `python3 build_audio.py vo.mp3 cues.json <dur> mix.wav <sfx_pack_dir>` (voice -16 LUFS, CC0 SFX, ducked placeholder pad, final about -15 LUFS).
7. Encode: `ffmpeg -framerate 30 -i frames/f%05d.jpg -i mix.wav -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4`.
8. QC: decode test, blackdetect/freezedetect, dense frame sheet, loudness. Say audio was measured, not listened to.

## Characters and scene families (in template/build/scenes.js)
Flat SVG student and recruiter with happy/calm/think/worry faces; kinetic type, checklist card, timeline, calendar, phone/chat UI, compare cards, count-ups, question cards. Reuse these, change only text, timing, icons.

## Borrowing styles from Lemo-Opuscar (reference only)
Reference clone: /root/csl-video/ref/lemo-opuscar (github.com/lemomo-ai/lemo-opuscar). Its pipeline is the same idea (HTML render(t) + headless Chrome). Read `styles/<folder>/STYLE.md`, then rebuild the look in CSL colours; do not copy its palettes, fonts or its Clawd character. Films you make are yours, commercial use allowed. The Markdown docs are CC BY-NC 4.0 with a permission to adapt for your own films: please verify the licence before publishing. Best 2D fits for CMA explainers: whiteboard, sketchnote, stick-explainer, ipad-sketch, marker-paper, swiss-motion, pictogram-motion, flat-space-explainer, midcentury-toon, spreadsheet, instruction-manual, iso-infographic.
