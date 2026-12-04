---
name: gsap-motion-presets
description: Animate 2D SVG character rigs and UI scenes with GSAP (`gsap.context()`) and frame-driven math (`useCurrentFrame()` in Remotion). Covers phase lag, easing presets, exploded part separation, and zero-jitter pose transitions.
---

# GSAP & Motion Presets

> **MUST READ:** Before writing any SVG animation or motion preset, read `rules/gsap-rig-motion.md`.

## Core Workflow
1. **Explicit Pivots:** Always animate `<g data-part="...">` groups around their locked `transformOrigin` (`150px 162px` for head, `112px 178px` / `188px 178px` for shoulders, `150px 265px` for hips).
2. **Lifecycle Cleanup:** Wrap every React `useEffect` animation in `gsap.context(() => { ... }, svgRef)` and return `() => ctx.revert()`.
3. **Motion Presets:**
   - **Idle:** Gentle breathing (`scaleY: 1.025`, `transformOrigin: '50% 100%'`) + head tilt + subtle arm sway with `sine.inOut`.
   - **Wave:** Shoulder raise (`back.out(1.4)`) + forearm/arm wave loop.
   - **Walk:** Opposite arm/leg phase-locked swing + vertical bounce (`duration / 2`).
   - **Explode (Part Separator):** Smoothly offset `head`, `armLeft`, `armRight`, and `legs` outward from `body` using `power2.out`.
