# GSAP & Rig Motion Rules (MUST READ)

1. **GPU-Composited Transforms Only:** Animate `x`, `y`, `rotation`, `scaleX`, `scaleY`, and `opacity`. Never animate `strokeWidth`, `width`, `height`, or filter attributes per frame.
2. **Phase Lag & Easing:** Secondary parts (head, arms, hair) should trail primary body motion by `0.08–0.25s`. Ban flat `linear` for organic character motion; use `sine.inOut`, `power2.out`, or `back.out`.
3. **Remotion Frame Parity:** When exporting to Remotion video, never use CSS `@keyframes` or `Date.now()` — derive every transform deterministically from `useCurrentFrame() / fps`.
4. **Zero-Jitter Pose Swaps:** Swap character pose SVGs only on hard camera cuts or after easing velocity to `0` over 4–6 frames at the exact same `(posX, groundY)` foot anchor.
5. **Accessibility:** Respect `prefers-reduced-motion` when running live web UI animations.
