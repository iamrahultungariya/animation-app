import { create } from 'zustand';
import type { CharacterId, ExpressionId } from '../data/rigContracts';

export type RigStyleId = 'cartoon';
export type RigViewAngle = 'auto' | 'front' | 'side';
export type MotionPreset = 'static' | 'idle' | 'wave' | 'walk' | 'sit';
export type RigPartKey = 'head' | 'body' | 'armLeft' | 'armRight' | 'legs';

export interface HeadOffset {
  x: number;
  y: number;
}

export interface RigState {
  characterId: CharacterId;
  expression: ExpressionId;
  outfit: string;
  variant: string;
  talking: boolean;
  viewAngle: RigViewAngle;
  preset: MotionPreset;
  exploded: boolean;
  showPivots: boolean;
  headOffset: HeadOffset;
  visibleParts: Record<RigPartKey, boolean>;
  setCharacterId: (id: CharacterId) => void;
  setExpression: (expression: ExpressionId) => void;
  setOutfit: (outfit: string) => void;
  setVariant: (variant: string) => void;
  toggleTalking: () => void;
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
  characterId: 'boy',
  expression: 'happy',
  outfit: 'varsity',
  variant: 'aarav',
  talking: false,
  viewAngle: 'auto',
  preset: 'idle',
  exploded: false,
  showPivots: false,
  headOffset: { x: 0, y: 0 },
  visibleParts: { ...DEFAULT_PARTS },
  setCharacterId: (characterId) =>
    set({
      characterId,
      outfit:
        characterId === 'mom'
          ? 'saree_blue'
          : characterId === 'girl'
            ? 'casual'
            : characterId === 'dad'
              ? 'home_kurta'
              : characterId === 'teacher'
                ? 'mishra_sir'
                : 'varsity',
      variant: characterId === 'girl' ? 'ananya' : 'aarav',
    }),
  setExpression: (expression) => set({ expression }),
  setOutfit: (outfit) => set({ outfit }),
  setVariant: (variant) => set({ variant }),
  toggleTalking: () => set((s) => ({ talking: !s.talking })),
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
