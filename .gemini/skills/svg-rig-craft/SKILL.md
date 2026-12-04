---
name: svg-rig-craft
description: Design production-grade 2D SVG icons, scenes, and reusable multi-part character rigs (head, body, arms, legs) with locked joint pivots, clean Bézier geometry, and cel/material recipes. Use whenever authoring or editing SVG characters, props, or backgrounds.
---

# SVG Rig Craft

> **MUST READ:** Before authoring or editing any SVG rig or illustration, read `rules/svg-rig-rules.md`.

## 1. Asset-Mode Triage
- **UI Icon / Prop (`0 0 256 256`):** Tight silhouette, 3–4 value steps, 1px specular rim accents, soft ground shadow.
- **Character Rig (`0 0 300 420` or `0 0 600 600`):** Separate semantic `<g>` parts (`part-head`, `part-body`, `part-arm-left`, `part-arm-right`, `part-legs`), locked joint pivots, rear/front limb separation.
- **Illustrated Scene (`0 0 1920 1080`):** 5-plane depth (`sky`, `far-bg`, `midground`, `hero`, `foreground`), atmospheric value stepping.

## 2. Production Workflow
1. **Silhouette Gate:** Confirm outer silhouette reads cleanly at thumbnail scale before adding interior detail.
2. **Large -> Small Construction:** Primary masses (torso/hull) -> secondary masses (limbs/flaps) -> tertiary details (face/seams).
3. **Material & Lighting:** One coherent top-left light source, warm/cool temperature contrast, 1-layer cel shadows or crisp gradients instead of `feGaussianBlur` bloat.
4. **Reusable Part Contract:** Every character rig must separate `part-head`, `part-body`, `part-arm-left`, `part-arm-right`, and `part-legs` with `transformOrigin` set in `viewBox` user units.
