---
name: svg-character-animation
description: Build and animate pure, hand-built 2D SVG character rigs in TSX using GSAP, Zustand, and frame-driven Remotion timelines (idle, talk, wave, walk, sit, jump, expressions, Hindi lip-sync). Use whenever creating, rigging, posing, or animating SVG characters in TSX/GSAP/Zustand/Remotion.
---
# SVG Character Animation Skill — Pure SVG Edition (TSX + SVG + GSAP + Zustand)

## Purpose
Build ONE character once as **pure, hand-built SVG in TSX** — every part its own component — and reuse it ditto in ANY pose and animation: idle, talk, wave, walk, sit, jump, expressions. For a solo creator making 1-minute Hindi story videos in 6 × 10-second blocks, rendered with Remotion at 30 fps, 1920×1080.

## Core rule — read this first
**No VTracer. No auto-trace. No Potrace / Image Trace.**
VTracer makes **ONE merged SVG blob**. That blob has no joints, no separate arms/legs/head, so it cannot be posed. The whole point of this skill is the opposite: **sab parts alag**.

> Pure SVG = hand-drawn paths, one `<path>` per colour region, one TSX component per movable part, all in one shared `viewBox`. Pose = numbers on those parts, not a new drawing.

Never deliver a character called "ditto" without rendering it and comparing it side-by-side with the reference at the same size. Report what still differs, plainly.

## Stack lock
- **TSX + inline SVG** — character lives in React components, not in `.svg` files loaded as `<img>`. `<img>` cannot be animated part-by-part.
- **GSAP 3.13+** — free, all plugins. Timelines, `svgOrigin` pivots, MorphSVG / DrawSVG / MotionPath.
- **Zustand** — single source of truth for pose / mouth / blink / expression / timeline state. No prop-drilling, no `useState` for animation values in Remotion.
- **Remotion** — frame-driven render only. Drive everything from `useCurrentFrame()`.
- **Forbidden in the render:** CSS animation / transitions, SMIL, Framer Motion, `tl.play()`, `requestAnimationFrame`. They are time-based, Remotion is frame-based — they drift.

---

## 0. Lock the canon first
Before drawing anything, lock the reference:
- Front neutral pose, A-pose (arms down, feet flat, neutral face), flat colours, plain background, no gradient / shadow / texture.
- Largest reference PNG available, 1024×1024 or larger, 4–6 solid colours only.
- Record in `boy.constants.ts`: palette hex codes, line weight, proportions (cartoon boy = 3–4 heads tall), eye-line / shoulder / waist / knee / ground Y.
- Save the reference as `boy-canon.png`. Every later view, pose and block is checked against this canon.
- **Known limit from the old traced boy:** the source cuts off at the bottom edge, so feet/shoes were extrapolated, and the waving arm was baked into the torso. In pure SVG, draw feet properly and make the waving arm a separate part from day one — do not repeat that limit.

---

## 1. Pure SVG drawing method — ditto without any tracer

### 1.1 How to draw it
1. Put `boy-canon.png` as a **locked background layer** in Inkscape or Figma, at the exact `viewBox` size.
2. Draw over it with the Pen / Bezier tool, **one closed path per colour region, per part**. Example: hair = one path, face = one path, left eye-white = one path, shirt = one path, left sleeve = one path.
3. Keep strokes consistent: either no stroke (fill only, flat cartoon) or one locked stroke width for the whole character. Do not vary line weight per part.
4. Export as **Plain SVG** from Inkscape. Copy each `<path d="...">` into its TSX component. Do not copy the whole exported file as one component — split it by part at copy time.
5. For simple shapes, hand-code them directly in TSX: `<ellipse>`, `<circle>`, `<rect rx>`, `<path>` with cubic beziers. Keep coordinates in the same `viewBox` space.
6. Simplify nodes in the editor (`Ctrl+L` in Inkscape, one press at a time). Do not leave 4,000-point paths — GSAP will jank.

### 1.2 Pure SVG rules
- One shared coordinate space for the whole character. **Never nest a second `<svg>` / `viewBox` per part** — pivots are absolute SVG coordinates and break if the space changes.
- One `viewBox` for the whole series: `viewBox="0 0 1000 1200"` (portrait boy, head-to-toe + margin for raised arms / jump). Same viewBox and same ground line (e.g. `y=1100`) in every view, block and pose.
- Keep `viewBox`, drop fixed `width` / `height` on the inner SVG. Remotion sets the composition size (1920×1080); the SVG scales inside it.
- Colour tokens in one place (`boy.constants.ts`): `--skin, --shirt, --hair…` or fixed hex. Colour drift is the fastest way to break "ditto".
- Put reusable shapes (eye-white, pupil, hand, shoe, mouth shapes) in `<defs>` and `<use href="#…">` them, with prefixed IDs so two inline SVGs do not collide.
- Path count: aim for tens of paths per part, not hundreds. If one part needs >100 paths, simplify it — it is over-detailed for animation.
- **If a part takes >30 min to clean, redraw that part.** Do not patch a bad path forever.

### 1.3 What NOT to do
- Do not run VTracer / Potrace / Illustrator Image Trace and paste the result in. That is one blob, not a rig.
- Do not hand-draw a simplified copy from memory and call it ditto. Draw over the locked canon, then render-compare (§14).
- Do not use AI image-to-video for the hero boy — it redraws every frame and drifts off-model.

---

## 2. Project structure (TSX)

```
src/
  characters/boy/
    Boy.tsx                  # root <svg>, composes all parts in z-order
    boy.constants.ts         # viewBox, palette, pivots, proportions, ground line
    boy.poses.ts             # pose presets: idle, talk, wave, walk, sit, jump…
    boy.types.ts             # PartId, Pose, Mouth, Expression types
    parts/
      Head.tsx
      Hair.tsx
      Face.tsx
      Eyes.tsx               # EyeLeft + EyeRight, pupils, lids, brows
      Mouths.tsx             # all 9 viseme paths, toggled by opacity
      Torso.tsx              # body / shirt
      ArmFront.tsx
      ArmBack.tsx
      HandFront.tsx
      HandBack.tsx
      LegFront.tsx
      LegBack.tsx
      FootFront.tsx
      FootBack.tsx
  store/
    useBoyStore.ts           # Zustand store (§4)
  animation/
    useBoyTimeline.ts        # GSAP rig: pivots, paused timeline, seek (§5)
  scenes/
    Block01.tsx              # one 10 s block, isolated file per block
    Block02.tsx
  remotion/
    Composition.tsx
```

Keep every scene isolated in its own file, so a change to one scene cannot break another. Build Block 1 completely, render and watch it, before starting Block 2.

---

## 3. Parts catalogue — sab alag, z-order fixed

Z-order = paint order. Back arm/leg *before* body, front arm/leg *after* body, head last.

| Component | ID | Parent | Pivot (joint) |
|---|---|---|---|
| `Boy.tsx` | `#boy` | root | — |
| `LegBack.tsx` / `FootBack.tsx` | `#leg_back` / `#foot_back` | `#boy` | hip / ankle |
| `ArmBack.tsx` / `HandBack.tsx` | `#arm_back` / `#hand_back` | `#boy` | shoulder / wrist |
| `Torso.tsx` | `#body` / `#torso` | `#boy` | hips / centre-bottom |
| `LegFront.tsx` / `FootFront.tsx` | `#leg_front` / `#foot_front` | `#boy` | hip / ankle |
| `ArmFront.tsx` / `HandFront.tsx` | `#arm_front` / `#hand_front` | `#boy` | shoulder / wrist |
| `Head.tsx` | `#head` | `#boy` | neck centre |
| `Hair.tsx`, `Face.tsx` | `#hair`, `#face` | `#head` | — |
| `Eyes.tsx` | `#eye_left`, `#eye_right`, `#pupil_left`, `#pupil_right`, `#lid_left`, `#lid_right`, `#brow_left`, `#brow_right` | `#head` | eye centre |
| `Mouths.tsx` | `#mouth_rest`, `#mouth_A`, `#mouth_O`, `#mouth_MBP`, `#mouth_E`, `#mouth_U`, `#mouth_FV`, `#mouth_smile` | `#head` | — |

Rules:
- Naming: `snake_case`, side suffix `_left` / `_right` = **character's** left/right, not viewer's. No spaces, no auto-generated `path1234` IDs.
- **Overlap at joints:** draw each limb **10–20 units longer** into its parent (shoulder into torso, thigh into hip) so rotation never opens a gap. This is the #1 visual bug in flat rigs.
- Split thigh vs shin at the knee, and forearm vs upper arm at the elbow. Otherwise sitting and bending look broken.
- Separate expression parts: eyes (open, half, closed), brows, 4–6 mouth shapes minimum, pupils that can move for gaze.
- Every part is a TSX component that renders a `<g id="...">` with its paths inside. No part renders the whole boy.

Example part:
```tsx
// parts/ArmFront.tsx
export function ArmFront() {
  return (
    <g id="arm_front">
      <path d="M390 310 C 410 340, 420 420, 405 500 ..." fill={PALETTE.shirt} />
      <HandFront />
    </g>
  );
}
```

Example root:
```tsx
// Boy.tsx
export function Boy() {
  return (
    <svg viewBox="0 0 1000 1200" xmlns="http://www.w3.org/2000/svg">
      <g id="boy">
        <LegBack /><ArmBack /><Torso /><LegFront /><ArmFront />
        <Head />
      </g>
    </svg>
  );
}
```

---

## 4. Zustand store — single source of truth

Why Zustand: pose, mouth, blink and expression are shared by `Boy.tsx`, the GSAP timeline, and every Remotion block. Prop-drilling them breaks. `useState` for animation values breaks in Remotion (frames render out of order). Zustand holds **state**, GSAP holds **motion**, Remotion holds **time (frame)**.

```ts
// store/useBoyStore.ts
import { create } from 'zustand';

export type Mouth = 'rest' | 'A' | 'O' | 'MBP' | 'E' | 'U' | 'FV' | 'smile';
export type Expression = 'neutral' | 'happy' | 'sad' | 'surprised' | 'angry';
export type PoseName = 'idle' | 'talk' | 'wave' | 'walk' | 'sit' | 'stand' | 'point' | 'jump';

export type PartTransform = {
  rotation?: number; x?: number; y?: number;
  scaleX?: number; scaleY?: number; opacity?: number;
};
export type Pose = Partial<Record<string, PartTransform>>; // key = part id, e.g. 'arm_front'

interface BoyState {
  pose: PoseName;
  poseValues: Pose;          // resolved numbers for the current pose
  mouth: Mouth;
  expression: Expression;
  blink: boolean;            // true = eyes closed frame
  gazeX: number; gazeY: number; // pupil offset, ±5–10 units
  setPose: (pose: PoseName, values?: Pose) => void;
  setMouth: (m: Mouth) => void;
  setExpression: (e: Expression) => void;
  setBlink: (b: boolean) => void;
  setGaze: (x: number, y: number) => void;
  reset: () => void;
}

export const useBoyStore = create<BoyState>((set) => ({
  pose: 'idle',
  poseValues: {},
  mouth: 'rest',
  expression: 'neutral',
  blink: false,
  gazeX: 0, gazeY: 0,
  setPose: (pose, values) => set({ pose, poseValues: values ?? POSES[pose] }),
  setMouth: (mouth) => set({ mouth }),
  setExpression: (expression) => set({ expression }),
  setBlink: (blink) => set({ blink }),
  setGaze: (gazeX, gazeY) => set({ gazeX, gazeY }),
  reset: () => set({ pose: 'idle', poseValues: {}, mouth: 'rest', expression: 'neutral', blink: false, gazeX: 0, gazeY: 0 }),
}));
```

Store rules:
- Store holds **what** the boy is doing (pose name, mouth shape, blink on/off). It does **not** hold GSAP tween objects or frame numbers.
- Pose presets live in `boy.poses.ts` as plain data (`POSES: Record<PoseName, Pose>`), not as code duplicated in every scene. A new pose = a new data entry.
- Components read with selectors (`useBoyStore(s => s.mouth)`) so only the mouth re-renders when the mouth changes.
- In Remotion, derive store updates from the frame (see §6), never from a timer / `setInterval` / wall-clock.
- Reset the store at the start of every block, so Block 2 never inherits Block 1's pose.

---

## 5. GSAP rig — pivots, paused timeline, seek by frame

```ts
// animation/useBoyTimeline.ts
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function useBoyTimeline(containerRef: React.RefObject<SVGSVGElement | null>) {
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pivots — measure in Inkscape, write in boy.constants.ts, set ONCE here.
      gsap.set('#head', { svgOrigin: '500 380' });       // neck centre — replace with measured x/y
      gsap.set('#arm_front', { svgOrigin: '390 310' });  // shoulder — replace with measured x/y
      gsap.set('#arm_back', { svgOrigin: '610 310' });
      gsap.set('#leg_front', { svgOrigin: '470 700' });  // hip
      gsap.set('#leg_back', { svgOrigin: '530 700' });
      // hands / feet get their own svgOrigin at wrist / ankle inside their groups.

      tlRef.current = gsap.timeline({ paused: true });
      // Build the timeline here from POSES + mouth/blink keyframes.
      // Example:
      // tlRef.current.to('#head', { rotation: -8, duration: 0.2, ease: 'power2.inOut' });
      // tlRef.current.to('#arm_front', { rotation: 35, duration: 0.4, ease: 'back.out(1.6)' }, '<');
    }, containerRef);
    return () => ctx.revert(); // cleanup — never leak a timeline across blocks
  }, [containerRef]);

  return tlRef;
}
```

```tsx
// scenes/Block01.tsx — drive the paused timeline from the frame
import { useCurrentFrame, useVideoConfig } from 'remotion';

export function Block01() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const containerRef = useRef<SVGSVGElement | null>(null);
  const tlRef = useBoyTimeline(containerRef);

  useEffect(() => {
    tlRef.current?.seek(frame / fps); // frame 15 @30fps = 0.5s
  }, [frame, fps]);

  return <Boy ref={containerRef} />;
  // durationInFrames = Math.ceil(tl.totalDuration() * fps)
}
```

GSAP rules:
- `svgOrigin` = absolute SVG coordinates, shared and stable. `transformOrigin` = element-relative. They are mutually exclusive in GSAP — use `svgOrigin` for the rig.
- **Measure pivots, don't guess:** in Inkscape select the joint, read X/Y, write it in `boy.constants.ts` / `pivots.json`, set once at timeline creation, never mid-tween.
- CSS fallback if GSAP is ever absent: `.part { transform-box: fill-box; transform-origin: center; }` — without `transform-box: fill-box`, SVG's default origin is the viewBox top-left and `rotate(45deg)` orbits the canvas corner.
- MorphSVG: no same-point-count requirement (unlike CSS `d:path()`); fix kinks with `shapeIndex` / `type:"rotational"`. Needs `<path>` — convert rect/circle first.
- Forbidden: `tl.play() / resume()`, CSS transitions/animations, `useState` for animation values, native `<img>` (use Remotion `<Img>` for raster only, never for the boy).
- Use `premountFor={1*fps}`, `delayRender()` until fonts load, `interpolate(frame, [0,15], [0,1], { extrapolateRight: 'clamp' })` for simple fades, `spring({ frame, fps, config })` for physics. Use GSAP for complex, `interpolate()` for simple — do not use GSAP for a fade.

---

## 6. Remotion integration — frame is time
- `fps=30, 1920×1080` for landscape; `1080×1920` for Shorts. Same fps / resolution / codec for every block — ffmpeg concat with stream copy cannot repair a mismatch.
- 10 s block = **300 frames**; 60 s = **1,800 frames**. 24 fps = 240 frames/10 s — use only for a deliberate cinematic look.
- Record Hindi voice FIRST and keep the audio file with the project, so lip-sync and timing follow the voice instead of chasing it later.
- Drive every movement from `useCurrentFrame()` and derive each pose from the current frame number, so the render stays identical on every run.
- Merge the six verified blocks with ffmpeg concat (stream copy), watch the merged video start to finish, check joins for jumps / missing frames / sound gaps.
- **Proven Block 1 timing (this user):** talk f30–269, blink f75–80 / f195–200, mouth every 18 frames. Keep the same timing language in every block.

---

## 7. Pose system — poses are data, not redraws
Animate **only transforms** — `rotation / x / y / scale` per part — plus **opacity swaps** for mouths/eyes. Every new pose is a new set of numbers on the same art.

```ts
// boy.poses.ts
export const POSES: Record<PoseName, Pose> = {
  idle: {
    torso: { scaleY: 1.01 },
    head: { rotation: 2 },
  },
  wave: {
    arm_front: { rotation: 35 },
    hand_front: { rotation: 15 },
    head: { rotation: -8 },
  },
  sit: {
    leg_front: { rotation: -85 },
    leg_back: { rotation: -85 },
    torso: { rotation: 0 },
  },
  // walk, talk, point, jump… same shape
};
```

Pose recipes (starting values — tune to your rig):

| Pose / action | Parts & transforms |
|---|---|
| Idle / breathing | Torso `scaleY 1.00→1.02` over 3–5 s, `ease: power1.inOut, yoyo`; head tilt 3–6°; blink every 3–4 s. Breathing 1–2 units over 3–5 s. |
| Talking | Head rotation ±3–8°, bob `y ±4`, mouth swap (§9), brows up on emphasis. Eyes lead, head follows. |
| Waving | Arm `rotation -35° to +35°` (shoulder pivot), forearm bend, hand wave `rotation ±15°` at wrist, 0.4 s per wave, 2–3 waves, head tilt. |
| Walk (side view) | 8-frame cycle (§8): legs `rotation ±25–30°` at hip, arms opposite legs `±25–30°`, elbow 10–15° bend, body bob ±1–2% height, torso lean 3–5°. |
| Sitting | Legs `rotation -80 to -90°` at hip (thigh forward), knees bend 90°, torso upright, arms on knees / lap. Needs separate thigh/shin. |
| Standing → sitting | Anticipation: crouch `y +10, scaleY 0.97` (0.2 s) → move to sit (0.4 s) → settle overshoot `back.out`. Reverse to stand. |
| Pointing / reaching | Arm `rotation` to target angle, forearm straight, head + gaze follow the hand (pupils first, head 1–2 frames later). |
| Jump / hop | Anticipation squash `scaleY 0.92, scaleX 1.05` (0.15 s) → `y -80` + stretch `scaleY 1.05` (0.25 s) → land squash + settle. |
| Nod / shake | Head `rotation ±8°` (nod) or `±6°` side-to-side, 0.2 s per move, 2×. |
| Surprised / sad / happy | Brows + mouth + eye scale only — no body redraw. Happy: cheek squint, smile; sad: brows inner-up, frown; surprised: brows up, eyes scale 1.1, O mouth. |

Rules: animate transforms + opacity only, never layout / width / `d` per frame. Offset parts: eyes lead, head follows, arms/hair drag and settle last (90–140 ms lag). Avoid twinning — do not give both arms the same angle/timing. Hold a strong pose **0.4–1 s** so it reads; constant motion without holds reads as noise. Check every pose at its maximum rotation — if a gap opens, lengthen the limb art (§3).

### Front / back / side views
A flat rig **cannot** turn a front boy into a side boy by rotation. You need **separate rigs per view**, built from the same model sheet: front + side minimum, recommended front / 3/4 / side / back. Same neutral pose, same size, feet on a shared ground line, horizontal guides for top-of-head, eyes, chin, shoulders, waist, knees, feet. In TSX: one `BoyFront.tsx`, `BoySide.tsx`, `BoyBack.tsx` sharing IDs, palette and pivots where possible. A "turn" is a **cut / 0.2 s swap** between rigs (blink on the turn to hide the swap), not a morph.

### Limits of flat SVG rigging
Perfect consistency, small files, instant reuse — and **no true 3D turn, no mesh bend, no new angle for free**. No mesh deformation — limbs are rigid; no bend at elbow/knee unless you split the part. Upgrade only if delivery changes: **Rive** for interactive (bones + state machine), **Spine** for a game, **Live2D** for VTuber mesh — none of them are needed for a YouTube MP4. Do not return to Live2D for an SVG character: SVG does not import into Live2D, it needs layered PSD first.

---

## 8. Walk cycle — 8 frames
One cycle = **2 steps, 8 frames, ~1 second at 8 fps** (or 0.8 s at 10 fps). Each step = contact → down → passing → up, then mirrored.

| Frame | Pose | Body | Legs / arms |
|---|---|---|---|
| 1 | Contact R | Middle height | Right heel touches, left toe pushing, legs widest, arms widest (opposite leg) |
| 2 | Down | **Lowest** (−1 unit) | Right knee bent, weight on front leg |
| 3 | Passing | Middle / rising | Left leg swings past right, support leg straight under body |
| 4 | Up | **Highest** (+1 unit) | Right toe pushes off, left leg reaching forward |
| 5–8 | Mirror 1–4 | Same | Left leg leads |

Stride ≈ **⅓ of figure height**. Arm swing **±25–30°**, elbow 10–15° bend, arms oppose legs. Bob 1–2 units, triangle shape (sharp at pass, flat at down), not a sine. Feet: heel strike toe-up, flat at down, heel-up at toe-off. Planted foot must move backwards at engine speed or feet skate. 8 frames at 8–12 fps = normal walk; 10–12 fps = brisk. Run: flight phase 25–40% of cycle, lean forward, arm swing ±50°, elbow 90°.

---

## 9. Mouths, eyes, lip-sync (Hindi)
`Mouths.tsx` renders all 9 viseme paths in one `<g id="mouths">`, only one visible at a time (opacity 1, others 0). Zustand `mouth` selects which one shows. Same pattern for eyes: open / half / closed groups toggled by `blink`.

| Shape | For | Hindi note |
|---|---|---|
| A | ah | आ — wide open |
| E | eh | ए — wide, teeth showing |
| I | ee, most consonants | ई — smile-wide |
| O | oh | ओ — rounded open |
| U | oo / w | ऊ — small round pucker |
| MBP | lips closed: M, B, P | म ब प — closed (most important anchor) |
| FV | lower lip on teeth: F, V | फ़ व — teeth on lip |
| L | tongue up: L, TH | ल — tongue visible |
| rest | silence | neutral, slightly open |

Start with 4 if time is short: `rest, A, O, MBP` — MBP and a wide open A carry most of the sync.
- **Lead 2 frames:** mouth lands 2 frames *before* its sound — a mouth exactly on the sound looks late. Swap on **word onsets** from the transcript, not every letter.
- **Hold at least 3 frames** per shape — never flicker on fast speech.
- Focus on anchors: MBP closures, wide A/E vowels, F/V.
- Hindi tools: Rigby2D Whisper lists Hindi, on-device ~77 MB model. Rhubarb Lip Sync (free, `.tsv/.json` mouth cues) is the free timing-file alternative.
- Do not animate every letter — map Hindi words to visemes per syllable, hold the vowel, snap the consonant closure.
- **No published Hindi phoneme→viseme table was found** — the mapping above applies the English viseme table to Hindi sounds. Verify by watching a test line with sound.

### Blink timing
Every **3–4 seconds**, irregular, not metronomic; offset left/right eye by 1 frame. **Close ~110 ms, hold 30–50 ms, reopen ~190 ms** (reopen slower than close). Use 110 / 40 / 190 ms as default. <100 ms total reads as a flicker at 30 fps. Lower lid rises ~15% to meet the upper lid; blink on head turns. Draw the lid shape **2 units larger** than the eye-white so the anti-aliased edge does not leak.

---

## 10. 12 principles → TSX / GSAP / Zustand

| # | Principle | Translation |
|---|---|---|
| 1 | Squash & stretch | `scaleY 0.92 / scaleX 1.05` on land, `scaleY 1.05` on jump; preserve volume |
| 2 | Anticipation | Small opposite move before a big move: crouch before jump. 0.15–0.25 s. |
| 3 | Staging | One clear action per 10 s block; character centre-frame, no competing motion |
| 4 | Pose-to-pose | Key poses first (Zustand `POSES`), then in-betweens via GSAP |
| 5 | Follow-through | Hair / arms settle **after** head/body stop; arms lag torso 1–2 frames |
| 6 | Slow in & slow out | Easing, not linear (see §11) |
| 7 | Arcs | Hands/feet on curved paths — GSAP MotionPath or `x` + `y` together, never a straight diagonal |
| 8 | Secondary action | Blink while talking, breathing while walking, brows while pointing |
| 9 | Timing | Speed = character: fast = energetic / young, slow = tired / sad |
| 10 | Exaggeration | Push poses: wave 35° not 10°, squash 8% not 2%. Flat rigs need *more* exaggeration than 3D. |
| 11 | Solid drawing | Consistent volume/proportions, correct pivots, no limb detachment |
| 12 | Appeal | Readable face at thumbnail size — test the boy at 120 px wide |

### Frame rates
- **30 fps — recommended for YouTube.** 10 s = 300 frames.
- 24 fps — cinematic. 10 s = 240 frames. Animate "on twos" (1 drawing per 2 frames).
- 12–15 fps — stylised / retro, too choppy for a story video.
- 60 fps — twice the render work. Do not render a story at 60 fps; animate on twos at 30 fps instead.

---

## 11. Easing — concrete defaults
GSAP default is `power1.out` (0.5 s) — always set `duration` + `ease` explicitly per tween.

| Move | Ease | Duration |
|---|---|---|
| Body turn / head turn | `power2.inOut` | 0.2–0.4 s |
| Pop / overshoot | `back.out(1.6)` | 0.3–0.5 s |
| Breathing / idle | `power1.inOut`, yoyo | 3–5 s |
| Blink reopen | `power1.out` / `ease-out` | 0.19 s |
| Drift / float | `none` (linear) | as needed |
| Walk / run | `none` for feet + `power1.inOut` for bob | per cycle 0.8–1 s |
| Anticipation | `power2.in` | 0.15–0.25 s |

---

## 12. Practice routine (solo creator, ~60–90 min/day)

| Day | Exercise | Trains |
|---|---|---|
| Mon | Bouncing ball — squash/stretch, arcs, timing. 1 ball, 3 bounces. | Principles 1, 6, 7, 9 |
| Tue | Blink + gaze loop — 6–9 s: gaze glide 500 ms, hold ≥1 s, blink every 3–4 s, breathing 1–2 units. | Face, idle life |
| Wed | Wave / point — one arm, shoulder pivot, anticipation + follow-through, no twinning. | Pivots, §7 |
| Thu | Walk cycle — 8 frames, contact/down/pass/up, arms oppose, bob. Render at 8 fps and 12 fps, compare. | §8 |
| Fri | Talking head — 10 s Hindi line, 4 mouths (rest/A/O/MBP), lead 2f, hold ≥3f, head bob + brows. | §9 |
| Sat | One 10 s story block — idle + talk + one action + pose hold; render in Remotion, watch with sound. | Integration |
| Sun | Review — compare this week's frames to the canon at 100% + 400% zoom; fix drift, update palette/pivots doc. | Ditto discipline |

**Progression (4 weeks):** Week 1 — ball + blink + idle. Week 2 — wave + walk + sit/stand. Week 3 — lip-sync + expressions. Week 4 — full 60 s story (6 blocks) with a consistent boy.

---

## 13. Common mistakes — pure SVG + TSX edition

| Mistake | Symptom | Fix |
|---|---|---|
| VTracer / auto-trace blob | Boy moves as one blob; arm drags torso | Pure SVG, separate TSX parts *before* rigging (§1, §3) |
| One component for the whole boy | Nothing can move on its own | One component per part (§3) |
| SVG loaded as `<img>` | No part can be animated | Inline SVG in TSX, never `<img>` for the boy |
| Wrong pivots | Arm orbits canvas corner / detaches | `svgOrigin` at the joint, measured, set once (§5) |
| No overlap at joints | Gap opens at shoulder/hip at extremes | Draw limbs 10–20 units into the parent |
| CSS animation in Remotion | Frozen / jumping video | Paused GSAP + `seek(frame/fps)` only (§5, §6) |
| `useState` for animation values | Drift / out-of-order frames in Remotion | Zustand for state, frame for time, GSAP for motion (§4) |
| GSAP timeline not reverted | Block 2 inherits Block 1's tweens | `gsap.context` + `ctx.revert()` per block (§5) |
| Store not reset per block | Wrong pose / mouth carries over | `reset()` at the start of every block (§4) |
| Inconsistent line weight | Boy looks different per pose / view | Lock stroke width + palette in `boy.constants.ts` |
| Too many paths | File slow, GSAP janky | Simplify in editor; tens of paths per part, not hundreds |
| No easing / linear everything | Robotic, floaty, weightless | Set ease per tween (§11); anticipation + follow-through |
| Mouth not synced / every letter | Mouth flickers, looks late | Visemes, lead 2f, hold ≥3f, anchors only (§9) |
| No pose holds | Constant motion reads as noise | Hold strong poses 0.4–1 s |
| Twinning | Both arms same angle/time | Offset arms by 0.1–0.2 s / different angles |
| Changing viewBox per scene | Boy scales / drifts between blocks | One viewBox + ground line for the series (§1.2) |
| No blink / dead eyes | Boy looks like a statue | Blink every 3–4 s, pupils glide, breathing always on |

---

## 14. Pre-delivery QA checklist (run per 10 s block)
- [ ] Every part is its own TSX component with a stable `id`; no VTracer blob, no `<img>` boy.
- [ ] Parts stay connected at pivots at **every extreme** (scrub to max rotation, check shoulder/hip/neck).
- [ ] Blinks, gaze and mouth shapes are **separate enough to read** (not on the same frame).
- [ ] Pose holds **0.4–1 s**; no frozen frames — frame sampling shows meaningful delta between neighbouring frames.
- [ ] Mouth: lead 2f, hold ≥3f, MBP closures on म/ब/प, A on आ — watch **with sound, at normal speed**.
- [ ] Walk: no foot skate, bob present, arms oppose legs, contact/down/pass/up all present.
- [ ] Colours / line weight / proportions match the canon (side-by-side at 100%, and at 400% for lines).
- [ ] No layout properties animated; only `transform`/`opacity`; GSAP timeline is paused + seeked in Remotion; Zustand reset at block start.
- [ ] Audio: Hindi narration clear, mouth onsets match transcript word timings.
- [ ] Export: 1920×1080, 30 fps, 300 frames/block, file plays clean in a player (not just in the editor preview).
- [ ] File: `Boy.tsx` has named IDs, viewBox intact, no SVGO step that strips IDs (if SVGO is ever used, use the animation-safe config with `cleanupIds:false, collapseGroups:false, mergePaths:false`).
- [ ] Render + compare: Chromium / Remotion render of the boy vs reference, same size. Deliver nothing called ditto until the comparison passes.

---

## 15. Free stack

| Category | Tool | Use |
|---|---|---|
| Draw | Inkscape (free, GPL) | Pen redraw over locked canon, Plain SVG export, Simplify |
| Draw / tokens | Figma (free tier) / Penpot | Layout, colour tokens, part export |
| Animate | GSAP 3.13+ (free, all plugins since 29 Apr 2025) | Rig + timelines |
| State | Zustand (free, MIT) | Pose / mouth / blink / expression store |
| Video (code) | Remotion (free for individuals) | Frame-driven 30 fps rendering |
| Lip-sync | Rhubarb Lip Sync (free) | `.tsv/.json` mouth cues from audio |
| Lip-sync | Rigby2D (Whisper on-device, Hindi listed) | Hindi viseme lip-sync, 9 shapes |
| Edit / assemble | DaVinci Resolve (free) | Assemble 6 blocks, colour, captions, export |
| Line-draw | SVG Artista / Vivus (free, MIT) | CSS stroke animation (learning only, not in Remotion render) |
| Morph | Flubber (MIT) | Shape morph without GSAP |

No single standard SVG-animation MCP exists. Do not chase MCP — automate with scripts: Remotion render per block (`npx remotion render`) → FFmpeg concat.

---

## 16. Sources
- SVG character rig (GSAP, pivots, Remotion) — https://www.subclip.app/agent-skills/community/svg-character-animation
- GSAP SVG docs — https://gsap-docs.netlify.app/resources/svg/
- 12 principles — https://www.adobe.com/in/creativecloud/roc/blog/video/animation-principles.html
- Walk cycle reference — https://spritecanvas.com/walk-cycle-reference/
- Lip-sync (9 visemes, Hindi) — https://rigby2d.com/docs/lip-sync.html
- Lottie vs SVG vs Rive — https://charmotion.app/guides/lottie-vs-svg-css-animation
- Turnaround sheet — https://bake3d.ai/guides/character-turnaround-sheet
- Remotion + GSAP integration — https://skilld.dev/gh/notedit/happy-skills/gsap-animation/-/rules/remotion-integration.md

## Could not verify (carry as open questions, do not build on them)
1. SMIL in Chrome 2025–2026 — sources directly contradict each other. Do not build on SMIL.
2. No Hindi-specific lip-sync timing table was found — Hindi viseme mapping in §9 applies the English viseme table to Hindi sounds. Verify by watching a test line with sound.
3. No live render test of a pure-SVG TSX boy in Remotion/GSAP was run in this research; timings are from docs/skills, not from a rendered test clip.

---
*Pure SVG edition — 2026-12-07. Replaces the VTracer-based draft: no tracer, all parts separate TSX components, TSX + SVG + GSAP + Zustand.*
