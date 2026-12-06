---
name: long-video-director
description: End-to-end production workflow for creating long-form 2D animated videos (5-15+ min) fast in svg-rig-studio using shot-by-shot JSON manifests, Remotion chunk rendering, and ffmpeg stitching.
---
# Long Video Director (`svg-rig-studio`)

## Core Rule: Shot-by-Shot Chunk Pipeline

Never render a 10–15 minute video as one monolithic composition. Split every story into **3–8 second shots** so any fix only re-renders the affected shot.

## Production Stages

1. **Script -> Shot Breakdown (`story.json`)**:
   - Each shot specifies: `id`, `durationSec`, `room`, `lighting`, `camera` (`wide`, `medium`, `closeup`, `ots`), `actors[]` (`characterId`, `outfit`, `pose`, `expression`, `x`, `toX`, `facing`), and `dialogue` (`speakerId`, `audioFile`, `subtitle`).
2. **Audio-First Timing**:
   - Generate per-line TTS/voiceover `.wav`/`.mp3` first; set shot `durationFrames = Math.ceil(audioDurationSec * fps) + paddingFrames`.
   - Drive `VisemeId` (`rest`, `A`, `E`, `O`, `MBP`) from audio energy or rhubarb cues, and add automatic `blink` every 3–4 seconds.
3. **Character & Pose Selection**:
   - Always check `character-library-registry` before writing scene JSX.
   - Use `viewOverride="side"` for `walk` / `run`; `viewOverride="front"` for `talk` / `idle` / `sit` / `wave`; `viewOverride="back"` for Over-The-Shoulder (`ots`) shots.
4. **Render & Stitch**:
   - Render chunks via `scripts/render_chunks.ps1` (or per-shot `--frames` range).
   - Stitch chunks + mix BGM (ducked during dialogue) + SFX (`door_creak`, `footsteps`) via `ffmpeg`.
   - Always run `npx tsc --noEmit` inside `svg-rig-studio` before rendering.
