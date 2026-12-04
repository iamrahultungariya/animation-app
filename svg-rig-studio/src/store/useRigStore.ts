import { create } from 'zustand';

export type RigStyleId = 'cartoon';
export type RigViewAngle = 'auto' | 'front' | 'side';
export type MotionPreset = 'static' | 'idle' | 'wave' | 'walk';
export type RigPartKey = 'head' | 'body' | 'armLeft' | 'armRight' | 'legs';

export interface HeadOffset {
  x: number;
  y: number;
}

export interface RigState {
  viewAngle: RigViewAngle;
  preset: MotionPreset;
  exploded: boolean;
  showPivots: boolean;
  headOffset: HeadOffset;
  visibleParts: Record<RigPartKey, boolean>;
  setViewAngle: (angle: RigViewAngle) => void;
  setPreset: (preset: MotionPreset) => void;
  toggleExploded: () => void;
  togglePivots: () => void;
  setHeadOffset: (axis: 'x' | 'y', value: number) => void;
  resetHeadOffset: () => void;
  togglePart: (part: RigPartKey) => void;
  resetParts: () => void;
}

const DEFAULT_PARTS: Record<RigPartKey, boolean> = {
  head: true,
  body: true,
  armLeft: true,
  armRight: true,
  legs: true,
};

export const useRigStore = create<RigState>((set) => ({
  viewAngle: 'auto',
  preset: 'idle',
  exploded: false,
  showPivots: false,
  headOffset: { x: 0, y: 0 },
  visibleParts: { ...DEFAULT_PARTS },
  setViewAngle: (viewAngle) => set({ viewAngle }),
  setPreset: (preset) => set({ preset }),
  toggleExploded: () => set((s) => ({ exploded: !s.exploded })),
  togglePivots: () => set((s) => ({ showPivots: !s.showPivots })),
  setHeadOffset: (axis, value) =>
    set((s) => ({
      headOffset: { ...s.headOffset, [axis]: Math.max(-80, Math.min(80, value)) },
    })),
  resetHeadOffset: () => set({ headOffset: { x: 0, y: 0 } }),
  togglePart: (part) =>
    set((s) => ({
      visibleParts: { ...s.visibleParts, [part]: !s.visibleParts[part] },
    })),
  resetParts: () =>
    set({
      visibleParts: { ...DEFAULT_PARTS },
      exploded: false,
      headOffset: { x: 0, y: 0 },
    }),
}));
