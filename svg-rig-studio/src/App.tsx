import { useState } from 'react';
import { ControlSidebar } from './components/ControlSidebar';
import { EnvironmentStage } from './components/EnvironmentStage';
import { RigStage } from './components/RigStage';
import { SantaChaseShortsPlayer } from './components/SantaChaseShortsPlayer';
import { ShortsPlayer } from './components/ShortsPlayer';
import { VoiceAuditionStage } from './components/VoiceAuditionStage';
import { Chunk01Scene } from './trailer/chunk-01/Chunk01Scene';
import { TrailerChunkPlayer } from './trailer/shared/TrailerChunkPlayer';
import { CHUNK_DURATION_FRAMES, TRAILER_FPS } from './trailer/shared/trailer.constants';

export default function App() {
  const [tab, setTab] = useState<'short04' | 'trailer' | 'shorts' | 'rig' | 'env' | 'auditions'>('short04');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div>
            <h1 className="text-base font-semibold tracking-tight text-slate-900">
              SVG Rig Studio
            </h1>
            <p className="text-xs text-slate-500">
              YouTube Shorts Animator &amp; Reusable Character Rig Viewer
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTab('short04')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'short04'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Short 04 (Santa 15s)
            </button>
            <button
              onClick={() => setTab('trailer')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'trailer'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Trailer Chunk 01 (10s)
            </button>
            <button
              onClick={() => setTab('shorts')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'shorts'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Shorts Video (6.3s)
            </button>
            <button
              onClick={() => setTab('rig')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'rig'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Rig Studio
            </button>
            <button
              onClick={() => setTab('env')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'env'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Environment Kit
            </button>
            <button
              onClick={() => setTab('auditions')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'auditions'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Voice Auditions
            </button>
          </div>
        </div>
      </header>

      {tab === 'short04' ? (
        <main className="mx-auto flex max-w-5xl flex-col items-center px-4 py-6 sm:px-6">
          <SantaChaseShortsPlayer />
        </main>
      ) : tab === 'trailer' ? (
        <main className="mx-auto flex max-w-6xl flex-col items-center px-4 py-6 sm:px-6">
          <TrailerChunkPlayer
            title="First Crush — Season 1 Trailer · Chunk 01 (0:00 – 0:10)"
            durationFrames={CHUNK_DURATION_FRAMES}
            fps={TRAILER_FPS}
            SceneComponent={Chunk01Scene}
          />
        </main>
      ) : tab === 'shorts' ? (
        <main className="mx-auto flex max-w-5xl flex-col items-center px-4 py-6 sm:px-6">
          <ShortsPlayer />
        </main>
      ) : tab === 'rig' ? (
        <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row">
          <div className="flex-1 min-w-0">
            <RigStage />
          </div>
          <ControlSidebar />
        </main>
      ) : tab === 'env' ? (
        <main className="mx-auto flex max-w-7xl flex-col px-4 py-6 sm:px-6">
          <EnvironmentStage />
        </main>
      ) : (
        <main className="mx-auto flex max-w-7xl flex-col px-4 py-6 sm:px-6">
          <VoiceAuditionStage />
        </main>
      )}
    </div>
  );
}
