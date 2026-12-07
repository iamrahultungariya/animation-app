import { z } from 'zod';

export const AssetCategorySchema = z.enum(['character', 'vehicle', 'prop']);
export type AssetCategory = z.infer<typeof AssetCategorySchema>;

export const FacingSchema = z.enum(['left', 'right', 'front', 'back']);
export type FacingDirection = z.infer<typeof FacingSchema>;

export const AnchorTupleSchema = z.tuple([z.number().finite(), z.number().finite()]);
export type AnchorTuple = z.infer<typeof AnchorTupleSchema>;

export const AssetConstraintsSchema = z.object({
  groundContact: z.boolean(),
  maintainAspectRatio: z.boolean(),
  minScale: z.number().positive(),
  maxScale: z.number().positive(),
});

export const AssetDefinitionSchema = z
  .object({
    id: z.string().min(1),
    label: z.string().min(1),
    category: AssetCategorySchema,
    /** Component symbol / source path reference for traceability. */
    source: z.string().min(1),
    dimensions: z.object({
      width: z.number().positive(),
      height: z.number().positive(),
    }),
    /** Top-left corner of the SVG viewBox (e.g. -35, -25 for character rigs; 0, 0 for vehicles). */
    viewBoxOrigin: z.object({
      x: z.number().finite(),
      y: z.number().finite(),
    }),
    defaultFacing: FacingSchema,
    primaryContactAnchor: z.string().min(1),
    anchors: z.record(z.string(), AnchorTupleSchema),
    constraints: AssetConstraintsSchema,
  })
  .refine((asset) => asset.primaryContactAnchor in asset.anchors, {
    message: 'primaryContactAnchor must exist in anchors map.',
  })
  .refine((asset) => asset.constraints.minScale <= asset.constraints.maxScale, {
    message: 'minScale must be <= maxScale.',
  });

export type AssetDefinition = z.infer<typeof AssetDefinitionSchema>;

export const AssetRegistrySchema = z.record(z.string(), AssetDefinitionSchema);
export type AssetRegistry = z.infer<typeof AssetRegistrySchema>;
