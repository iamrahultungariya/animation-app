import type { MotionPathPoint, MotionTrack } from './motion.schema';

export interface MotionSyncResult {
  valid: boolean;
  distancePx: number;
  durationSec: number;
  speedPxPerSec: number;
  expectedSpeedPxPerSec?: number;
  reason?: string;
}

export function computePathDistance(path: MotionPathPoint[]): number {
  let total = 0;
  for (let i = 1; i < path.length; i++) {
    const dx = path[i].x - path[i - 1].x;
    const dy = path[i].y - path[i - 1].y;
    total += Math.hypot(dx, dy);
  }
  return total;
}

/**
 * Checks whether displacement and walk/run animation cycle are synchronized
 * to prevent moonwalking (walking in place) or sliding (moving without cycle).
 */
export function checkWalkDisplacementSync(
  track: MotionTrack,
  scale = 1,
  toleranceRatio = 0.45
): MotionSyncResult {
  const distancePx = computePathDistance(track.path);
  const durationSec = (track.endFrame - track.startFrame) / track.fps;
  const speedPxPerSec = durationSec > 0 ? distancePx / durationSec : 0;

  if (track.action === 'idle' || track.action === 'sit' || track.action === 'parked') {
    if (distancePx > 5) {
      return {
        valid: false,
        distancePx,
        durationSec,
        speedPxPerSec,
        reason: `Entity "${track.entityId}" has action "${track.action}" but moves ${distancePx.toFixed(1)}px (sliding without walk/drive cycle).`,
      };
    }
    return { valid: true, distancePx, durationSec, speedPxPerSec };
  }

  if (track.action === 'walk' || track.action === 'run') {
    if (distancePx < 2) {
      return {
        valid: false,
        distancePx,
        durationSec,
        speedPxPerSec,
        reason: `Entity "${track.entityId}" has action "${track.action}" but displacement is ${distancePx.toFixed(1)}px (walking in place).`,
      };
    }

    if (track.cycleRateHz !== undefined) {
      const expectedSpeed = track.cycleRateHz * track.stridePx * scale;
      const diffRatio = Math.abs(speedPxPerSec - expectedSpeed) / expectedSpeed;
      if (diffRatio > toleranceRatio) {
        return {
          valid: false,
          distancePx,
          durationSec,
          speedPxPerSec,
          expectedSpeedPxPerSec: expectedSpeed,
          reason: `Entity "${track.entityId}" speed ${speedPxPerSec.toFixed(1)}px/s deviates from cycle speed ${expectedSpeed.toFixed(1)}px/s by ${(diffRatio * 100).toFixed(0)}% (foot sliding risk).`,
        };
      }
      return {
        valid: true,
        distancePx,
        durationSec,
        speedPxPerSec,
        expectedSpeedPxPerSec: expectedSpeed,
      };
    }
  }

  return { valid: true, distancePx, durationSec, speedPxPerSec };
}
