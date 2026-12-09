/**
 * Shared constants and ground-locked placement math for all First Crush Season 1 Trailer chunks.
 */
export const TRAILER_FPS = 30;
export const TRAILER_WIDTH = 1920;
export const TRAILER_HEIGHT = 1080;
export const CHUNK_DURATION_FRAMES = 300; // 10 seconds @ 30fps

/**
 * Character rig canvas constants (`BoyRigSvg`, `GirlRigSvg`, `MomRigSvg`, `DadRigSvg`, `TeacherRigSvg`):
 * All share `viewBox="-35 -25 430 520"` where standing foot soles rest at `y = 442`.
 * Distance from top of viewBox (`-25`) to foot bottom (`442`) is `467` units.
 */
export const RIG_VIEWBOX_W = 430;
export const RIG_VIEWBOX_H = 520;
export const RIG_CENTER_X_OFFSET = 215; // 180 - (-35)
export const RIG_FOOT_Y_OFFSET = 467; // 442 - (-25)

/**
 * Exact slot coordinates matching `SchoolAssembly.tsx` BackgroundStudentLayer (`214` rig height -> `410` hero height = 0.522 ratio).
 */
export const ASSEMBLY_SLOTS = {
  /** Aarav in Boys' Line (Left side, Row 2, Col 2) */
  AARAV: { slotKey: 'L-2-2', footX: 563, groundY: 847, scale: 0.47 },
  /** Ananya in Girls' Line (Right side, Row 1, Col 1) */
  ANANYA: { slotKey: 'R-1-1', footX: 1346, groundY: 725, scale: 0.38 },
} as const;

/**
 * Canonical ground Y anchors (in `1920x1080` scene space) so characters never float.
 */
export const TRAILER_GROUND_Y = {
  ASSEMBLY_ROW_2: 847,
  ASSEMBLY_ROW_1: 725,
  BEDROOM_RUG: 925,
} as const;

export interface GroundPlacement {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Computes exact SVG `<svg x y width height>` box so the character's feet (`y_rig = 442`)
 * sit flush on `groundY` at `footX`.
 */
export function placeRigOnGround(
  footX: number,
  groundY: number,
  scale = 1,
): GroundPlacement {
  return {
    x: footX - RIG_CENTER_X_OFFSET * scale,
    y: groundY - RIG_FOOT_Y_OFFSET * scale,
    width: RIG_VIEWBOX_W * scale,
    height: RIG_VIEWBOX_H * scale,
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function clamp01(value: number): number {
  return clamp(value, 0, 1);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}
