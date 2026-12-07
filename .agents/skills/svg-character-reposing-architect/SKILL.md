---
name: svg-character-reposing-architect
description: Re-pose existing 2D SVG character rigs into new poses (seated, crouching, leaning, gesturing, or matching a reference image) while preserving 100% of original character identity, gradients, stroke weights, facial features, outfits, and rig attributes. Use whenever a user provides an SVG character rig and a reference image or pose description and asks to match the pose without altering the character design, or asks for precision SVG rigging, kinematic alignment, or Z-order layer re-stacking.
---
# svg-character-reposing-architect
Non-destructive 2D kinematic re-posing framework for SVG character rigs. Matches target poses from reference images or descriptions while freezing every original visual identity token (shapes, gradients, strokes, props, and rig attributes).

## When to Use
- The user supplies an existing SVG character rig and asks to match a pose from a reference image (seated, cross-legged, leaning, waving, running, etc.).
- The user explicitly requests zero design drift ("do not change shapes, colors, or style").
- A rig needs Z-order re-stacking because a limb crosses in front of or behind the torso (for example, a raised knee or crossed arm).
- Runtime animation exports (such as GSAP `matrix(...)` transforms and inline styles) need cleanup into clean, human-editable hierarchical transforms.

## Core Philosophy
Treat an existing SVG character rig like a 2D cutout puppet (similar to Spine, Live2D, or Toon Boom rigs), never like a fresh illustration. Preserve rigid body segments verbatim and apply forward kinematics (FK) transforms around anatomical pivots. Only synthesize minimal bridge geometry where 2D foreshortening physically prevents a rigid rotation (such as a bent thigh going into a raised knee).

For detailed W3C/MDN specification rules, FK rotation math, and standard pose Z-order blueprints, read `references/svg-kinematics-and-docs.md`.

## 7-Step Re-Posing Protocol

### Step 1: Identity Freeze and Rig Audit
Before editing a single coordinate, inventory and lock every identity element from the source SVG:
- Keep the `<defs>` block intact. Never alter gradient stops, IDs, or color values.
- Record stroke constants: outline color, primary stroke width, detail stroke width, `stroke-linejoin`, and `stroke-linecap`.
- Preserve all `id`, `data-part`, `data-subpart`, and `data-svg-origin` attributes so downstream animation scripts (GSAP, Framer Motion, Remotion) continue targeting the rig cleanly.
- Strip noisy runtime exports (`transform="matrix(...)"` and inline `style="translate: none; rotate: none; scale: none; transform-origin: 0px 0px;"`) and replace them with readable `transform="translate(dx, dy) rotate(deg cx cy)"` attributes.
- Check the `viewBox` dimensions and note the ground baseline `Y_ground` (usually the bottom edge of the shoes and the center `cy` of the ground shadow ellipse).

### Step 2: Reference Pose Deconstruction
Extract six spatial invariants from the reference image before touching coordinates:
1. **Ground Baseline (`Y_ground`):** Keep grounded feet locked to the original rig's floor line so the character drops cleanly into existing scenes without vertical drift.
2. **Pelvis Drop (`Delta_Y`):** Measure how far the hips descend from standing to seated or crouched (typically 55 to 85 SVG units on a ~450px-tall rig).
3. **Torso Pitch (`theta_torso`):** Identify subtle forward or side lean (2 to 8 degrees prevents a stiff mannequin look).
4. **Limb Silhouettes and Angles:** Map upper arm, forearm, wrist, thigh, shin, and foot angles independently.
5. **Contact Anchors:** Identify every physical contact point (forearm resting on a raised knee, hand resting on thigh, elbow tucked against ribs, heels on ground).
6. **Key Detail Clearance:** Verify that focal outfit details (jacket badges, chest logos, collars, eyes) remain readable and are not accidentally covered by an arm or knee unless the reference demands it.

### Step 3: Painter's Algorithm Z-Order Re-Stacking
SVG renders strictly in DOM order (later nodes paint on top of earlier nodes; CSS `z-index` does not work inside SVG). Standing rigs usually keep all legs behind the torso, which breaks seated or crossed-limb poses.

Map the paint stack from back to front before writing markup. For a typical seated pose with one raised knee and an arm resting across it:
1. Ground shadow (`#shadow` or shadow layer)
2. Seated pelvis base and far/lower leg (back thigh, far shoe, far shin)
3. Far arm (if tucked behind torso edge) or torso jacket/shirt
4. Raised/near leg (near thigh, near shin, near knee cap, near shoe) painted IN FRONT of the lower torso hem
5. Near arm resting over the raised knee (upper arm, forearm, cuff, hand) painted IN FRONT of the raised knee
6. Head and neck on top so the chin and collar overlap cleanly

If an arm rests across the front of a raised knee while the torso sits behind that knee, split the torso wrapper and near-arm wrapper using the exact same upper-body group transform `translate(dx, dy) rotate(theta_torso cx cy)` so the shoulder pivot stays mathematically locked to the torso despite sitting in a higher DOM layer.

### Step 4: Rigid Transform vs Controlled Foreshortening
Apply a strict separation between rigid parts and foreshortened bridges:
- **Zero-Redraw Rigid Parts:** Head, neck, face expressions, hair, torso, upper arms, forearms, wrists, hands, pant cuffs, and sneakers MUST keep their exact original path geometry. Reposition them solely via `<g transform="...">`.
- **Controlled Foreshortening Bridges:** Only redraw connective segments that compress in 2D perspective (primarily the pelvis seat and bent thighs). Match the original `<path>` fill `url(#...)`, exact stroke color, stroke width, `stroke-linejoin`, and subtle denim/clothing highlight lines so joints look seamless.
- **Knee and Elbow Caps:** Ensure rounded joint caps (`Q` or `A` curves) overlap slightly inside the connected segment so no white gap appears during rotation.

### Step 5: Forward Kinematics (FK) Coordinate Verification
Do not eyeball nested rotations. Compute exact world coordinates for every critical joint and contact point before writing final SVG code.

For a point `(x, y)` rotated by angle `theta` (degrees, clockwise in SVG screen coordinates) around pivot `(px, py)`:
```
dx = x - px, dy = y - py
x_new = px + dx * cos(theta) - dy * sin(theta)
y_new = py + dx * sin(theta) + dy * cos(theta)
```

Verify these four kinematic invariants numerically:
- **Shoulder Lock:** Upper-arm pivot sits cleanly inside the torso shoulder socket.
- **Elbow and Wrist Continuity:** Forearm top arc overlaps the upper-arm elbow cap; hand wrist circle overlaps the sleeve cuff opening.
- **Contact Precision:** If a forearm or hand rests on a raised knee, verify that the forearm centerline or wrist sits within +/- 4 SVG units of the knee crest Y, and the fingers drape naturally over the front edge.
- **Mirrored Sub-Part Sign Check:** If a right hand or limb uses `transform="translate(W, 0) scale(-1, 1)"`, remember that local positive rotation flips visually after mirroring. Apply the joint rotation on the outer `<g>` BEFORE the mirror group, or invert the sign deliberately.

### Step 6: Shadow and Ground-Plane Recalibration
Seated and crouched poses widen the character's footprint and shift the center of mass:
- Keep the shadow ellipse `cy` locked near `Y_ground` (within 2 to 5 units of the sneaker soles).
- Expand `rx` (typically 1.3x to 1.6x standing width) to span from the left heel to the right toe.
- Shift `cx` horizontally to the midpoint between the grounded shoes and pelvis.

### Step 7: Pre-Output Verification Checklist
Run this audit mentally before emitting the final SVG:
- Every `url(#...)` reference exists in `<defs>`.
- Every element sits comfortably inside the `viewBox` with margin for strokes (no clipped toes, elbows, or hair tips).
- No floating limbs, detached cuffs, or backwards-bent joints.
- Original character facial features, hair silhouette, outfit badges, colors, and stroke widths are untouched.
- Output is clean, indented, standalone SVG with zero leftover GSAP matrix noise.

## Gotchas
- **Rotating around `(0, 0)` by mistake:** Always pass explicit pivot coordinates in `rotate(angle cx cy)`. Omitting `cx cy` swings the limb completely off-canvas.
- **Transform composition order:** In SVG, `transform="translate(tx, ty) rotate(a cx cy)"` applies right-to-left mathematically (rotate around `(cx, cy)` first, then translate by `(tx, ty)`). Reversing the order translates the pivot too and shifts the limb unexpectedly.
- **Clipping the jacket badge or chest detail:** When bending arms inward, check coordinates against chest emblems or pockets so the sleeve does not obscure signature character details unless required by the pose.
- **Shoe perspective mismatch:** When angling a shin outward in a seated pose, keep the sneaker group un-rotated (or only slightly tilted 3 to 5 degrees) so the sole stays flat on the floor instead of hovering on its heel or toe.
- **Breaking single-group shoulder alignment:** Whenever you split an arm into a higher Z-layer than the torso, copy the torso's exact parent transform onto the arm's wrapper group so shoulder attachment stays pixel-accurate.
