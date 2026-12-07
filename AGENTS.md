# Project Rules — Auto-Invoke Thinking Execution

## Mandatory: `thinking-execution` on Every Code Change
You MUST automatically invoke and follow the `thinking-execution` skill ([SKILL.md](.agents/skills/thinking-execution/SKILL.md)) on **every code change** in this repository—whether implementing a feature, fixing a bug, refactoring, or editing files—without waiting for the user to ask for it.

- Read `.agents/skills/thinking-execution/SKILL.md` before making any code edit if it is not already loaded in context.
- Follow the full 6-step loop (`Outcome` -> `Ground` -> `Smallest diff` -> `Re-read` -> `Prove` -> `Report`) and its `Stop rules`.
- Never write code until the owning file has been opened and the exact lines to change are named.
- Never claim work is done until the narrowest check that can fail has passed (or state the exact check that could not be run).

## Mandatory: `svg-character-reposing-architect` on Character Re-Posing & Rigging
You MUST automatically invoke and follow the `svg-character-reposing-architect` skill ([SKILL.md](.agents/skills/svg-character-reposing-architect/SKILL.md)) whenever re-posing an existing 2D SVG character rig (seated, crouching, leaning, gesturing, or matching a reference image), performing precision FK alignment, or re-stacking Z-order layers.

- Read `.agents/skills/svg-character-reposing-architect/SKILL.md` before modifying rig poses or Z-order if it is not already loaded in context.
- Follow the 7-Step Re-Posing Protocol to freeze character identity (`<defs>`, strokes, `id`/`data-part`/`data-subpart` attributes) and verify FK coordinates.

## Mandatory: `svg-character-animation` on Pure SVG Character Rigging & Animation
You MUST automatically invoke and follow the `svg-character-animation` skill ([SKILL.md](.agents/skills/svg-character-animation/SKILL.md)) whenever building, rigging, posing, or animating 2D SVG characters in TSX with GSAP, Zustand, and Remotion.

- Read `.agents/skills/svg-character-animation/SKILL.md` before authoring or modifying character rig components, pose presets, Zustand stores, or GSAP/Remotion timelines if it is not already loaded in context.
- Enforce pure, hand-built modular SVG parts in TSX, frame-driven Remotion (`useCurrentFrame()`), paused GSAP timelines (`svgOrigin`, `seek(frame / fps)`), and the pre-delivery QA checklist.
