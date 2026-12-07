import { z } from 'zod';
import { DepthLayerSchema } from '../world/world.schema';
import { FacingSchema } from '../assets/asset.schema';

export const EntityActionSchema = z.enum([
  'idle',
  'walk',
  'run',
  'sit',
  'talk',
  'drive',
  'parked',
  'interact',
  'custom',
]);
export type EntityAction = z.infer<typeof EntityActionSchema>;

export const EntityTransformSchema = z.object({
  /** World X of the entity's primary contact anchor (or local offset if parentId is set). */
  x: z.number().finite(),
  /** World Y of the entity's primary contact anchor (or local offset if parentId is set). */
  y: z.number().finite(),
  scale: z.number().positive().default(1),
  rotation: z.number().finite().default(0),
  /** Optional named zone inside the scene's environment (e.g. 'footpath', 'road', 'floor'). */
  zoneId: z.string().min(1).optional(),
  /** Optional parent entity ID for hierarchical transforms. */
  parentId: z.string().min(1).optional(),
});
export type EntityTransform = z.infer<typeof EntityTransformSchema>;

export const EntityStateSchema = z.object({
  facing: FacingSchema,
  pose: z.string().min(1),
  expression: z.string().min(1).optional(),
  action: EntityActionSchema.default('idle'),
});
export type EntityState = z.infer<typeof EntityStateSchema>;

export const SceneEntitySchema = z.object({
  id: z.string().min(1),
  assetId: z.string().min(1),
  layer: DepthLayerSchema.default('midground'),
  transform: EntityTransformSchema,
  state: EntityStateSchema,
});
export type SceneEntity = z.infer<typeof SceneEntitySchema>;

export const CameraStateSchema = z.object({
  x: z.number().finite().default(0),
  y: z.number().finite().default(0),
  zoom: z.number().positive().default(1),
});
export type CameraState = z.infer<typeof CameraStateSchema>;

export const SceneGraphSchema = z.object({
  id: z.string().min(1),
  environmentId: z.string().min(1),
  camera: CameraStateSchema.default({ x: 0, y: 0, zoom: 1 }),
  entities: z.array(SceneEntitySchema),
});
export type SceneGraph = z.infer<typeof SceneGraphSchema>;
