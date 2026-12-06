import { useEffect, useState } from 'react';
import { Check, Copy, Pause, Play } from 'lucide-react';
import {
  AutoRickshawLayer,
  CarVehicleLayer,
  ParkedCyclesRackLayer,
  RoadColonyStreet,
  RoadSchoolApproach,
  SchoolBusYellowLayer,
  ScooterActivaLayer,
} from './scenery/RoadsAndVehicles';
import { SharedKitPhaseAShowcaseSvg } from './scenery/SharedSceneProps';
import { SkyAndTreesShowcaseSvg, type SceneryLighting } from './scenery/SkyAndTrees';
import { RoomBedroom } from './sets/house/RoomBedroom';
import { RoomEntryHall } from './sets/house/RoomEntryHall';
import { RoomKitchen } from './sets/house/RoomKitchen';
import { RoomLiving } from './sets/house/RoomLiving';
import { Class10B } from './sets/school/Class10B';
import { SchoolAssembly } from './sets/school/SchoolAssembly';
import { SchoolGateCycleStand } from './sets/school/SchoolGateCycleStand';

type EnvSceneId =
  | 'shared_phase_a'
  | 'colony_street'
  | 'school_approach'
  | 'sky_trees'
  | 'vehicles_kit'
  | 'house_bedroom'
  | 'house_kitchen'
  | 'house_living'
  | 'house_entry'
  | 'school_class10b'
  | 'school_assembly'
  | 'school_gate';

const ENV_ITEMS: Array<{ id: EnvSceneId; label: string; group: string; badge: string }> = [
  { id: 'shared_phase_a', label: 'Shared Kit: Fan, Desk, Students', group: 'Outdoor Scenery (New)', badge: 'Phase A' },
  { id: 'colony_street', label: 'Colony Street & Traffic', group: 'Outdoor Scenery (New)', badge: '1920x1080' },
  { id: 'school_approach', label: 'School Approach & Bus', group: 'Outdoor Scenery (New)', badge: '1920x1080' },
  { id: 'sky_trees', label: 'Sky, Gulmohar & Neem Kit', group: 'Outdoor Scenery (New)', badge: 'Modular Kit' },
  { id: 'vehicles_kit', label: 'Vehicles & Cycles Kit', group: 'Outdoor Scenery (New)', badge: 'Vehicles' },
  { id: 'house_bedroom', label: 'Verma House: Bedroom', group: 'Interior Sets', badge: '2.5D Room' },
  { id: 'house_kitchen', label: 'Verma House: Kitchen', group: 'Interior Sets', badge: '2.5D Room' },
  { id: 'house_living', label: 'Verma House: Living Room', group: 'Interior Sets', badge: '2.5D Room' },
  { id: 'house_entry', label: 'Verma House: Entry Hall', group: 'Interior Sets', badge: '2.5D Room' },
  { id: 'school_class10b', label: 'School: Class 10-B', group: 'School Sets', badge: 'Starter Set' },
  { id: 'school_assembly', label: 'School: Assembly Ground', group: 'School Sets', badge: 'Starter Set' },
  { id: 'school_gate', label: 'School: Gate & Cycle Stand', group: 'School Sets', badge: 'Starter Set' },
];

const LIGHTING_OPTIONS: Array<{ id: SceneryLighting; label: string }> = [
  { id: 'morning', label: 'Morning' },
  { id: 'day', label: 'Day' },
  { id: 'evening', label: 'Evening' },
  { id: 'night', label: 'Night' },
];

function VehiclesShowcaseSvg({ wheelAngle }: { wheelAngle: number }) {
  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Vehicles and Cycles Kit">
      <rect x="0" y="0" width="1920" height="1080" fill="#F8FAFC" />
      <rect x="0" y="470" width="1920" height="45" fill="#CBD5E1" stroke="#1C1514" strokeWidth="3.5" />
      <rect x="0" y="910" width="1920" height="170" fill="#475569" stroke="#1C1514" strokeWidth="4" />

      <CarVehicleLayer x={80} y={245} scale={1.35} variant="hatchback" color="#EF4444" wheelAngle={wheelAngle} />
      <CarVehicleLayer x={640} y={245} scale={1.35} variant="sedan" color="#3B82F6" wheelAngle={wheelAngle} />
      <AutoRickshawLayer x={1220} y={205} scale={1.32} wheelAngle={wheelAngle} />
      <ScooterActivaLayer x={1600} y={285} scale={1.32} color="#FDE047" wheelAngle={wheelAngle} facing="left" />

      <SchoolBusYellowLayer x={90} y={625} scale={1.38} wheelAngle={wheelAngle} />
      <ParkedCyclesRackLayer x={1020} y={660} scale={1.65} />
    </svg>
  );
}

export function EnvironmentStage() {
  const [sceneId, setSceneId] = useState<EnvSceneId>('colony_street');
  const [lighting, setLighting] = useState<SceneryLighting>('morning');
  const [animating, setAnimating] = useState(true);
  const [tickSec, setTickSec] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!animating) return;
    let raf = 0;
    const start = performance.now();
    const base = tickSec;
    const step = (now: number) => {
      setTickSec(base + (now - start) / 1000);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animating]);

  const activeMeta = ENV_ITEMS.find((item) => item.id === sceneId) ?? ENV_ITEMS[0];
  const cloudOffset = tickSec * 36;
  const wheelAngle = (tickSec * 240) % 360;
  const trafficOffset = tickSec * 160;
  const swayDeg = Math.sin(tickSec * 1.8) * 1.6;
  const fanAngle = (tickSec * 300) % 360;

  const houseLighting: 'day' | 'evening' | 'night' =
    lighting === 'morning' ? 'day' : lighting;
  const schoolLighting: 'day' | 'evening' =
    lighting === 'evening' || lighting === 'night' ? 'evening' : 'day';

  const handleCopy = async () => {
    const svg = document.querySelector('#env-stage-canvas svg');
    if (!svg) return;
    await navigator.clipboard.writeText(svg.outerHTML);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 lg:flex-row">
      {/* Main 16:9 Stage */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-slate-900">{activeMeta.label}</h2>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                  {activeMeta.badge}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Modular 1920x1080 SVG environment kit matching `#1C1514` bold cartoon character style
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAnimating((v: boolean) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {animating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {animating ? 'Pause Motion' : 'Play Motion'}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy SVG'}
              </button>
            </div>
          </div>

          <div id="env-stage-canvas" className="bg-dot-grid flex items-center justify-center p-4">
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-inner">
              {sceneId === 'shared_phase_a' && (
                <SharedKitPhaseAShowcaseSvg fanAngle={fanAngle} isSpinning={animating} />
              )}
              {sceneId === 'colony_street' && (
                <RoadColonyStreet
                  lighting={lighting}
                  cloudOffset={cloudOffset}
                  wheelAngle={wheelAngle}
                  trafficOffset={trafficOffset}
                  swayDeg={swayDeg}
                />
              )}
              {sceneId === 'school_approach' && (
                <RoadSchoolApproach
                  lighting={lighting}
                  cloudOffset={cloudOffset}
                  wheelAngle={wheelAngle}
                  trafficOffset={trafficOffset}
                  swayDeg={swayDeg}
                />
              )}
              {sceneId === 'sky_trees' && (
                <SkyAndTreesShowcaseSvg
                  lighting={lighting}
                  cloudOffset={cloudOffset}
                  swayDeg={swayDeg}
                />
              )}
              {sceneId === 'vehicles_kit' && <VehiclesShowcaseSvg wheelAngle={wheelAngle} />}
              {sceneId === 'house_bedroom' && (
                <RoomBedroom lighting={houseLighting} showMissingSock />
              )}
              {sceneId === 'house_kitchen' && (
                <RoomKitchen lighting={houseLighting} cookerSteam />
              )}
              {sceneId === 'house_living' && (
                <RoomLiving lighting={houseLighting} fanAngle={fanAngle} isFanSpinning={animating} />
              )}
              {sceneId === 'house_entry' && (
                <RoomEntryHall lighting={houseLighting} doorOpen={0.45} sockInShoe />
              )}
              {sceneId === 'school_class10b' && (
                <Class10B lighting={schoolLighting} fanAngle={fanAngle} isFanSpinning={animating} />
              )}
              {sceneId === 'school_assembly' && (
                <SchoolAssembly lighting={schoolLighting} swayDeg={swayDeg} />
              )}
              {sceneId === 'school_gate' && (
                <SchoolGateCycleStand lighting={schoolLighting} swayDeg={swayDeg} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Control Panel */}
      <aside className="w-full shrink-0 space-y-5 lg:w-80">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Time / Lighting
          </h3>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {LIGHTING_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLighting(opt.id)}
                className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                  lighting === opt.id
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Environment Assets
          </h3>
          <div className="mt-3 space-y-4">
            {['Outdoor Scenery (New)', 'Interior Sets', 'School Sets'].map((groupName) => (
              <div key={groupName}>
                <p className="mb-1.5 text-[11px] font-semibold text-slate-400 uppercase">{groupName}</p>
                <div className="space-y-1.5">
                  {ENV_ITEMS.filter((item) => item.group === groupName).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSceneId(item.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                        sceneId === item.id
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
