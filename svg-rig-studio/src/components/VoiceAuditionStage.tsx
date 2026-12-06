import { useEffect, useState } from 'react';

export interface AuditionLine {
  index: number;
  text: string;
  variantA: string;
  variantB: string;
}

export interface AuditionCharacter {
  id: string;
  name: string;
  role: string;
  variantALabel: string;
  variantBLabel: string;
  lines: AuditionLine[];
}

export interface AuditionManifest {
  generatedAt: string;
  model: string;
  characters: AuditionCharacter[];
}

export interface Ep01CharacterManifest {
  generatedAt: string;
  character: string;
  reference: string;
  lines: Array<{
    index: number;
    text: string;
    audio: string;
  }>;
}

export function VoiceAuditionStage() {
  const [manifest, setManifest] = useState<AuditionManifest | null>(null);
  const [aaravEp01, setAaravEp01] = useState<Ep01CharacterManifest | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string>('aarav');

  useEffect(() => {
    let cancelled = false;
    fetch('/audio/auditions/manifest.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<AuditionManifest>;
      })
      .then((data) => {
        if (!cancelled) {
          setManifest(data);
          if (data.characters.length > 0) {
            setSelectedId(data.characters[0].id);
          }
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load manifest');
        }
      });

    fetch('/audio/ep01/aarav/manifest.json')
      .then((res) => (res.ok ? (res.json() as Promise<Ep01CharacterManifest>) : null))
      .then((data) => {
        if (!cancelled && data) {
          setAaravEp01(data);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
        Could not load audition manifest: {error}
      </div>
    );
  }

  if (!manifest) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
        Loading voice auditions...
      </div>
    );
  }

  const activeChar =
    manifest.characters.find((c) => c.id === selectedId) ?? manifest.characters[0];

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <aside className="w-full shrink-0 lg:w-72">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Characters ({manifest.characters.length})
            </h2>
            <p className="text-xs text-slate-500">
              Model: {manifest.model}
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            {manifest.characters.map((char) => {
              const isActive = char.id === activeChar?.id;
              return (
                <button
                  key={char.id}
                  onClick={() => setSelectedId(char.id)}
                  className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left transition cursor-pointer ${
                    isActive
                      ? 'border-blue-600 bg-blue-50 text-blue-950'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{char.name}</span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 border border-slate-200">
                      {char.lines.length} {char.lines.length === 1 ? 'line' : 'lines'}
                    </span>
                  </div>
                  <span className="mt-0.5 text-[11px] text-slate-500 line-clamp-1">
                    {char.role}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {activeChar && (
        <section className="flex-1 min-w-0 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-base font-semibold text-slate-900">
              {activeChar.name}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">{activeChar.role}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-blue-200 bg-blue-50/60 px-3 py-2 text-xs text-blue-900">
                <span className="font-semibold">Variant A:</span> {activeChar.variantALabel}
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-xs text-emerald-900">
                <span className="font-semibold">Variant B:</span> {activeChar.variantBLabel}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {activeChar.lines.map((line) => (
              <div
                key={line.index}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="mb-3 flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-100 px-1.5 text-[11px] font-semibold text-slate-600">
                    {line.index}
                  </span>
                  <p className="text-sm font-medium text-slate-900 leading-relaxed">
                    {line.text}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                    <div className="mb-1.5 text-[11px] font-semibold text-blue-700">
                      Variant A — {activeChar.variantALabel}
                    </div>
                    <audio
                      controls
                      preload="none"
                      src={line.variantA}
                      className="h-9 w-full"
                    />
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                    <div className="mb-1.5 text-[11px] font-semibold text-emerald-700">
                      Variant B — {activeChar.variantBLabel}
                    </div>
                    <audio
                      controls
                      preload="none"
                      src={line.variantB}
                      className="h-9 w-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {activeChar.id === 'aarav' && aaravEp01 && (
            <div className="space-y-3 pt-4 border-t border-slate-200">
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
                <h3 className="text-sm font-semibold text-indigo-950">
                  {aaravEp01.character} — Episode 1 Custom Voice ({aaravEp01.lines.length} lines)
                </h3>
                <p className="mt-0.5 text-xs text-indigo-700">
                  Reference: {aaravEp01.reference}
                </p>
              </div>
              {aaravEp01.lines.map((line) => (
                <div
                  key={line.index}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
                >
                  <div className="mb-2.5 flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-100 px-1.5 text-[11px] font-semibold text-indigo-700">
                      {line.index}
                    </span>
                    <p className="text-sm font-medium text-slate-900 leading-relaxed">
                      {line.text}
                    </p>
                  </div>
                  <audio controls preload="none" src={line.audio} className="h-9 w-full" />
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
