import type { RigStyleId } from '../store/useRigStore';

export interface RigStyleMeta {
  id: RigStyleId;
  label: string;
  subtitle: string;
  badgeColor: string;
  pivotsFront: {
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
  };
  pivotsSide: {
    head: [number, number];
    shoulderL: [number, number];
    elbowL: [number, number];
    wristL: [number, number];
    shoulderR: [number, number];
    elbowR: [number, number];
    wristR: [number, number];
    hip: [number, number];
  };
}

export const CARTOON_RIG: RigStyleMeta = {
  id: 'cartoon',
  label: 'Classic Cartoon',
  subtitle: 'Front & Side-Profile 3-joint arm & 5-part rig (varsity jacket & high-tops)',
  badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
  pivotsFront: {
    head: [180, 192],
    shoulderL: [130, 206],
    elbowL: [116, 248],
    wristL: [108, 290],
    shoulderR: [230, 206],
    elbowR: [244, 248],
    wristR: [252, 290],
    hipL: [158, 290],
    kneeL: [152, 350],
    hipR: [202, 290],
    kneeR: [208, 350],
  },
  pivotsSide: {
    head: [180, 192],
    shoulderL: [180, 208],
    elbowL: [179, 250],
    wristL: [180, 290],
    shoulderR: [180, 208],
    elbowR: [179, 250],
    wristR: [180, 290],
    hip: [180, 292],
  },
};
