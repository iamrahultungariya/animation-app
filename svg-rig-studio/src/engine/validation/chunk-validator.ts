import { getAsset } from '../assets/asset-registry';
import { ChunkStateContractSchema, type ChunkStateContract, type EntitySnapshot } from '../continuity/continuity.schema';
import { checkChunkSequenceContinuity } from '../continuity/state-handoff';
import { checkWalkDisplacementSync } from '../motion/motion-sync';
import { getGroundYAt } from '../world/world.config';
import { validateSceneSpatial, type ValidationIssue } from './spatial-validator';

function validateSnapshot(
  chunkId: string,
  phase: 'initialState' | 'finalState',
  snapshots: Record<string, EntitySnapshot>,
  tolerancePx = 2
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  for (const [key, snap] of Object.entries(snapshots)) {
    let asset;
    try {
      asset = getAsset(snap.assetId);
    } catch (err) {
      issues.push({
        severity: 'error',
        code: 'UNKNOWN_ASSET',
        scope: `${chunkId}.${phase}`,
        entityId: key,
        message: (err as Error).message,
      });
      continue;
    }

    if (snap.scale < asset.constraints.minScale || snap.scale > asset.constraints.maxScale) {
      issues.push({
        severity: 'error',
        code: 'SCALE_OUT_OF_RANGE',
        scope: `${chunkId}.${phase}`,
        entityId: key,
        message: `Snapshot "${key}" scale ${snap.scale} outside [${asset.constraints.minScale}, ${asset.constraints.maxScale}].`,
      });
    }

    if (asset.constraints.groundContact) {
      try {
        const expectedY = getGroundYAt(snap.environmentId, snap.x, snap.zoneId);
        const diff = snap.y - expectedY;
        if (Math.abs(diff) > tolerancePx) {
          issues.push({
            severity: 'error',
            code: 'GROUND_CONTACT_ERROR',
            scope: `${chunkId}.${phase}`,
            entityId: key,
            message: `Snapshot "${key}" (${snap.assetId}) at Y=${snap.y}, expected groundY=${expectedY} (${diff > 0 ? '+' : ''}${diff.toFixed(1)}px).`,
          });
        }
      } catch (err) {
        issues.push({
          severity: 'error',
          code: 'OUT_OF_ZONE',
          scope: `${chunkId}.${phase}`,
          entityId: key,
          message: (err as Error).message,
        });
      }
    }
  }
  return issues;
}

export function validateProductionChunks(
  rawChunks: ChunkStateContract[],
  tolerancePx = 2
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const validChunks: ChunkStateContract[] = [];

  for (const raw of rawChunks) {
    const parsed = ChunkStateContractSchema.safeParse(raw);
    if (!parsed.success) {
      for (const err of parsed.error.issues) {
        issues.push({
          severity: 'error',
          code: 'SCHEMA_ERROR',
          scope: raw?.chunkId ?? 'unknown-chunk',
          message: `Chunk schema error at ${err.path.join('.')}: ${err.message}`,
        });
      }
      continue;
    }

    const chunk = parsed.data;
    validChunks.push(chunk);

    issues.push(...validateSnapshot(chunk.chunkId, 'initialState', chunk.initialState, tolerancePx));
    issues.push(...validateSnapshot(chunk.chunkId, 'finalState', chunk.finalState, tolerancePx));

    if (chunk.scene) {
      issues.push(...validateSceneSpatial(chunk.scene, tolerancePx));
    }

    if (chunk.motions) {
      for (const track of chunk.motions) {
        const scale =
          chunk.initialState[track.entityId]?.scale ??
          chunk.finalState[track.entityId]?.scale ??
          1;
        const sync = checkWalkDisplacementSync(track, scale);
        if (!sync.valid && sync.reason) {
          issues.push({
            severity: 'error',
            code: 'MOTION_SYNC_ERROR',
            scope: chunk.chunkId,
            entityId: track.entityId,
            message: sync.reason,
          });
        }
      }
    }
  }

  const continuityIssues = checkChunkSequenceContinuity(validChunks);
  for (const ci of continuityIssues) {
    issues.push({
      severity: 'error',
      code: 'CONTINUITY_ERROR',
      scope: ci.chunkId,
      entityId: ci.entityId,
      message: ci.message,
    });
  }

  return issues;
}
