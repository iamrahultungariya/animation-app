---
name: character-library-registry
description: Registry of all reusable 2D SVG character rigs in svg-rig-studio (boy, girl, mom), including component paths, viewBox, pivot coordinates, expressions, visemes, outfits, and data-part selectors. Read this before assembling any scene or writing animation code.
---
# Character Library Registry (`svg-rig-studio`)

All characters share the unified canvas `viewBox="-35 -25 430 520"` and identical `data-part` / `data-subpart` selectors so `useGsapRigMotion` and `attachFrontWalkMotion` work uniformly across every character.

## Characters

| CharacterId | Component | Metadata | Views | Default Style |
|---|---|---|---|---|
| `boy` | `src/components/BoyRigSvg.tsx` (+ `BoyBackViewSvg.tsx`) | `CARTOON_RIG` in `src/data/boyRigs.ts` | `front`, `side`, `back` | Cobalt varsity jacket, yellow tee, denim jeans, red high-tops |
| `girl` | `src/components/GirlRigSvg.tsx` | `GIRL_RIG` in `src/data/characterRigs.ts` | `front`, `side`, `back` | Modern Indian young woman; ponytail; outfits: `casual`, `home`, `college` |
| `mom` | `src/components/MomRigSvg.tsx` | `MOM_RIG` in `src/data/characterRigs.ts` | `front`, `side`, `back` | Low bun with sindoor & bindi, jhumka earrings, blue/gold saree; outfits: `saree_blue`, `saree_apron`, `salwar_kurta` |

## Unified Facial Contract (`src/components/expressions/FacialExpressions.tsx`)

- **Expressions (`ExpressionId`):** `neutral`, `happy`, `sad`, `angry`, `shocked`, `scared`, `smirk`, `tired`
- **Mouth Visemes (`VisemeId`):** `rest`, `A`, `E`, `O`, `MBP`
- **Blink:** `blink?: boolean` overlays closed eyelids cleanly on any expression.

## Shared `data-part` & `data-subpart` Selectors (Required for GSAP Motion)

- `[data-part="head"]` — Head + face + hair group (pivots at `pivotsFront.head` / `pivotsSide.head`)
- `[data-part="body"]` — Torso / jacket / saree upper drape
- `[data-part="armLeft"]` -> `[data-subpart="forearm-left"]` -> `[data-subpart="hand-prop-left"]`
- `[data-part="armRight"]` -> `[data-subpart="forearm-right"]` -> `[data-subpart="hand-prop-right"]`
- `[data-part="legs"]`:
  - Front view: `[data-subpart="thigh-left"]`, `[data-subpart="shin-left"]`, `[data-subpart="thigh-right"]`, `[data-subpart="shin-right"]`
  - Side view: `[data-subpart="leg-left"]`, `[data-subpart="leg-right"]`

## Pose Presets (`PosePresetId`)

`static` | `idle` | `wave` | `walk` | `talk` | `sit` | `hold_phone` | `hands_on_hips` | `pointing`
