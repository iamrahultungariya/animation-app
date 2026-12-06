import type { RefObject } from 'react';

export type CharacterId = 'boy' | 'girl' | 'mom' | 'dad' | 'teacher';

export type CharacterView = 'front' | 'side' | 'back';

export type ExpressionId =
  | 'neutral'
  | 'happy'
  | 'sad'
  | 'angry'
  | 'shocked'
  | 'scared'
  | 'smirk'
  | 'tired';

export type VisemeId = 'rest' | 'A' | 'E' | 'O' | 'MBP';

export type HandPoseId = 'open' | 'fist' | 'point' | 'peace';

export type PosePresetId =
  | 'static'
  | 'idle'
  | 'wave'
  | 'walk'
  | 'talk'
  | 'sit'
  | 'hold_phone'
  | 'hands_on_hips'
  | 'pointing';

export type BoyOutfitId = 'varsity' | 'school_uniform';
export type BoyVariantId = 'aarav' | 'rohan';
export type GirlOutfitId = 'casual' | 'home' | 'college' | 'school_uniform';
export type GirlVariantId = 'ananya' | 'riya';
export type MomOutfitId = 'saree_blue' | 'saree_apron' | 'salwar_kurta';
export type DadOutfitId = 'home_kurta' | 'office_shirt';
export type TeacherOutfitId = 'mishra_sir';

export interface CharacterPivotsFront {
  head: [number, number];
  shoulderL: [number, number];
  elbowL: [number, number];
  wristL: [number, number];
  shoulderR: [number, number];
  elbowR: [number, number];
  wristR: [number, number];
  hipL: [number, number];
  kneeL: [number, number];
  hipR: [number, number];
  kneeR: [number, number];
}

export interface CharacterPivotsSide {
  head: [number, number];
  shoulderL: [number, number];
  elbowL: [number, number];
  wristL: [number, number];
  shoulderR: [number, number];
  elbowR: [number, number];
  wristR: [number, number];
  hip: [number, number];
}

export interface CharacterRigMeta {
  id: CharacterId;
  label: string;
  subtitle: string;
  badgeColor: string;
  outfits: string[];
  pivotsFront: CharacterPivotsFront;
  pivotsSide: CharacterPivotsSide;
}

export interface BaseCharacterRigProps {
  className?: string;
  svgId?: string;
  viewOverride?: CharacterView;
  disableStoreMotion?: boolean;
  expression?: ExpressionId;
  viseme?: VisemeId;
  blink?: boolean;
  outfit?: string;
  externalRef?: RefObject<SVGSVGElement | null>;
}
