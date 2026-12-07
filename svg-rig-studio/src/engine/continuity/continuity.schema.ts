import { z } from 'zod';
import { FacingSchema } from '../assets/asset.schema';
import { MotionTrackSchema } from '../motion/motion.schema';
import { EntityActionSchema, SceneGraphSchema } from '../scene/scene.schema';

export const EntitySnapshotSchema = z.object({
  entityId: z.string().min(1),
  assetId: z.string().min(1),
  environmentId: z.string().min(1),
  zoneId: z.string().min(1).optional(),
  x: z.number().finite(),
  y: z.number().finite(),
  scale: z.number().positive().default(1),
  facing: FacingSchema,
  pose: z.string().min(1),
  action: EntityActionSchema.default('idle'),
});
export type EntitySnapshot = z.infer<typeof EntitySnapshotSchema>;

export const ChunkStateContractSchema = z
  .object({
    chunkId: z.string().min(1),
    sequenceIndex: z.number().int().nonnegative(),
    startFrame: z.number().int().nonnegative(),
    endFrame: z.number().int().positive(),
    fps: z.number().int().positive().default(30),
    environmentId: z.string().min(1),
    transitionFromPrev: z.enum(['continuous', 'cut']).default('continuous'),
    initialState: z.record(z.string(), EntitySnapshotSchema),
    finalState: z.record(z.string(), EntitySnapshotSchema),
    scene: SceneGraphSchema.optional(),
    motions: z.array(MotionTrackSchema).optional(),
  })
  .refine((c) => c.endFrame > c.startFrame, {
    message: 'endFrame must be greater than startFrame.',
  });

export type ChunkStateContract = z.infer<typeof ChunkStateContractSchema>;
