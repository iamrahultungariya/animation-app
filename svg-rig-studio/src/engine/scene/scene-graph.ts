import { resolveTransformFromAnchor, type ResolvedTransform } from '../assets/placement';
import type { SceneEntity, SceneGraph } from './scene.schema';

export interface ResolvedSceneEntity {
  entity: SceneEntity;
  worldX: number;
  worldY: number;
  worldScale: number;
  worldRotation: number;
  placement: ResolvedTransform;
}

/**
 * Resolves parent-child transforms for all entities in a SceneGraph.
 * Throws immediately on missing parent references or circular hierarchies.
 */
export function resolveWorldTransforms(scene: SceneGraph): Record<string, ResolvedSceneEntity> {
  const byId = new Map<string, SceneEntity>();
  for (const entity of scene.entities) {
    if (byId.has(entity.id)) {
      throw new Error(`Duplicate entity id "${entity.id}" in scene "${scene.id}".`);
    }
    byId.set(entity.id, entity);
  }

  const resolved: Record<string, ResolvedSceneEntity> = {};
  const visiting = new Set<string>();

  function resolveOne(id: string): ResolvedSceneEntity {
    if (resolved[id]) return resolved[id];
    if (visiting.has(id)) {
      throw new Error(`Circular parentId hierarchy detected involving "${id}" in scene "${scene.id}".`);
    }

    const entity = byId.get(id);
    if (!entity) {
      throw new Error(`Missing entity "${id}" in scene "${scene.id}".`);
    }

    visiting.add(id);

    let worldX = entity.transform.x;
    let worldY = entity.transform.y;
    let worldScale = entity.transform.scale;
    let worldRotation = entity.transform.rotation;

    if (entity.transform.parentId) {
      const parent = byId.get(entity.transform.parentId);
      if (!parent) {
        throw new Error(
          `Entity "${entity.id}" references missing parentId "${entity.transform.parentId}" in scene "${scene.id}".`
        );
      }
      const parentResolved = resolveOne(parent.id);
      const rad = (parentResolved.worldRotation * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const sx = entity.transform.x * parentResolved.worldScale;
      const sy = entity.transform.y * parentResolved.worldScale;

      worldX = parentResolved.worldX + (sx * cos - sy * sin);
      worldY = parentResolved.worldY + (sx * sin + sy * cos);
      worldScale = parentResolved.worldScale * entity.transform.scale;
      worldRotation = parentResolved.worldRotation + entity.transform.rotation;
    }

    visiting.delete(id);

    const placement = resolveTransformFromAnchor({
      assetId: entity.assetId,
      worldX,
      worldY,
      scale: worldScale,
    });

    const result: ResolvedSceneEntity = {
      entity,
      worldX,
      worldY,
      worldScale,
      worldRotation,
      placement,
    };
    resolved[id] = result;
    return result;
  }

  for (const entity of scene.entities) {
    resolveOne(entity.id);
  }

  return resolved;
}
