# Spatial Physics & Continuity Rules (MUST READ)

1. **Ground-Line Lock:** All standing characters, furniture, trees, and vehicles must share `y === scene.groundY`. Only explicit airborne/wall items (`clouds`, `moon`, `wall_clock`) may sit above `groundY`.
2. **Canonical Height Ratios (`CANONICAL_HUMAN_HEIGHT_PX = 300px` at `scale = 1`):**
   - Human: `280–320px` | Compact Car: `200–245px` | Bicycle/Scooter: `160–205px` | Pet: `80–130px` | Sofa/Desk: `180–250px`.
3. **Zero Ghost-Contact:** At any grab/touch timestamp `t`, effector (`hand_right`, `foot_left`) and prop grip point must satisfy `|x_effector - x_target| <= 2` (2D) or `0.01` (3D). Bind held props via socket parenting from `t_grab` to `t_release`.
4. **Entity Rotation:** Humans use horizontal turnaround (`rot_horizontal_deg`) only; keep planar tumble (`rot_normal_deg`) at `0` unless falling/acrobatics.
5. **Cross-Slice Continuity:** Lock `t = 0` of `slice-N` to `slice-(N-1)/handoff.json` unless a hard scene cut is declared.
