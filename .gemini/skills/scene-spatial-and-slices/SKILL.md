---
name: scene-spatial-and-slices
description: Plan multi-scene animated videos using 10-second slices, indoor/outdoor environment separation, ground-line locking, canonical real-world scale ratios, and contact-physics verification.
---

# Scene Spatial & Slices

> **MUST READ:** Before designing any scene layout or 10-second slice blueprint, read `rules/spatial-physics.md`.

## Core Architecture
- **10-Second Slicing:** Divide total video duration into self-contained `slice-01` .. `slice-0N` folders, each with `blueprint.json` (from `assets/slice-blueprint-template.json`) and `handoff.json`.
- **Global vs Video Assets:** Store reusable characters/props in `<project-root>/global-assets/` and recurring video-only backdrops in `<video-slug>/shared-scenes/`.
- **Environment Gate:** Every scene must explicitly declare `environment: 'indoor' | 'outdoor'` (never render sky/sun/street inside indoor rooms).
- **Approval Gate:** Complete and verify `slice-N` before starting `slice-(N+1)`.
