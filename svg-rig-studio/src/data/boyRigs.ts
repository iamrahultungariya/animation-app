import type { RigStyleId } from '../store/useRigStore';

export interface RigStyleMeta {
  id: RigStyleId;
  label: string;
  subtitle: string;
  badgeColor: string;
  pivotsFront: {
    head: [number, number];
    armLeft: [number, number];
    armRight: [number, number];
    legs: [number, number];
  };
  pivotsSide: {
    head: [number, number];
    armLeft: [number, number];
    armRight: [number, number];
    legs: [number, number];
  };
}

export const CARTOON_RIG: RigStyleMeta = {
  id: 'cartoon',
  label: 'Classic Cartoon',
  subtitle: 'Front & Side-Profile reusable 5-part rig (varsity jacket & high-tops)',
  badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
  pivotsFront: {
    head: [180, 192],
    armLeft: [132, 206],
    armRight: [228, 206],
    legs: [180, 290],
  },
  pivotsSide: {
    head: [180, 192],
    armLeft: [180, 208],
    armRight: [180, 208],
    legs: [180, 292],
  },
};
