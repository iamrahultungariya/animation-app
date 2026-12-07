import { Crosshair, Eye, EyeOff, Layers, MessageSquare, Move, Play, RotateCcw, Smile, Sparkles, User, Users } from 'lucide-react';
import { CHARACTER_REGISTRY } from '../data/characterRigs';
import type { CharacterId, ExpressionId } from '../data/rigContracts';
import {
  useRigStore,
  type MotionPreset,
  type RigPartKey,
  type RigViewAngle,
} from '../store/useRigStore';

const CHARACTERS: { id: CharacterId; label: string }[] = [
  { id: 'boy', label: 'Boy' },
  { id: 'girl', label: 'Girl' },
  { id: 'mom', label: 'Mom' },
  { id: 'dad', label: 'Papa' },
  { id: 'teacher', label: 'Sir' },
];

const EXPRESSIONS: ExpressionId[] = [
  'neutral',
  'happy',
  'sad',
  'angry',
  'shocked',
  'scared',
  'smirk',
  'tired',
];

const VIEWS: { id: RigViewAngle; label: string }[] = [
  { id: 'auto', label: 'Auto (Walk=Side)' },
  { id: 'front', label: 'Front View' },
  { id: 'side', label: 'Side View' },
];

const PRESETS: { id: MotionPreset; label: string }[] = [
  { id: 'static', label: 'Static' },
  { id: 'idle', label: 'Idle' },
  { id: 'wave', label: 'Wave' },
  { id: 'walk', label: 'Walk' },
  { id: 'sit', label: 'Sit' },
];

const PARTS: { key: RigPartKey; label: string; idSuffix: string }[] = [
  { key: 'head', label: 'Head', idSuffix: 'part-head' },
  { key: 'body', label: 'Body', idSuffix: 'part-body' },
  { key: 'armLeft', label: 'Left Arm', idSuffix: 'part-arm-left' },
  { key: 'armRight', label: 'Right Arm', idSuffix: 'part-arm-right' },
  { key: 'legs', label: 'Legs', idSuffix: 'part-legs' },
];

export function ControlSidebar() {
  const {
    characterId,
    expression,
    outfit,
    variant,
    talking,
    viewAngle,
    preset,
    exploded,
    showPivots,
    headOffset,
    visibleParts,
    setCharacterId,
    setExpression,
    setOutfit,
    setVariant,
    toggleTalking,
    setViewAngle,
    setPreset,
    toggleExploded,
    togglePivots,
    setHeadOffset,
    resetHeadOffset,
    togglePart,
    resetParts,
  } = useRigStore();

  const availableOutfits = CHARACTER_REGISTRY[characterId].outfits;
  const availableVariants =
    characterId === 'boy' ? ['aarav', 'rohan'] : characterId === 'girl' ? ['ananya', 'riya'] : [];

  return (
    <aside className="w-full lg:w-80 shrink-0 space-y-4">
      {/* Character & Outfit Selector */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5 text-blue-600" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Character Rig
          </h3>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {CHARACTERS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCharacterId(c.id)}
              className={`rounded-xl border px-2 py-2 text-xs font-medium transition cursor-pointer ${
                characterId === c.id
                  ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        {availableVariants.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {availableVariants.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVariant(v)}
                className={`rounded-lg border px-2 py-1 text-[11px] font-medium capitalize transition cursor-pointer ${
                  variant === v
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        )}
        {availableOutfits.length > 1 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {availableOutfits.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => setOutfit(o)}
                className={`rounded-lg border px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                  outfit === o
                    ? 'border-slate-800 bg-slate-800 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Facial Expression & Lip-Sync Selector */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Smile className="h-3.5 w-3.5 text-blue-600" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Expression
            </h3>
          </div>
          <button
            type="button"
            onClick={toggleTalking}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
              talking
                ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <MessageSquare className="h-3 w-3" />
            {talking ? 'Talking On' : 'Talk'}
          </button>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {EXPRESSIONS.map((exp) => (
            <button
              key={exp}
              type="button"
              onClick={() => setExpression(exp)}
              className={`rounded-lg border px-1.5 py-1.5 text-[11px] font-medium capitalize transition cursor-pointer ${
                expression === exp
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {exp}
            </button>
          ))}
        </div>
      </section>

      {/* Camera / Rig View Angle */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-1.5">
          <User className="h-3.5 w-3.5 text-blue-600" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Rig View Angle
          </h3>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setViewAngle(v.id)}
              className={`rounded-xl border px-2 py-2 text-[11px] font-medium transition cursor-pointer ${
                viewAngle === v.id
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </section>

      {/* GSAP Motion Presets */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-1.5">
          <Play className="h-3.5 w-3.5 text-blue-600" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            GSAP Motion Presets
          </h3>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPreset(p.id)}
              className={`rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                preset === p.id
                  ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </section>

      {/* Head Position (X / Y px) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Move className="h-3.5 w-3.5 text-blue-600" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Head Position (px)
            </h3>
          </div>
          <button
            type="button"
            onClick={resetHeadOffset}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Center
          </button>
        </div>

        <div className="mt-3 space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-medium text-slate-700">X Axis</span>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min={-80}
                  max={80}
                  value={headOffset.x}
                  onChange={(e) => setHeadOffset('x', Number(e.target.value) || 0)}
                  className="w-14 rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-right text-xs font-mono text-slate-800"
                />
                <span className="text-[11px] text-slate-400">px</span>
              </div>
            </div>
            <input
              type="range"
              min={-80}
              max={80}
              step={1}
              value={headOffset.x}
              onChange={(e) => setHeadOffset('x', Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-medium text-slate-700">Y Axis</span>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min={-80}
                  max={80}
                  value={headOffset.y}
                  onChange={(e) => setHeadOffset('y', Number(e.target.value) || 0)}
                  className="w-14 rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-right text-xs font-mono text-slate-800"
                />
                <span className="text-[11px] text-slate-400">px</span>
              </div>
            </div>
            <input
              type="range"
              min={-80}
              max={80}
              step={1}
              value={headOffset.y}
              onChange={(e) => setHeadOffset('y', Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* Part Separator & Inspector */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-blue-600" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Part Separator
            </h3>
          </div>
          <button
            type="button"
            onClick={resetParts}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={toggleExploded}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
              exploded
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {exploded ? 'Exploded: ON' : 'Explode Parts'}
          </button>
          <button
            type="button"
            onClick={togglePivots}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
              showPivots
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Crosshair className="h-3.5 w-3.5" />
            Pivots
          </button>
        </div>

        <div className="mt-3 space-y-1.5">
          {PARTS.map((part) => {
            const active = visibleParts[part.key];
            return (
              <button
                key={part.key}
                type="button"
                onClick={() => togglePart(part.key)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs transition cursor-pointer ${
                  active
                    ? 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    : 'border-slate-100 bg-white text-slate-400'
                }`}
              >
                <span className="font-medium">{part.label}</span>
                <span className="flex items-center gap-2">
                  <code className="text-[10px] text-slate-400">#{part.idSuffix}</code>
                  {active ? (
                    <Eye className="h-3.5 w-3.5 text-blue-600" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
