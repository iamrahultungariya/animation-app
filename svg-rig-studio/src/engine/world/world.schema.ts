import { z } from 'zod';

export const Point2DSchema = z.object({
  x: z.number().finite(),
  y: z.number().finite(),
});

export type Point2D = z.infer<typeof Point2DSchema>;

export const SurfacePolylineSchema = z.object({
  id: z.string().min(1),
  points: z.array(Point2DSchema).min(2),
});

export type SurfacePolyline = z.infer<typeof SurfacePolylineSchema>;

export const ZoneSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  /** Default ground Y for flat zones; overridden by surface polyline if present. */
  groundY: z.number().finite(),
  xMin: z.number().finite(),
  xMax: z.number().finite(),
  yMin: z.number().finite(),
  yMax: z.number().finite(),
  /** Optional sloped/uneven ground polyline in world coordinates. */
  surface: SurfacePolylineSchema.optional(),
});

export type ZoneConfig = z.infer<typeof ZoneSchema>;

export const DepthLayerSchema = z.enum(['background', 'midground', 'foreground']);
export type DepthLayer = z.infer<typeof DepthLayerSchema>;

export const EnvironmentSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  category: z.enum(['outdoor', 'interior', 'stage']),
  groundY: z.number().finite(),
  surface: SurfacePolylineSchema.optional(),
  zones: z.record(z.string(), ZoneSchema),
  cameraBounds: z.object({
    minX: z.number().finite(),
    maxX: z.number().finite(),
    minY: z.number().finite(),
    maxY: z.number().finite(),
    minZoom: z.number().positive(),
    maxZoom: z.number().positive(),
  }),
  lighting: z.object({
    lightDirectionDeg: z.number().finite(),
    shadowOpacity: z.number().min(0).max(1),
  }),
});

export type EnvironmentConfig = z.infer<typeof EnvironmentSchema>;

export const CanvasConfigSchema = z.object({
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  fps: z.number().int().positive(),
});

export type CanvasConfig = z.infer<typeof CanvasConfigSchema>;

export const WorldBibleSchema = z.object({
  id: z.string().min(1),
  version: z.string().min(1),
  canvas: CanvasConfigSchema,
  shortsCanvas: CanvasConfigSchema,
  coordinateSystem: z.object({
    origin: z.literal('top-left'),
    xDirection: z.literal('right'),
    yDirection: z.literal('down'),
  }),
  depthLayers: z.array(DepthLayerSchema).min(1),
  scaleRatios: z.object({
    /** Canonical pixel height of an adult standing at scale = 1 on 1080p canvas. */
    adultHeightPx: z.number().positive(),
    /** Canonical pixel height of a teen/student standing at scale = 1. */
    studentHeightPx: z.number().positive(),
  }),
  environments: z.record(z.string(), EnvironmentSchema),
});

export type WorldBible = z.infer<typeof WorldBibleSchema>;
