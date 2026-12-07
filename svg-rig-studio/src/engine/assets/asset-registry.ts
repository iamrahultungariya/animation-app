import { AssetRegistrySchema, type AssetDefinition, type AssetRegistry } from './asset.schema';

const CHARACTER_SHARED_ANCHORS: AssetDefinition['anchors'] = {
  feet: [180, 442],
  head: [180, 95],
  handLeft: [95, 250],
  handRight: [265, 250],
  hip: [180, 285],
};

const CHARACTER_SHARED_CONSTRAINTS: AssetDefinition['constraints'] = {
  groundContact: true,
  maintainAspectRatio: true,
  minScale: 0.4,
  maxScale: 2.2,
};

function makeCharacterAsset(id: string, label: string, source: string): AssetDefinition {
  return {
    id,
    label,
    category: 'character',
    source,
    dimensions: { width: 430, height: 520 },
    viewBoxOrigin: { x: -35, y: -25 },
    defaultFacing: 'front',
    primaryContactAnchor: 'feet',
    anchors: { ...CHARACTER_SHARED_ANCHORS },
    constraints: { ...CHARACTER_SHARED_CONSTRAINTS },
  };
}

const RAW_ASSET_REGISTRY: AssetRegistry = {
  boy: makeCharacterAsset('boy', 'Boy Rig (Aarav / Rohan)', 'src/components/BoyRigSvg.tsx'),
  girl: makeCharacterAsset('girl', 'Girl Rig (Ananya / Riya)', 'src/components/GirlRigSvg.tsx'),
  mom: makeCharacterAsset('mom', 'Mom Rig (Sunita)', 'src/components/MomRigSvg.tsx'),
  dad: makeCharacterAsset('dad', 'Papa Rig (Rajesh)', 'src/components/DadRigSvg.tsx'),
  teacher: makeCharacterAsset('teacher', 'Mishra Sir (Teacher)', 'src/components/TeacherRigSvg.tsx'),
  shiva: {
    id: 'shiva',
    label: 'Lord Shiva Rig',
    category: 'character',
    source: 'src/data/shivaKrishnaRigs.ts#SHIVA_RIG_SVG',
    dimensions: { width: 600, height: 800 },
    viewBoxOrigin: { x: 0, y: 0 },
    defaultFacing: 'front',
    primaryContactAnchor: 'feet',
    anchors: {
      feet: [300, 740],
      head: [280, 165],
      hip: [300, 465],
    },
    constraints: {
      groundContact: true,
      maintainAspectRatio: true,
      minScale: 0.4,
      maxScale: 2.2,
    },
  },
  krishna: {
    id: 'krishna',
    label: 'Bal Krishna Rig',
    category: 'character',
    source: 'src/data/shivaKrishnaRigs.ts#KRISHNA_RIG_SVG',
    dimensions: { width: 600, height: 720 },
    viewBoxOrigin: { x: 0, y: 0 },
    defaultFacing: 'front',
    primaryContactAnchor: 'feet',
    anchors: {
      feet: [300, 658],
      head: [310, 225],
      hip: [310, 492],
    },
    constraints: {
      groundContact: true,
      maintainAspectRatio: true,
      minScale: 0.4,
      maxScale: 2.2,
    },
  },

  car_hatchback: {
    id: 'car_hatchback',
    label: 'Indian Hatchback Car',
    category: 'vehicle',
    source: 'src/components/scenery/RoadsAndVehicles.tsx#CarVehicleLayer',
    dimensions: { width: 360, height: 145 },
    viewBoxOrigin: { x: 0, y: 0 },
    defaultFacing: 'right',
    primaryContactAnchor: 'wheels',
    anchors: {
      wheels: [185, 138],
      wheelRear: [96, 140],
      wheelFront: [274, 140],
      roof: [180, 12],
    },
    constraints: {
      groundContact: true,
      maintainAspectRatio: true,
      minScale: 0.6,
      maxScale: 2.0,
    },
  },

  car_sedan: {
    id: 'car_sedan',
    label: 'Indian Sedan Car',
    category: 'vehicle',
    source: 'src/components/scenery/RoadsAndVehicles.tsx#CarVehicleLayer',
    dimensions: { width: 360, height: 145 },
    viewBoxOrigin: { x: 0, y: 0 },
    defaultFacing: 'right',
    primaryContactAnchor: 'wheels',
    anchors: {
      wheels: [185, 138],
      wheelRear: [96, 140],
      wheelFront: [274, 140],
      roof: [180, 12],
    },
    constraints: {
      groundContact: true,
      maintainAspectRatio: true,
      minScale: 0.6,
      maxScale: 2.0,
    },
  },

  auto_rickshaw: {
    id: 'auto_rickshaw',
    label: 'Indian Auto Rickshaw',
    category: 'vehicle',
    source: 'src/components/scenery/RoadsAndVehicles.tsx#AutoRickshawLayer',
    dimensions: { width: 240, height: 180 },
    viewBoxOrigin: { x: 0, y: 0 },
    defaultFacing: 'right',
    primaryContactAnchor: 'wheels',
    anchors: {
      wheels: [122, 170],
      wheelRear: [66, 170],
      wheelFront: [196, 170],
      roof: [115, 14],
    },
    constraints: {
      groundContact: true,
      maintainAspectRatio: true,
      minScale: 0.6,
      maxScale: 2.0,
    },
  },

  school_bus: {
    id: 'school_bus',
    label: 'Gulmohar Public School Bus',
    category: 'vehicle',
    source: 'src/components/scenery/RoadsAndVehicles.tsx#SchoolBusYellowLayer',
    dimensions: { width: 540, height: 215 },
    viewBoxOrigin: { x: 0, y: 0 },
    defaultFacing: 'right',
    primaryContactAnchor: 'wheels',
    anchors: {
      wheels: [270, 206],
      roof: [270, 10],
    },
    constraints: {
      groundContact: true,
      maintainAspectRatio: true,
      minScale: 0.7,
      maxScale: 1.8,
    },
  },

  scooter_activa: {
    id: 'scooter_activa',
    label: 'Indian Scooter (Activa)',
    category: 'vehicle',
    source: 'src/components/scenery/RoadsAndVehicles.tsx#ScooterActivaLayer',
    dimensions: { width: 175, height: 125 },
    viewBoxOrigin: { x: 0, y: 0 },
    defaultFacing: 'right',
    primaryContactAnchor: 'wheels',
    anchors: {
      wheels: [88, 118],
      wheelRear: [24, 118],
      wheelFront: [96, 118],
      seat: [62, 54],
    },
    constraints: {
      groundContact: true,
      maintainAspectRatio: true,
      minScale: 0.6,
      maxScale: 2.0,
    },
  },
};

export const ASSET_REGISTRY: AssetRegistry = AssetRegistrySchema.parse(RAW_ASSET_REGISTRY);

export type RegisteredAssetId = keyof typeof ASSET_REGISTRY;

export function getAsset(assetId: string): AssetDefinition {
  const asset = ASSET_REGISTRY[assetId];
  if (!asset) {
    throw new Error(`Unknown asset "${assetId}" in ASSET_REGISTRY.`);
  }
  return asset;
}
