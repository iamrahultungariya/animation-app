import { getAsset } from '../assets/asset-registry';
import { resolveWorldTransforms, type ResolvedSceneEntity } from '../scene/scene-graph';
import { SceneGraphSchema, type SceneGraph } from '../scene/scene.schema';
import { getEnvironment, getGroundYAt, isWithinZone, WORLD_BIBLE } from '../world/world.config';

export type ValidationSeverity = 'error' | 'warning';

export interface ValidationIssue {
  severity: ValidationSeverity;
  code:
    | 'SCHEMA_ERROR'
    | 'UNKNOWN_ENVIRONMENT'
    | 'UNKNOWN_ASSET'
    | 'SCALE_OUT_OF_RANGE'
    | 'GROUND_CONTACT_ERROR'
    | 'OUT_OF_ZONE'
    | 'OUT_OF_CANVAS'
    | 'UNINTENDED_OVERLAP'
    | 'HIERARCHY_ERROR'
    | 'MOTION_SYNC_ERROR'
    | 'CONTINUITY_ERROR'
    | 'MISSING_AUDIO';
  scope: string;
  entityId?: string;
  message: string;
}

export function validateSceneSpatial(
  sceneInput: SceneGraph,
  tolerancePx = 2
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  const parsed = SceneGraphSchema.safeParse(sceneInput);
  if (!parsed.success) {
    for (const err of parsed.error.issues) {
      issues.push({
        severity: 'error',
        code: 'SCHEMA_ERROR',
        scope: sceneInput?.id ?? 'unknown-scene',
        message: `Scene schema error at ${err.path.join('.')}: ${err.message}`,
      });
    }
    return issues;
  }

  const scene = parsed.data;

  let env;
  try {
    env = getEnvironment(scene.environmentId);
  } catch (err) {
    issues.push({
      severity: 'error',
      code: 'UNKNOWN_ENVIRONMENT',
      scope: scene.id,
      message: (err as Error).message,
    });
    return issues;
  }

  let resolvedMap: Record<string, ResolvedSceneEntity>;
  try {
    resolvedMap = resolveWorldTransforms(scene);
  } catch (err) {
    issues.push({
      severity: 'error',
      code: 'HIERARCHY_ERROR',
      scope: scene.id,
      message: (err as Error).message,
    });
    return issues;
  }

  const activeCanvas =
    env.cameraBounds.maxY > WORLD_BIBLE.canvas.height ? WORLD_BIBLE.shortsCanvas : WORLD_BIBLE.canvas;
  const canvasW = activeCanvas.width;
  const canvasH = activeCanvas.height;
  const resolvedList = Object.values(resolvedMap);

  for (const item of resolvedList) {
    const { entity, worldX, worldY, worldScale, placement } = item;

    let asset;
    try {
      asset = getAsset(entity.assetId);
    } catch (err) {
      issues.push({
        severity: 'error',
        code: 'UNKNOWN_ASSET',
        scope: scene.id,
        entityId: entity.id,
        message: (err as Error).message,
      });
      continue;
    }

    if (worldScale < asset.constraints.minScale || worldScale > asset.constraints.maxScale) {
      issues.push({
        severity: 'error',
        code: 'SCALE_OUT_OF_RANGE',
        scope: scene.id,
        entityId: entity.id,
        message: `Entity "${entity.id}" scale ${worldScale} outside allowed [${asset.constraints.minScale}, ${asset.constraints.maxScale}] for "${entity.assetId}".`,
      });
    }

    if (asset.constraints.groundContact && !entity.transform.parentId) {
      try {
        const expectedY = getGroundYAt(scene.environmentId, worldX, entity.transform.zoneId);
        const diff = worldY - expectedY;
        if (Math.abs(diff) > tolerancePx) {
          const sign = diff > 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1);
          issues.push({
            severity: 'error',
            code: 'GROUND_CONTACT_ERROR',
            scope: scene.id,
            entityId: entity.id,
            message: `Entity "${entity.id}" (${entity.assetId}) ${asset.primaryContactAnchor} at Y=${worldY.toFixed(1)}, expected groundY=${expectedY.toFixed(1)} (${sign}px deviation).`,
          });
        }
      } catch (err) {
        issues.push({
          severity: 'error',
          code: 'OUT_OF_ZONE',
          scope: scene.id,
          entityId: entity.id,
          message: (err as Error).message,
        });
      }
    }

    if (entity.transform.zoneId) {
      try {
        const inside = isWithinZone(scene.environmentId, entity.transform.zoneId, worldX, worldY);
        if (!inside) {
          issues.push({
            severity: 'error',
            code: 'OUT_OF_ZONE',
            scope: scene.id,
            entityId: entity.id,
            message: `Entity "${entity.id}" (${worldX}, ${worldY}) is outside zone "${entity.transform.zoneId}" in "${scene.environmentId}".`,
          });
        }
      } catch {
        // Already reported by getGroundYAt
      }
    }

    const { left, top, right, bottom } = placement.bounds;
    if (right < 0 || left > canvasW || bottom < 0 || top > canvasH) {
      issues.push({
        severity: 'warning',
        code: 'OUT_OF_CANVAS',
        scope: scene.id,
        entityId: entity.id,
        message: `Entity "${entity.id}" bounding box [${left.toFixed(0)}, ${top.toFixed(0)}, ${right.toFixed(0)}, ${bottom.toFixed(0)}] is completely outside ${canvasW}x${canvasH} canvas.`,
      });
    }
  }

  // Broad-phase same-layer ground footprint overlap check
  for (let i = 0; i < resolvedList.length; i++) {
    for (let j = i + 1; j < resolvedList.length; j++) {
      const a = resolvedList[i];
      const b = resolvedList[j];
      if (a.entity.layer !== b.entity.layer) continue;
      if (a.entity.transform.parentId === b.entity.id || b.entity.transform.parentId === a.entity.id) {
        continue;
      }
      const sameGroundPlane = Math.abs(a.worldY - b.worldY) <= 12;
      if (!sameGroundPlane) continue;

      const xDist = Math.abs(a.worldX - b.worldX);
      const minClearance = 40;
      if (xDist < minClearance) {
        issues.push({
          severity: 'warning',
          code: 'UNINTENDED_OVERLAP',
          scope: scene.id,
          entityId: `${a.entity.id},${b.entity.id}`,
          message: `Entities "${a.entity.id}" and "${b.entity.id}" on layer "${a.entity.layer}" are only ${xDist.toFixed(1)}px apart at same ground Y.`,
        });
      }
    }
  }

  return issues;
}
