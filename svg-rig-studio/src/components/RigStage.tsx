import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CARTOON_RIG } from '../data/boyRigs';
import { useRigStore } from '../store/useRigStore';
import { BoyRigSvg } from './BoyRigSvg';

export function RigStage() {
  const [copied, setCopied] = useState(false);
  const { viewAngle, preset } = useRigStore();
  const resolvedView = viewAngle === 'auto' ? (preset === 'walk' ? 'side' : 'front') : viewAngle;
  const svgDomId = 'rig-svg-cartoon';

  const handleCopy = async () => {
    const el = document.getElementById(svgDomId);
    if (!el) return;
    await navigator.clipboard.writeText(el.outerHTML);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-slate-900">{CARTOON_RIG.label}</h2>
              <span
                className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${CARTOON_RIG.badgeColor}`}
              >
                {resolvedView === 'side' ? 'Side View' : 'Front View'}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">{CARTOON_RIG.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? 'Copied' : 'Copy SVG'}
          </button>
        </div>

        <div className="bg-dot-grid flex min-h-[480px] flex-1 items-center justify-center p-6">
          <BoyRigSvg svgId={svgDomId} className="h-[460px] w-auto" />
        </div>
      </div>
    </div>
  );
}
