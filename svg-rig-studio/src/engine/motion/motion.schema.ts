import { z } from 'zod';
import { FacingSchema } from '../assets/asset.schema';
import { EntityActionSchema } from '../scene/scene.schema';

export const MotionPathPointSchema = z.object({
  frame: z.number().int().nonnegative(),
  x: z.number().finite(),
  y: z.number().finite(),
});
export type MotionPathPoint = z.infer<typeof MotionPathPointSchema>;

export const MotionTrackSchema = z
  .object({
    entityId: z.string().min(1),
    action: EntityActionSchema,
    startFrame: z.number().int().nonnegative(),
    endFrame: z.number().int().positive(),
    fps: z.number().int().positive().default(30),
    facing: FacingSchema,
    path: z.array(MotionPathPointSchema).min(2),
    /** Walk/run cycle frequency in cycles per second (used to detect foot sliding). */
    cycleRateHz: z.number().positive().optional(),
    /** Approximate pixels traveled per full walk cycle at scale=1. */
    stridePx: z.number().positive().default(140),
    /** Optional interaction target entity & anchor for reach validation. */
    targetEntityId: z.string().min(1).optional(),
    targetAnchor: z.string().min(1).optional(),
    maintainGroundContact: z.boolean().default(true),
  })
  .refine((m) => m.endFrame > m.startFrame, {
    message: 'endFrame must be greater than startFrame.',
  });

export type MotionTrack = z.infer<typeof MotionTrackSchema>;
