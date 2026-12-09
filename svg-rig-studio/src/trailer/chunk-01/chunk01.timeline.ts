export type Chunk01ShotId =
  | 'shot-1-bedroom-sock'
  | 'shot-2a-assembly-back'
  | 'shot-2b-aarav-peek'
  | 'shot-3-ananya-pov'
  | 'shot-4-whistle';

export interface Chunk01ShotState {
  shotId: Chunk01ShotId;
}

/**
 * Resolves active shot for Chunk 01 (0:00 - 0:10, Frames 0-299).
 * Order: Home (`Room_Bedroom`) -> School (`SchoolAssembly`).
 * No on-screen subtitles — shot breakdown is documented in `stories/first-crush/season-1/chunk-01-shots.md`.
 */
export function getChunk01ShotState(frame: number): Chunk01ShotState {
  if (frame < 105) {
    return { shotId: 'shot-1-bedroom-sock' };
  }
  if (frame < 156) {
    return { shotId: 'shot-2a-assembly-back' };
  }
  if (frame < 204) {
    return { shotId: 'shot-2b-aarav-peek' };
  }
  if (frame < 249) {
    return { shotId: 'shot-3-ananya-pov' };
  }
  return { shotId: 'shot-4-whistle' };
}
