import type { ReactNode } from 'react';
import { TRAILER_HEIGHT, TRAILER_WIDTH, clamp } from './trailer.constants';

export interface TrailerCue {
  speaker?: string;
  text: string;
  kind: 'vo' | 'dialogue' | 'sfx';
}

export interface TrailerStageChromeProps {
  /** Camera zoom scale (>= 1) */
  cameraScale?: number;
  /** Target point X in 1920x1080 scene space to center camera on */
  focusX?: number;
  /** Target point Y in 1920x1080 scene space to center camera on */
  focusY?: number;
  /** Optional micro-shake offset X in 1920x1080 units */
  shakeX?: number;
  /** Optional micro-shake offset Y in 1920x1080 units */
  shakeY?: number;
  children: ReactNode;
}

/**
 * Reusable 1920x1080 16:9 stage wrapper for all First Crush trailer chunks.
 * Uses clamped `focusX`/`focusY` camera transforms so zooming never exposes black borders.
 */
export function TrailerStageChrome({
  cameraScale = 1,
  focusX = TRAILER_WIDTH / 2,
  focusY = TRAILER_HEIGHT / 2,
  shakeX = 0,
  shakeY = 0,
  children,
}: TrailerStageChromeProps) {
  const s = Math.max(1, cameraScale);
  const rawTx = TRAILER_WIDTH / 2 - focusX * s;
  const rawTy = TRAILER_HEIGHT / 2 - focusY * s;
  const tx = clamp(rawTx, TRAILER_WIDTH * (1 - s), 0) + shakeX;
  const ty = clamp(rawTy, TRAILER_HEIGHT * (1 - s), 0) + shakeY;

  const txPct = (tx / TRAILER_WIDTH) * 100;
  const tyPct = (ty / TRAILER_HEIGHT) * 100;

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-950 shadow-lg"
      style={{ aspectRatio: `${TRAILER_WIDTH} / ${TRAILER_HEIGHT}` }}
    >
      <div
        className="h-full w-full origin-top-left will-change-transform"
        style={{
          transform: `translate(${txPct}%, ${tyPct}%) scale(${s})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
