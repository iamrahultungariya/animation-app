import { getAsset } from './asset-registry';
import type { Point2D } from '../world/world.schema';

export interface AnchorPlacementInput {
  assetId: string;
  /** Defaults to the asset's primaryContactAnchor (e.g. 'feet' or 'wheels'). */
  anchorName?: string;
  /** Desired world X where the anchor should sit. */
  worldX: number;
  /** Desired world Y where the anchor should sit (e.g. groundY). */
  worldY: number;
  scale?: number;
}

export interface ResolvedTransform {
  /** Top-left X in world coordinates for rendering the SVG box. */
  svgX: number;
  /** Top-left Y in world coordinates for rendering the SVG box. */
  svgY: number;
  scale: number;
  /** World-space bounding box of the rendered asset. */
  bounds: {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
  };
  anchorWorld: Point2D;
}

/**
 * Given a desired world position for an asset's anchor (e.g. feet at groundY),
 * returns the exact top-left SVG placement and world bounding box.
 */
export function resolveTransformFromAnchor(input: AnchorPlacementInput): ResolvedTransform {
  const asset = getAsset(input.assetId);
  const scale = input.scale ?? 1;
  const anchorKey = input.anchorName ?? asset.primaryContactAnchor;
  const anchorLocal = asset.anchors[anchorKey];

  if (!anchorLocal) {
    throw new Error(`Anchor "${anchorKey}" not found on asset "${input.assetId}".`);
  }

  const [ax, ay] = anchorLocal;
  const offsetX = (ax - asset.viewBoxOrigin.x) * scale;
  const offsetY = (ay - asset.viewBoxOrigin.y) * scale;

  const svgX = input.worldX - offsetX;
  const svgY = input.worldY - offsetY;
  const width = asset.dimensions.width * scale;
  const height = asset.dimensions.height * scale;

  return {
    svgX,
    svgY,
    scale,
    bounds: {
      left: svgX,
      top: svgY,
      right: svgX + width,
      bottom: svgY + height,
      width,
      height,
    },
    anchorWorld: { x: input.worldX, y: input.worldY },
  };
}

/**
 * Reverse lookup: given an asset's top-left SVG position and scale,
 * returns where its anchor (e.g. feet or wheels) sits in world coordinates.
 */
export function getWorldAnchorPosition(params: {
  assetId: string;
  anchorName?: string;
  svgX: number;
  svgY: number;
  scale?: number;
}): Point2D {
  const asset = getAsset(params.assetId);
  const scale = params.scale ?? 1;
  const anchorKey = params.anchorName ?? asset.primaryContactAnchor;
  const anchorLocal = asset.anchors[anchorKey];

  if (!anchorLocal) {
    throw new Error(`Anchor "${anchorKey}" not found on asset "${params.assetId}".`);
  }

  const [ax, ay] = anchorLocal;
  return {
    x: params.svgX + (ax - asset.viewBoxOrigin.x) * scale,
    y: params.svgY + (ay - asset.viewBoxOrigin.y) * scale,
  };
}
