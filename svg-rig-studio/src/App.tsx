import { ControlSidebar } from './components/ControlSidebar';
import { RigStage } from './components/RigStage';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div>
            <h1 className="text-base font-semibold tracking-tight text-slate-900">
              SVG Rig Studio
            </h1>
            <p className="text-xs text-slate-500">
              Minimal Light-Theme Reusable Character Viewer &amp; GSAP Motion Tester
            </p>
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            React 19 + Tailwind v4 + GSAP
          </span>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row">
        <div className="flex-1 min-w-0">
          <RigStage />
        </div>
        <ControlSidebar />
      </main>
    </div>
  );
}
