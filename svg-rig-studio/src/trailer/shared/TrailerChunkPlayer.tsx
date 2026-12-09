import { useEffect, useState, type ComponentType } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { TRAILER_FPS } from './trailer.constants';

export interface TrailerSceneProps {
  frame: number;
  fps?: number;
}

interface TrailerChunkPlayerProps {
  title: string;
  durationFrames: number;
  fps?: number;
  SceneComponent: ComponentType<TrailerSceneProps>;
}

/**
 * Reusable interactive online preview player for trailer chunks (Vite `npm run dev`).
 * Drives frame-accurate playback at 30fps without rendering MP4s.
 */
export function TrailerChunkPlayer({
  title,
  durationFrames,
  fps = TRAILER_FPS,
  SceneComponent,
}: TrailerChunkPlayerProps) {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    const startTime = performance.now();
    const startFrame = frame >= durationFrames - 1 ? 0 : frame;

    const tick = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      const nextFrame = startFrame + Math.floor(elapsedSec * fps);
      if (nextFrame >= durationFrames - 1) {
        setFrame(durationFrames - 1);
        setPlaying(false);
        return;
      }
      setFrame(nextFrame);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, fps, durationFrames]);

  const timeSec = (frame / fps).toFixed(2);
  const totalSec = (durationFrames / fps).toFixed(2);

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div>
          <h2 className="text-sm font-bold text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500">
            Frame {frame} / {durationFrames - 1} · {timeSec}s / {totalSec}s @ {fps}fps
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (frame >= durationFrames - 1) setFrame(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setFrame(0);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <SceneComponent frame={frame} fps={fps} />

      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs">
        <span className="text-xs font-semibold text-slate-500">Scrub</span>
        <input
          type="range"
          min={0}
          max={durationFrames - 1}
          value={frame}
          onChange={(e) => {
            setPlaying(false);
            setFrame(Number(e.target.value));
          }}
          className="h-2 flex-1 cursor-pointer accent-blue-600"
        />
      </div>
    </div>
  );
}
