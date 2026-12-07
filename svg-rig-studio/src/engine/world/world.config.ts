import { WorldBibleSchema, type EnvironmentConfig, type SurfacePolyline, type WorldBible } from './world.schema';

const RAW_WORLD_BIBLE: WorldBible = {
  id: 'indian-animation-world',
  version: '1.0.0',
  canvas: {
    width: 1920,
    height: 1080,
    fps: 30,
  },
  shortsCanvas: {
    width: 1080,
    height: 1920,
    fps: 30,
  },
  coordinateSystem: {
    origin: 'top-left',
    xDirection: 'right',
    yDirection: 'down',
  },
  depthLayers: ['background', 'midground', 'foreground'],
  scaleRatios: {
    adultHeightPx: 467,
    studentHeightPx: 430,
  },
  environments: {
    colony_street: {
      id: 'colony_street',
      label: 'Colony Street & Traffic',
      category: 'outdoor',
      groundY: 850,
      zones: {
        footpath: {
          id: 'footpath',
          label: 'Colony Footpath',
          groundY: 732,
          xMin: 0,
          xMax: 1920,
          yMin: 680,
          yMax: 754,
        },
        road: {
          id: 'road',
          label: 'Colony Road',
          groundY: 850,
          xMin: 0,
          xMax: 1920,
          yMin: 754,
          yMax: 1080,
        },
      },
      cameraBounds: { minX: 0, maxX: 1920, minY: 0, maxY: 1080, minZoom: 0.8, maxZoom: 2.2 },
      lighting: { lightDirectionDeg: 135, shadowOpacity: 0.22 },
    },

    school_approach: {
      id: 'school_approach',
      label: 'School Approach & Bus',
      category: 'outdoor',
      groundY: 850,
      zones: {
        footpath: {
          id: 'footpath',
          label: 'School Sidewalk',
          groundY: 731,
          xMin: 0,
          xMax: 1920,
          yMin: 680,
          yMax: 753,
        },
        road: {
          id: 'road',
          label: 'School Road',
          groundY: 850,
          xMin: 0,
          xMax: 1920,
          yMin: 753,
          yMax: 1080,
        },
      },
      cameraBounds: { minX: 0, maxX: 1920, minY: 0, maxY: 1080, minZoom: 0.8, maxZoom: 2.2 },
      lighting: { lightDirectionDeg: 135, shadowOpacity: 0.22 },
    },

    house_living: {
      id: 'house_living',
      label: 'Verma House: Living Room',
      category: 'interior',
      groundY: 820,
      zones: {
        floor: {
          id: 'floor',
          label: 'Living Room Floor',
          groundY: 820,
          xMin: 80,
          xMax: 1840,
          yMin: 748,
          yMax: 1060,
        },
        sofa_seat: {
          id: 'sofa_seat',
          label: '3-Seater Sofa Seat',
          groundY: 740,
          xMin: 640,
          xMax: 1440,
          yMin: 680,
          yMax: 770,
        },
      },
      cameraBounds: { minX: 0, maxX: 1920, minY: 0, maxY: 1080, minZoom: 0.9, maxZoom: 2.0 },
      lighting: { lightDirectionDeg: 120, shadowOpacity: 0.2 },
    },

    house_entry: {
      id: 'house_entry',
      label: 'Verma House: Entry Hall',
      category: 'interior',
      groundY: 820,
      zones: {
        floor: {
          id: 'floor',
          label: 'Entry Hall Floor',
          groundY: 820,
          xMin: 80,
          xMax: 1840,
          yMin: 748,
          yMax: 1060,
        },
      },
      cameraBounds: { minX: 0, maxX: 1920, minY: 0, maxY: 1080, minZoom: 0.9, maxZoom: 2.0 },
      lighting: { lightDirectionDeg: 120, shadowOpacity: 0.2 },
    },

    house_kitchen: {
      id: 'house_kitchen',
      label: 'Verma House: Kitchen',
      category: 'interior',
      groundY: 820,
      zones: {
        floor: {
          id: 'floor',
          label: 'Kitchen Floor',
          groundY: 820,
          xMin: 80,
          xMax: 1840,
          yMin: 748,
          yMax: 1060,
        },
      },
      cameraBounds: { minX: 0, maxX: 1920, minY: 0, maxY: 1080, minZoom: 0.9, maxZoom: 2.0 },
      lighting: { lightDirectionDeg: 120, shadowOpacity: 0.2 },
    },

    house_bedroom: {
      id: 'house_bedroom',
      label: 'Verma House: Bedroom',
      category: 'interior',
      groundY: 820,
      zones: {
        floor: {
          id: 'floor',
          label: 'Bedroom Floor',
          groundY: 820,
          xMin: 80,
          xMax: 1840,
          yMin: 748,
          yMax: 1060,
        },
      },
      cameraBounds: { minX: 0, maxX: 1920, minY: 0, maxY: 1080, minZoom: 0.9, maxZoom: 2.0 },
      lighting: { lightDirectionDeg: 120, shadowOpacity: 0.2 },
    },

    school_class10b: {
      id: 'school_class10b',
      label: 'School: Class 10-B',
      category: 'interior',
      groundY: 820,
      zones: {
        floor: {
          id: 'floor',
          label: 'Classroom Floor',
          groundY: 820,
          xMin: 60,
          xMax: 1860,
          yMin: 740,
          yMax: 1060,
        },
      },
      cameraBounds: { minX: 0, maxX: 1920, minY: 0, maxY: 1080, minZoom: 0.9, maxZoom: 2.0 },
      lighting: { lightDirectionDeg: 110, shadowOpacity: 0.18 },
    },

    school_assembly: {
      id: 'school_assembly',
      label: 'School: Assembly Ground',
      category: 'outdoor',
      groundY: 810,
      zones: {
        ground: {
          id: 'ground',
          label: 'Assembly Ground',
          groundY: 810,
          xMin: 0,
          xMax: 1920,
          yMin: 730,
          yMax: 1080,
        },
      },
      cameraBounds: { minX: 0, maxX: 1920, minY: 0, maxY: 1080, minZoom: 0.85, maxZoom: 2.0 },
      lighting: { lightDirectionDeg: 135, shadowOpacity: 0.22 },
    },

    school_gate: {
      id: 'school_gate',
      label: 'School: Gate & Cycle Stand',
      category: 'outdoor',
      groundY: 820,
      zones: {
        courtyard: {
          id: 'courtyard',
          label: 'School Gate Courtyard',
          groundY: 820,
          xMin: 0,
          xMax: 1920,
          yMin: 740,
          yMax: 1080,
        },
      },
      cameraBounds: { minX: 0, maxX: 1920, minY: 0, maxY: 1080, minZoom: 0.85, maxZoom: 2.0 },
      lighting: { lightDirectionDeg: 135, shadowOpacity: 0.22 },
    },

    shiva_krishna_realm: {
      id: 'shiva_krishna_realm',
      label: 'Shiva & Krishna Storytelling Stage (1080x1920 Shorts)',
      category: 'stage',
      groundY: 1755,
      zones: {
        left_mountain: {
          id: 'left_mountain',
          label: 'Left Mountain Ledge (Shiva)',
          groundY: 1195,
          xMin: 20,
          xMax: 540,
          yMin: 1050,
          yMax: 1260,
        },
        right_mountain: {
          id: 'right_mountain',
          label: 'Right Mountain Ledge (Krishna)',
          groundY: 1148,
          xMin: 540,
          xMax: 1060,
          yMin: 1020,
          yMax: 1230,
        },
        stage: {
          id: 'stage',
          label: 'Foreground Meadow Stage (Boy)',
          groundY: 1755,
          xMin: 40,
          xMax: 1040,
          yMin: 1250,
          yMax: 1900,
        },
      },
      cameraBounds: { minX: 0, maxX: 1080, minY: 0, maxY: 1920, minZoom: 0.9, maxZoom: 2.0 },
      lighting: { lightDirectionDeg: 120, shadowOpacity: 0.2 },
    },
  },
};

export const WORLD_BIBLE: WorldBible = WorldBibleSchema.parse(RAW_WORLD_BIBLE);

export type EnvironmentId = keyof typeof WORLD_BIBLE.environments;

export function getEnvironment(envId: string): EnvironmentConfig {
  const env = WORLD_BIBLE.environments[envId];
  if (!env) {
    throw new Error(`Unknown environment "${envId}" in WORLD_BIBLE.`);
  }
  return env;
}

/** Linearly interpolates Y along a polyline surface for a given world X. */
export function sampleSurfaceY(surface: SurfacePolyline, x: number): number {
  const pts = surface.points;
  if (x <= pts[0].x) return pts[0].y;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (x >= a.x && x <= b.x) {
      const span = b.x - a.x;
      if (span === 0) return a.y;
      const t = (x - a.x) / span;
      return a.y + t * (b.y - a.y);
    }
  }
  return pts[pts.length - 1].y;
}

/** Returns exact ground Y for an environment (and optional zone) at world X. */
export function getGroundYAt(envId: string, x: number, zoneId?: string): number {
  const env = getEnvironment(envId);
  if (zoneId) {
    const zone = env.zones[zoneId];
    if (!zone) {
      throw new Error(`Unknown zone "${zoneId}" in environment "${envId}".`);
    }
    return zone.surface ? sampleSurfaceY(zone.surface, x) : zone.groundY;
  }
  return env.surface ? sampleSurfaceY(env.surface, x) : env.groundY;
}

/** Checks whether a world coordinate (x, y) lies inside a named environment zone. */
export function isWithinZone(envId: string, zoneId: string, x: number, y: number): boolean {
  const env = getEnvironment(envId);
  const zone = env.zones[zoneId];
  if (!zone) {
    throw new Error(`Unknown zone "${zoneId}" in environment "${envId}".`);
  }
  return x >= zone.xMin && x <= zone.xMax && y >= zone.yMin && y <= zone.yMax;
}
