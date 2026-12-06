---
name: house-environment-registry
description: Blueprint and registry for the modular 2D SVG Indian house environment (rooms, movable props, door hinges, camera anchors, and day/night lighting presets) in svg-rig-studio.
---
# House Environment Registry (`svg-rig-studio`)

Use this registry when building or staging scenes inside the modular house (`reference_short/preview_home.png` aesthetic: warm Indian middle-class interior, clean dark outlines, cel-shaded light beams).

## Room Modules & Collections

1. **`Room_EntryHall` (`entry_hall`)**: Main wooden door (hinge pivot on right jamb, `0°` closed -> `85°` open), shoe rack, doormat, wall switchboard, hallway arch into kitchen.
2. **`Room_Living` (`living_room`)**: Sofa (3-seater, `seatY` anchor for `sit` pose), coffee table (movable cups/remote), TV unit, ceiling fan (rotatable blades), window with curtains.
3. **`Room_Kitchen` (`kitchen`)**: Countertop, gas stove + pressure cooker/pan (movable), chimney hood, fridge (door hinge pivot), cabinets/drawers (openable).
4. **`Room_Bedroom_Girl` (`bedroom_girl`)**: Bed (`sit`/`lie` anchor), study desk + chair + laptop (hinged screen), wardrobe (hinged doors), wall poster.

## Movable Prop Rules

- **Doors / Fridge / Laptop Screen:** Origin MUST be placed at the **hinge edge** so single-axis rotation/scale opens them cleanly.
- **Floor / Table Props (cups, plates, chairs, bags):** Origin MUST be at **bottom-center** so they snap flush to `groundY` or `tableSurfaceY`.
- **Hand-Held Props:** Attach to `[data-subpart="hand-prop-left"]` or `[data-subpart="hand-prop-right"]` inside character rigs.

## Lighting Presets

- `day`: Warm sunlight beam (`opacity: 0.14`), bright walls, `#1E293B` ink outlines.
- `evening`: Golden-amber tint, table/ceiling lamps ON.
- `night`: Cool slate-blue overlay, window moonlight, lit interior lamps only.
- `tense`: High-contrast vignette + desaturated ambient + dramatic rim light.
