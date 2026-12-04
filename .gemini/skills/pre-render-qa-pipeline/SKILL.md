---
name: pre-render-qa-pipeline
description: Run audio-first timing manifests, static blueprint validation, contact-sheet visual inspection, and low-RAM render settings before exporting final MP4 videos.
---

# Pre-Render QA Pipeline

Prevent multi-round trial-and-error render loops by validating audio, math, and keyframes before running a full MP4 export:

1. **Audio-First Timing:** Lock `voice.mp3` / dialogue `.wav` files first and export `timing_manifest.json` (`ceil(seconds * fps)`). Derive scene `durationFrames` directly from the manifest.
2. **Static Validation:** Run `python scripts/validate_slice.py <blueprint.json> [--prev-handoff <handoff.json>]` and `npx tsc --noEmit` to catch coordinate/continuity errors in 2 seconds.
3. **Visual Contact Sheet:** Render 1 still keyframe per beat (`npx remotion still` at `0.5x`) and tile with `ffmpeg` to verify framing, facing direction, and captions before full render.
4. **Low-RAM Office PC / GPU Home PC Rules:**
   - **Office PC (8 GB RAM, iGPU):** 2D SVG/Canvas only, `1080p` max, `--concurrency=2`.
   - **Home PC (RTX 3050):** 3D Three.js + `2K` (`1440x2560`) allowed with `--gl=angle`.
