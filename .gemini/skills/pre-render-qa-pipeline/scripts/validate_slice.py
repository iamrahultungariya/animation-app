#!/usr/bin/env python3
"""Validate a 10-second video slice blueprint before coding or rendering.

Checks:
1. Slice duration is exactly 10 seconds and keyframes stay within [0, 10].
2. Rotation rules by entity class (humans lock rot_normal_deg=0 unless acrobatic).
3. Contact-physics distance tolerance for grab/hold/touch/release interactions.
4. Optional cross-slice continuity against the previous slice's handoff.json.
"""

import argparse
import json
import math
import sys
from pathlib import Path


def find_keyframe(keyframes, t):
    for kf in keyframes:
        if math.isclose(float(kf["t"]), float(t), abs_tol=1e-6):
            return kf
    return None


def validate_blueprint(blueprint_path: Path, prev_handoff_path: Path | None = None) -> list[str]:
    errors: list[str] = []
    data = json.loads(blueprint_path.read_text(encoding="utf-8"))

    # 1. Validate 10-second slice window
    time_range = data.get("time_range_sec", [])
    if len(time_range) != 2 or not math.isclose(time_range[1] - time_range[0], 10.0, abs_tol=1e-6):
        errors.append(f"Slice time_range_sec must span exactly 10 seconds, got: {time_range}")

    coord = data.get("coordinate_space", {})
    tol = float(coord.get("contact_tolerance", 2.0))

    # 2. Validate asset audit presence
    audit = data.get("asset_audit")
    if not isinstance(audit, dict) or "reuse_from_global" not in audit or "create_new" not in audit:
        errors.append("Missing asset_audit with reuse_from_global and create_new lists.")

    # 3. Validate entities, keyframe bounds, and rotation rules
    entities = data.get("entities", {})
    for ent_id, ent in entities.items():
        ent_class = ent.get("entity_class")
        if ent_class not in {"human", "non_living", "animal"}:
            errors.append(f"Entity '{ent_id}' has invalid entity_class '{ent_class}'.")
            continue

        allow_acrobatic = bool(ent.get("allow_acrobatic_rotation", False))
        keyframes = ent.get("keyframes", [])
        if not keyframes:
            errors.append(f"Entity '{ent_id}' has no keyframes.")
            continue

        for kf in keyframes:
            t = float(kf.get("t", -1))
            if t < 0.0 or t > 10.0:
                errors.append(f"Entity '{ent_id}' has keyframe t={t} outside [0, 10].")

            for axis in ("x", "y", "z"):
                if axis not in kf:
                    errors.append(f"Entity '{ent_id}' at t={t} is missing '{axis}'.")

            rot_h = float(kf.get("rot_horizontal_deg", 0))
            rot_n = float(kf.get("rot_normal_deg", 0))

            if rot_h < -360 or rot_h > 360:
                errors.append(f"Entity '{ent_id}' at t={t} has out-of-range rot_horizontal_deg={rot_h}.")
            if rot_n < -360 or rot_n > 360:
                errors.append(f"Entity '{ent_id}' at t={t} has out-of-range rot_normal_deg={rot_n}.")

            if ent_class == "human" and not allow_acrobatic and not math.isclose(rot_n, 0.0, abs_tol=1e-6):
                errors.append(
                    f"Human entity '{ent_id}' at t={t} has rot_normal_deg={rot_n} "
                    "(must be 0 unless allow_acrobatic_rotation is true)."
                )

    # 4. Validate physical contact interactions (prevent ghost-grab bugs)
    for ix in data.get("interactions", []):
        t = float(ix["t"])
        actor_id = ix["actor"]
        anchor_name = ix.get("actor_anchor")
        target_id = ix["target"]
        ix_type = ix.get("type", "contact")

        if actor_id not in entities or target_id not in entities:
            errors.append(f"Interaction at t={t} references unknown entity ({actor_id} -> {target_id}).")
            continue

        actor_kf = find_keyframe(entities[actor_id]["keyframes"], t)
        target_kf = find_keyframe(entities[target_id]["keyframes"], t)
        if not actor_kf or not target_kf:
            errors.append(
                f"Interaction '{ix_type}' at t={t} ({actor_id} -> {target_id}) "
                "requires explicit keyframes at t for both entities."
            )
            continue

        if anchor_name:
            anchors = actor_kf.get("anchors", {})
            if anchor_name not in anchors:
                errors.append(f"Actor '{actor_id}' missing anchor '{anchor_name}' at t={t}.")
                continue
            src = anchors[anchor_name]
        else:
            src = actor_kf

        dx = abs(float(src["x"]) - float(target_kf["x"]))
        dy = abs(float(src["y"]) - float(target_kf["y"]))
        dz = abs(float(src["z"]) - float(target_kf["z"]))
        if dx > tol or dy > tol or dz > tol:
            errors.append(
                f"Ghost-contact bug at t={t} ({ix_type}): {actor_id}.{anchor_name or 'root'} "
                f"is at ({src['x']}, {src['y']}, {src['z']}) while {target_id} is at "
                f"({target_kf['x']}, {target_kf['y']}, {target_kf['z']}) "
                f"[delta=({dx:.2f}, {dy:.2f}, {dz:.2f}) > tol={tol}]."
            )

    # 5. Validate cross-slice continuity if continuous cut
    if prev_handoff_path and data.get("cut_type") == "continuous":
        prev = json.loads(prev_handoff_path.read_text(encoding="utf-8"))
        prev_entities = prev.get("end_state", {})
        for ent_id, prev_state in prev_entities.items():
            if ent_id not in entities:
                continue
            start_kf = find_keyframe(entities[ent_id]["keyframes"], 0.0)
            if not start_kf:
                errors.append(f"Continuous slice missing t=0 keyframe for '{ent_id}'.")
                continue
            for field in ("x", "y", "z", "rot_horizontal_deg", "rot_normal_deg"):
                if field in prev_state and field in start_kf:
                    diff = abs(float(start_kf[field]) - float(prev_state[field]))
                    if diff > tol:
                        errors.append(
                            f"Continuity break for '{ent_id}' field '{field}': "
                            f"prev end={prev_state[field]} vs current t=0={start_kf[field]}."
                        )

    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate a 10-second video slice blueprint.")
    parser.add_argument("blueprint", type=Path, help="Path to slice blueprint.json")
    parser.add_argument("--prev-handoff", type=Path, default=None, help="Optional previous slice handoff.json")
    args = parser.parse_args()

    errors = validate_blueprint(args.blueprint, args.prev_handoff)
    if errors:
        print("VALIDATION FAILED:")
        for err in errors:
            print(f"  - {err}")
        return 1

    print(f"VALIDATION PASSED: {args.blueprint}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
