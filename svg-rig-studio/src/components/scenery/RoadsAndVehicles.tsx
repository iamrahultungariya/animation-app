import type { ReactNode } from 'react';
import {
  BushesAndHedgesLayer,
  GulmoharPetalCluster,
  GulmoharTreeLayer,
  NeemAshokaTreeLayer,
  PottedBalconyPlantsLayer,
  SkyBackdropLayer,
  type SceneryLighting,
} from './SkyAndTrees';

const INK = '#1C1514';

function Wheel({ cx, cy, r = 28, angle = 0 }: { cx: number; cy: number; r?: number; angle?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r={r} fill="#1E293B" stroke={INK} strokeWidth="4" />
      <circle cx="0" cy="0" r={r * 0.62} fill="#E2E8F0" stroke={INK} strokeWidth="3" />
      <g transform={`rotate(${angle})`}>
        <line x1={-r * 0.52} y1="0" x2={r * 0.52} y2="0" stroke="#64748B" strokeWidth="3" />
        <line x1="0" y1={-r * 0.52} x2="0" y2={r * 0.52} stroke="#64748B" strokeWidth="3" />
        <circle cx="0" cy="0" r={r * 0.22} fill="#475569" stroke={INK} strokeWidth="2.5" />
      </g>
    </g>
  );
}

/**
 * Side-view Indian Car (`360x145` local box, wheels rest at `y=138`).
 */
export function CarVehicleLayer({
  x = 0,
  y = 0,
  scale = 1,
  variant = 'hatchback',
  color = '#EF4444',
  wheelAngle = 0,
  facing = 'right',
  hasDriver = true,
}: {
  x?: number;
  y?: number;
  scale?: number;
  variant?: 'sedan' | 'hatchback';
  color?: string;
  wheelAngle?: number;
  facing?: 'right' | 'left';
  hasDriver?: boolean;
}) {
  const w = 360;
  const isSedan = variant === 'sedan';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={facing === 'left' ? `translate(${w}, 0) scale(-1, 1)` : undefined}>
        {/* Ground Shadow */}
        <ellipse cx="180" cy="138" rx="158" ry="12" fill="#0F172A" opacity="0.22" />

        {/* Car Body Silhouette */}
        {isSedan ? (
          <path
            d="M24 110 L26 76 Q32 62 56 60 L102 22 Q132 14 218 16 Q254 20 278 58 L328 66 Q344 74 344 108 L330 116 L32 116 Z"
            fill={color}
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M34 110 L36 68 Q46 26 98 20 L206 18 Q248 22 278 58 L328 66 Q342 74 342 108 L328 116 L44 116 Z"
            fill={color}
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
        )}

        {/* Windows */}
        <path
          d={
            isSedan
              ? 'M82 58 L112 27 L166 27 L166 58 Z'
              : 'M72 58 L98 28 L160 28 L160 58 Z'
          }
          fill="#BAE6FD"
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M178 27 L218 28 Q242 30 262 58 L178 58 Z"
          fill="#BAE6FD"
          stroke={INK}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {hasDriver && (
          <g opacity="0.9">
            {/* Driver Head, Torso & Steering Wheel */}
            <circle cx="204" cy="41" r="8.5" fill="#FCD5B5" stroke={INK} strokeWidth="2.2" />
            <path d="M196 39 Q204 30 212 39 Z" fill="#1E293B" />
            <path d="M192 58 Q195 49 212 50 L216 58 Z" fill="#334155" stroke={INK} strokeWidth="2" />
            <line x1="226" y1="58" x2="236" y2="46" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          </g>
        )}
        {/* Glass Glare */}
        <line x1="108" y1="32" x2="94" y2="54" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        <line x1="198" y1="32" x2="186" y2="54" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

        {/* Side Mirror & Door Handles */}
        <rect x="248" y="54" width="18" height="11" rx="4" fill={color} stroke={INK} strokeWidth="2.8" />
        <rect x="132" y="72" width="18" height="6" rx="3" fill="#CBD5E1" stroke={INK} strokeWidth="2" />
        <rect x="208" y="72" width="18" height="6" rx="3" fill="#CBD5E1" stroke={INK} strokeWidth="2" />

        {/* Bumpers, Headlight & Taillight */}
        <rect x="322" y="74" width="20" height="16" rx="5" fill="#FEF08A" stroke={INK} strokeWidth="2.8" />
        <rect x="22" y="74" width="14" height="18" rx="4" fill="#DC2626" stroke={INK} strokeWidth="2.6" />
        <rect x="18" y="102" width="328" height="14" rx="6" fill="#334155" stroke={INK} strokeWidth="3.2" />

        {/* Wheels */}
        <Wheel cx={96} cy={112} r={28} angle={wheelAngle} />
        <Wheel cx={274} cy={112} r={28} angle={wheelAngle} />
      </g>
    </g>
  );
}

/**
 * Classic Indian Yellow-Green Auto Rickshaw (`240x180` local box).
 */
export function AutoRickshawLayer({
  x = 0,
  y = 0,
  scale = 1,
  wheelAngle = 0,
  facing = 'right',
  hasDriver = true,
}: {
  x?: number;
  y?: number;
  scale?: number;
  wheelAngle?: number;
  facing?: 'right' | 'left';
  hasDriver?: boolean;
}) {
  const w = 240;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={facing === 'left' ? `translate(${w}, 0) scale(-1, 1)` : undefined}>
        <ellipse cx="122" cy="172" rx="102" ry="11" fill="#0F172A" opacity="0.22" />

        {/* Black/Yellow Canopy Hood */}
        <path
          d="M28 112 L34 36 Q42 18 110 18 L156 22 L192 66 L194 128 L28 128 Z"
          fill="#1E293B"
          stroke={INK}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        {/* Yellow Roof Band */}
        <path
          d="M36 38 Q48 20 110 20 L156 24 L168 38 Z"
          fill="#FACC15"
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Passenger Cabin Cutout */}
        <path
          d="M52 46 L142 46 L160 92 L52 92 Z"
          fill="#334155"
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Passenger Seat Hint */}
        <rect x="56" y="72" width="38" height="20" rx="4" fill="#92400E" stroke={INK} strokeWidth="2.5" />
        {/* Khaki-Shirt Auto Driver */}
        {hasDriver && (
          <g>
            <circle cx="130" cy="57" r="9.5" fill="#F4BA8F" stroke={INK} strokeWidth="2.4" />
            <path d="M120 55 Q130 44 140 55 Z" fill="#1E293B" />
            <path d="M116 92 L120 69 Q130 66 142 70 L146 92 Z" fill="#CA8A04" stroke={INK} strokeWidth="2.4" />
            <path d="M138 74 L156 80" stroke="#F4BA8F" strokeWidth="6" strokeLinecap="round" />
            <path d="M138 74 L156 80" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}

        {/* Windshield Glass & Stripes */}
        <path d="M156 24 L192 68 L174 72 L148 34 Z" fill="#BAE6FD" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />

        {/* Lower Green & Yellow Body */}
        <path
          d="M26 96 L154 96 L168 72 L208 82 Q220 96 218 142 L26 142 Z"
          fill="#16A34A"
          stroke={INK}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <rect x="26" y="96" width="128" height="22" fill="#FACC15" stroke={INK} strokeWidth="3" />
        {/* Front Mudguard & Headlight */}
        <path d="M178 134 Q202 114 222 134 Z" fill="#FACC15" stroke={INK} strokeWidth="3.2" />
        <circle cx="218" cy="100" r="10" fill="#FEF08A" stroke={INK} strokeWidth="3" />

        {/* Wheels */}
        <Wheel cx={66} cy={146} r={24} angle={wheelAngle} />
        <Wheel cx={196} cy={146} r={24} angle={wheelAngle} />
      </g>
    </g>
  );
}

/**
 * Yellow "GULMOHAR PUBLIC SCHOOL" Bus (`540x215` local box).
 */
export function SchoolBusYellowLayer({
  x = 0,
  y = 0,
  scale = 1,
  wheelAngle = 0,
  facing = 'right',
  hasDriver = true,
}: {
  x?: number;
  y?: number;
  scale?: number;
  wheelAngle?: number;
  facing?: 'right' | 'left';
  hasDriver?: boolean;
}) {
  const w = 540;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={facing === 'left' ? `translate(${w}, 0) scale(-1, 1)` : undefined}>
        <ellipse cx="270" cy="206" rx="242" ry="14" fill="#0F172A" opacity="0.22" />

        {/* Bus Body */}
        <path
          d="M24 166 L24 38 Q24 22 44 22 L456 22 Q486 24 504 72 L516 112 L516 168 Z"
          fill="#FACC15"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />

        {/* Black Safety Stripe */}
        <rect x="26" y="108" width="488" height="18" fill="#1E293B" stroke={INK} strokeWidth="3" />
        <text x="242" y="122" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="800" fontFamily="sans-serif">
          GULMOHAR PUBLIC SCHOOL
        </text>

        {/* Passenger Windows */}
        {[48, 128, 208, 288, 368].map((wx) => (
          <rect
            key={wx}
            x={wx}
            y="42"
            width="64"
            height="54"
            rx="6"
            fill="#BAE6FD"
            stroke={INK}
            strokeWidth="3.5"
          />
        ))}
        {/* Windshield */}
        <path d="M448 38 L484 38 L504 88 L448 88 Z" fill="#7DD3FC" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        {hasDriver && (
          <g opacity="0.9">
            <circle cx="468" cy="58" r="9.5" fill="#F4BA8F" stroke={INK} strokeWidth="2.2" />
            <path d="M458 52 L480 52 L476 46 L460 46 Z" fill="#1E3A8A" stroke={INK} strokeWidth="1.8" />
            <path d="M454 88 L458 68 Q468 65 478 70 L482 88 Z" fill="#475569" stroke={INK} strokeWidth="2.2" />
            <line x1="482" y1="86" x2="492" y2="70" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {/* Amber Roof Beacon & Headlight */}
        <rect x="442" y="12" width="24" height="10" rx="4" fill="#F97316" stroke={INK} strokeWidth="2.5" />
        <rect x="502" y="130" width="16" height="18" rx="4" fill="#FEF08A" stroke={INK} strokeWidth="2.8" />
        <rect x="18" y="158" width="504" height="14" rx="5" fill="#334155" stroke={INK} strokeWidth="3.2" />

        {/* Wheels */}
        <Wheel cx={124} cy={172} r={34} angle={wheelAngle} />
        <Wheel cx={426} cy={172} r={34} angle={wheelAngle} />
      </g>
    </g>
  );
}

/**
 * Side-view Indian Scooter (`175x125` local box).
 */
export function ScooterActivaLayer({
  x = 0,
  y = 0,
  scale = 1,
  color = '#CBD5E1',
  wheelAngle = 0,
  facing = 'right',
}: {
  x?: number;
  y?: number;
  scale?: number;
  color?: string;
  wheelAngle?: number;
  facing?: 'right' | 'left';
}) {
  const w = 175;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={facing === 'left' ? `translate(${w}, 0) scale(-1, 1)` : undefined}>
        <ellipse cx="88" cy="118" rx="68" ry="8" fill="#0F172A" opacity="0.2" />

        {/* Seat */}
        <path d="M36 52 L92 52 Q98 62 90 66 L34 66 Q28 58 36 52 Z" fill="#1E293B" stroke={INK} strokeWidth="3.2" />

        {/* Body & Floorboard */}
        <path
          d="M28 66 L88 66 L104 92 L126 92 L134 42 L148 42 L154 96 L28 96 Z"
          fill={color}
          stroke={INK}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />

        {/* Handlebar & Headlamp */}
        <path d="M126 42 L124 22 L144 22 L152 38 Z" fill={color} stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
        <circle cx="151" cy="30" r="6.5" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
        <line x1="126" y1="26" x2="112" y2="24" stroke={INK} strokeWidth="5" strokeLinecap="round" />

        {/* Wheels */}
        <Wheel cx={46} cy={98} r={19} angle={wheelAngle} />
        <Wheel cx={138} cy={98} r={19} angle={wheelAngle} />
      </g>
    </g>
  );
}

/**
 * Reusable Parked School Cycles Cluster (`460x160` local space) for school gate / stand.
 */
export function ParkedCyclesRackLayer({
  x = 0,
  y = 0,
  scale = 1,
}: {
  x?: number;
  y?: number;
  scale?: number;
}) {
  const frameColors = ['#2563EB', '#DC2626', '#16A34A', '#475569'];

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Metal Rack Stand */}
      <rect x="10" y="138" width="440" height="10" rx="4" fill="#475569" stroke={INK} strokeWidth="3" />
      {frameColors.map((col, idx) => {
        const bx = 26 + idx * 102;
        return (
          <g key={col} transform={`translate(${bx}, 18)`}>
            <circle cx="24" cy="94" r="24" fill="none" stroke={INK} strokeWidth="4.5" />
            <circle cx="96" cy="94" r="24" fill="none" stroke={INK} strokeWidth="4.5" />
            <path
              d="M24 94 L54 94 L80 56 L42 56 Z M54 94 L38 46 M80 56 L96 94"
              fill="none"
              stroke={col}
              strokeWidth="5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <line x1="30" y1="45" x2="46" y2="45" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            <path d="M76 44 L86 44 L90 52" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
}

/* ── Full 1920x1080 Road Environment Sets ─────────────────────────────────────── */

/**
 * Indian Middle-Class Colony Street (`1920x1080`).
 * Houses + compound gates + electric poles + footpath + asphalt road + speed breaker + passing traffic.
 */
export function RoadColonyStreet({
  lighting = 'morning',
  cloudOffset = 0,
  wheelAngle = 0,
  trafficOffset = 0,
  swayDeg = 0,
  children,
}: {
  lighting?: SceneryLighting;
  cloudOffset?: number;
  wheelAngle?: number;
  trafficOffset?: number;
  swayDeg?: number;
  children?: ReactNode;
}) {
  // Near lane (Right-bound, 2 staggered cars)
  const nearCar1X = ((120 + trafficOffset * 1.15) % 2500) - 420;
  const nearCar2X = ((120 + trafficOffset * 1.15 + 1250) % 2500) - 420;
  // Far lane (Left-bound, Auto + staggered Sedan)
  const farAutoX = 2120 - ((trafficOffset * 0.92) % 2450);
  const farCarX = 2120 - (((trafficOffset * 0.92) + 1225) % 2450);
  const petalDriftX = ((trafficOffset * 0.35) % 1920);
  const petalDriftY = Math.sin(trafficOffset * 0.015) * 24;

  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Colony Residential Street">
      <SkyBackdropLayer lighting={lighting} cloudOffset={cloudOffset} horizonY={590} />

      {/* Subtle Distant Birds in Sky */}
      <g fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" opacity="0.55">
        <path d="M510 140 Q522 128 534 140 Q546 128 558 140" />
        <path d="M565 162 Q575 152 585 162 Q595 152 605 162" />
      </g>

      {/* Colony Houses Backdrop with 3D Side Walls & Roof Overhang Shadows */}
      <g>
        {/* Left House (Verma Niwas Style) */}
        <rect x="85" y="278" width="395" height="270" fill="#FEF3C7" stroke={INK} strokeWidth="4.5" />
        <rect x="480" y="278" width="44" height="270" fill="#FDE68A" stroke={INK} strokeWidth="4.5" />
        <rect x="68" y="256" width="474" height="28" rx="6" fill="#B45309" stroke={INK} strokeWidth="4" />
        <rect x="85" y="284" width="439" height="12" fill="#0F172A" opacity="0.16" />
        <rect x="135" y="330" width="110" height="90" rx="6" fill="#BAE6FD" stroke={INK} strokeWidth="3.5" />
        <line x1="190" y1="330" x2="190" y2="420" stroke={INK} strokeWidth="3" />
        <rect x="129" y="418" width="122" height="12" rx="3" fill="#D97706" stroke={INK} strokeWidth="2.8" />
        <rect x="315" y="330" width="125" height="90" rx="6" fill="#BAE6FD" stroke={INK} strokeWidth="3.5" />
        <line x1="377" y1="330" x2="377" y2="420" stroke={INK} strokeWidth="3" />
        <rect x="309" y="418" width="137" height="12" rx="3" fill="#D97706" stroke={INK} strokeWidth="2.8" />
        <PottedBalconyPlantsLayer x={145} y={456} scale={0.58} />

        {/* Middle House (Pastel Mint) */}
        <rect x="640" y="315" width="390" height="233" fill="#D1FAE5" stroke={INK} strokeWidth="4.5" />
        <rect x="1030" y="315" width="40" height="233" fill="#A7F3D0" stroke={INK} strokeWidth="4.5" />
        <rect x="624" y="295" width="460" height="26" rx="5" fill="#0F766E" stroke={INK} strokeWidth="4" />
        <rect x="640" y="321" width="430" height="10" fill="#0F172A" opacity="0.15" />
        <rect x="695" y="362" width="95" height="82" rx="6" fill="#BAE6FD" stroke={INK} strokeWidth="3.5" />
        <rect x="875" y="362" width="105" height="82" rx="6" fill="#BAE6FD" stroke={INK} strokeWidth="3.5" />

        {/* Right House (Peach) */}
        <rect x="1310" y="270" width="430" height="278" fill="#FFEDD5" stroke={INK} strokeWidth="4.5" />
        <rect x="1740" y="270" width="48" height="278" fill="#FED7AA" stroke={INK} strokeWidth="4.5" />
        <rect x="1290" y="246" width="516" height="30" rx="6" fill="#C2410C" stroke={INK} strokeWidth="4" />
        <rect x="1310" y="276" width="478" height="12" fill="#0F172A" opacity="0.16" />
        <rect x="1375" y="322" width="115" height="95" rx="6" fill="#BAE6FD" stroke={INK} strokeWidth="3.5" />
        <rect x="1570" y="322" width="125" height="95" rx="6" fill="#BAE6FD" stroke={INK} strokeWidth="3.5" />
      </g>

      {/* Boundary Walls & Iron Gates (Left tree peeks naturally from behind corner, center/right rooted on footpath) */}
      <g>
        <rect x="0" y="545" width="1920" height="125" fill="#FDE68A" stroke={INK} strokeWidth="4" />
        <rect x="0" y="532" width="1920" height="20" fill="#B45309" stroke={INK} strokeWidth="3.5" />
        {/* Verma Gate */}
        <rect x="240" y="545" width="195" height="125" fill="#334155" stroke={INK} strokeWidth="4" />
        {[275, 310, 345, 380, 410].map((gx) => (
          <line key={gx} x1={gx} y1="548" x2={gx} y2="668" stroke="#94A3B8" strokeWidth="4" />
        ))}
      </g>

      {/* Electric Poles & Sagging Wires */}
      <g>
        <rect x="572" y="220" width="18" height="465" fill="#64748B" stroke={INK} strokeWidth="3.5" />
        <rect x="538" y="242" width="86" height="10" fill="#475569" stroke={INK} strokeWidth="2.5" />
        <rect x="1838" y="220" width="18" height="465" fill="#64748B" stroke={INK} strokeWidth="3.5" />
        <rect x="1804" y="242" width="86" height="10" fill="#475569" stroke={INK} strokeWidth="2.5" />
        <path d="M0 248 Q290 296 581 248 Q1210 315 1847 248 Q1890 264 1920 260" fill="none" stroke={INK} strokeWidth="3" />
      </g>

      {/* Raised Concrete Footpath + Wall Shadow */}
      <rect x="0" y="665" width="1920" height="82" fill="#CBD5E1" stroke={INK} strokeWidth="4" />
      <rect x="0" y="665" width="1920" height="16" fill="#0F172A" opacity="0.14" />
      <rect x="0" y="732" width="1920" height="22" fill="#94A3B8" stroke={INK} strokeWidth="3.5" />
      {[200, 440, 680, 920, 1160, 1400, 1640].map((cx) => (
        <line key={cx} x1={cx} y1="665" x2={cx - 32} y2="732" stroke="#64748B" strokeWidth="3" />
      ))}

      {/* Built-In Footpath Soil/Brick Tree Planters + Swaying Roadside Trees (Zero wall clipping!) */}
      {[125, 1178, 1742].map((px) => (
        <g key={px} transform={`translate(${px}, 678)`}>
          <ellipse cx="0" cy="8" rx="68" ry="15" fill="#78350F" stroke={INK} strokeWidth="3.5" />
          <ellipse cx="0" cy="6" rx="54" ry="10" fill="#451A03" />
        </g>
      ))}
      <BushesAndHedgesLayer x={450} y={558} scale={0.85} />
      <NeemAshokaTreeLayer x={-78} y={160} scale={0.94} variant="neem" swayDeg={swayDeg} />
      <NeemAshokaTreeLayer x={985} y={189} scale={0.88} variant="ashoka" swayDeg={swayDeg * 0.85} />
      <GulmoharTreeLayer x={1485} y={137} scale={0.92} swayDeg={swayDeg * 1.1} />

      {/* Drifting Gulmohar Petals in Breeze */}
      <GulmoharPetalCluster x={1240 - petalDriftX * 0.25} y={420 + petalDriftY} scale={0.9} />
      <GulmoharPetalCluster x={420 + petalDriftX * 0.15} y={360 - petalDriftY} scale={0.75} />

      {/* Asphalt Road */}
      <rect x="0" y="754" width="1920" height="326" fill="#475569" stroke={INK} strokeWidth="4" />
      <rect x="0" y="754" width="1920" height="16" fill="#0F172A" opacity="0.18" />
      {/* Dashed Center Line (separates far & near lanes) */}
      {[70, 290, 510, 730, 950, 1170, 1390, 1610, 1810].map((dx) => (
        <rect key={dx} x={dx} y="908" width="110" height="14" rx="4" fill="#F8FAFC" opacity="0.85" />
      ))}

      {/* Yellow/Black Speed Breaker */}
      <g transform="translate(810, 756)">
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={i * 22}
            y="0"
            width="22"
            height="322"
            fill={i % 2 === 0 ? '#FACC15' : '#1E293B'}
            opacity="0.85"
          />
        ))}
      </g>

      {/* Parked Scooter cleanly on Verma Driveway Apron (wheels static) */}
      <ScooterActivaLayer x={260} y={624} scale={1.04} color="#E2E8F0" wheelAngle={0} facing="right" />

      {/* Far Lane: Left-bound Auto & Staggered Sedan (y=696..886) */}
      <AutoRickshawLayer x={farAutoX} y={696} scale={1.12} wheelAngle={-wheelAngle} facing="left" hasDriver />
      <CarVehicleLayer x={farCarX} y={728} scale={1.12} variant="sedan" color="#E2E8F0" wheelAngle={-wheelAngle} facing="left" hasDriver />

      {/* Near Lane: Right-bound Staggered Cars (y=878..1056) */}
      <CarVehicleLayer x={nearCar1X} y={878} scale={1.26} variant="hatchback" color="#3B82F6" wheelAngle={wheelAngle} facing="right" hasDriver />
      <CarVehicleLayer x={nearCar2X} y={878} scale={1.26} variant="sedan" color="#EF4444" wheelAngle={wheelAngle} facing="right" hasDriver />

      {children}
    </svg>
  );
}

/**
 * School Approach Road & Zebra Crossing (`1920x1080`).
 */
export function RoadSchoolApproach({
  lighting = 'day',
  cloudOffset = 0,
  wheelAngle = 0,
  trafficOffset = 0,
  swayDeg = 0,
  children,
}: {
  lighting?: SceneryLighting;
  cloudOffset?: number;
  wheelAngle?: number;
  trafficOffset?: number;
  swayDeg?: number;
  children?: ReactNode;
}) {
  const busX = ((900 + trafficOffset * 0.72) % 2600) - 620;
  const sedanX = ((140 + trafficOffset * 1.1) % 2450) - 420;
  const petalDrift = Math.sin(trafficOffset * 0.015) * 18;

  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="School Approach Road">
      <SkyBackdropLayer lighting={lighting} cloudOffset={cloudOffset} horizonY={585} />

      {/* Cream-Yellow School Upper Building behind Wall (3D side return + shadow) */}
      <g>
        <rect x="260" y="210" width="1360" height="310" fill="#FEF3C7" stroke={INK} strokeWidth="4.5" />
        <rect x="1620" y="210" width="60" height="310" fill="#FDE68A" stroke={INK} strokeWidth="4.5" />
        <rect x="240" y="184" width="1460" height="32" rx="6" fill="#B45309" stroke={INK} strokeWidth="4" />
        <rect x="260" y="216" width="1420" height="14" fill="#0F172A" opacity="0.14" />
        {[340, 520, 700, 1080, 1260, 1440].map((wx) => (
          <g key={wx}>
            <rect x={wx} y="258" width="110" height="105" rx="6" fill="#7DD3FC" stroke={INK} strokeWidth="3.5" />
            <line x1={wx + 55} y1="258" x2={wx + 55} y2="363" stroke={INK} strokeWidth="2.8" />
          </g>
        ))}
        <rect x="740" y="232" width="440" height="50" rx="8" fill="#1E3A8A" stroke={INK} strokeWidth="4" />
        <text x="960" y="266" textAnchor="middle" fill="#FEF08A" fontSize="22" fontWeight="800" fontFamily="sans-serif">
          GULMOHAR PUBLIC SCHOOL
        </text>
      </g>

      {/* Red-Brick School Compound Wall + 3D Coping & Main Pillars */}
      <rect x="0" y="470" width="760" height="205" fill="#B45309" stroke={INK} strokeWidth="4.5" />
      <rect x="1160" y="470" width="760" height="205" fill="#B45309" stroke={INK} strokeWidth="4.5" />
      <rect x="0" y="460" width="760" height="18" fill="#D97706" stroke={INK} strokeWidth="3.5" />
      <rect x="1160" y="460" width="760" height="18" fill="#D97706" stroke={INK} strokeWidth="3.5" />
      <rect x="740" y="340" width="44" height="335" fill="#FEF3C7" stroke={INK} strokeWidth="4.5" />
      <rect x="1136" y="340" width="44" height="335" fill="#FEF3C7" stroke={INK} strokeWidth="4.5" />
      <rect x="784" y="340" width="352" height="48" fill="#1E3A8A" stroke={INK} strokeWidth="4" />
      <text x="960" y="372" textAnchor="middle" fill="#FEF08A" fontSize="20" fontWeight="800" fontFamily="sans-serif">
        MAIN GATE
      </text>

      {/* Trees Flanking Gate (Swaying in Breeze + Rooted on Footpath) */}
      <GulmoharTreeLayer x={-55} y={130} scale={0.96} swayDeg={swayDeg} />
      <NeemAshokaTreeLayer x={1520} y={145} scale={0.96} variant="neem" swayDeg={swayDeg * 0.85} />
      <GulmoharPetalCluster x={310} y={395 + petalDrift} scale={0.85} />
      <BushesAndHedgesLayer x={180} y={565} scale={0.85} />
      <BushesAndHedgesLayer x={1220} y={565} scale={0.85} />

      {/* School Zone Signboard */}
      <g transform="translate(520, 475)">
        <rect x="34" y="55" width="12" height="145" fill="#64748B" stroke={INK} strokeWidth="3" />
        <polygon points="40,0 82,72 -2,72" fill="#FACC15" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <text x="40" y="58" textAnchor="middle" fill={INK} fontSize="24" fontWeight="900">
          !
        </text>
      </g>

      {/* Footpath & Parked Cycles cleanly seated on footpath (clear of wall & tree trunk) */}
      <rect x="0" y="675" width="1920" height="78" fill="#CBD5E1" stroke={INK} strokeWidth="4" />
      <rect x="0" y="675" width="1920" height="14" fill="#0F172A" opacity="0.14" />
      <ParkedCyclesRackLayer x={1210} y={596} scale={0.84} />

      {/* Main Road + Zebra Crossing */}
      <rect x="0" y="753" width="1920" height="327" fill="#475569" stroke={INK} strokeWidth="4" />
      <rect x="0" y="753" width="1920" height="14" fill="#0F172A" opacity="0.18" />
      <g transform="translate(765, 764)">
        {[0, 1, 2, 3, 4, 5].map((row) => (
          <rect key={row} x="0" y={row * 52} width="390" height="30" rx="4" fill="#F8FAFC" opacity="0.9" />
        ))}
      </g>

      {/* Far Lane: School Bus (y=665..895) | Near Lane: Moving Sedan (y=870..1045) */}
      <SchoolBusYellowLayer x={busX} y={665} scale={1.12} wheelAngle={wheelAngle} hasDriver />
      <CarVehicleLayer x={sedanX} y={870} scale={1.25} variant="sedan" color="#E2E8F0" wheelAngle={wheelAngle} hasDriver />

      {children}
    </svg>
  );
}
