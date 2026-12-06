import type { ReactNode } from 'react';
import { ParkedCyclesRackLayer } from '../../scenery/RoadsAndVehicles';
import {
  BushesAndHedgesLayer,
  GulmoharTreeLayer,
  NeemAshokaTreeLayer,
  SkyBackdropLayer,
} from '../../scenery/SkyAndTrees';

const INK = '#1C1514';

export interface SchoolGateCycleStandProps {
  lighting?: 'day' | 'evening';
  swayDeg?: number;
  children?: ReactNode;
}

/**
 * Gulmohar Public School Main Gate & Tin-Shed Cycle Stand (`1920x1080`):
 * Curved Bezier archway board, ornamental wrought-iron gate scrolls, watchman booth,
 * paved cycle stand bay with 3D corrugated tin shed, and unified swaying trees.
 */
export function SchoolGateCycleStand({
  lighting = 'day',
  swayDeg = 0,
  children,
}: SchoolGateCycleStandProps) {
  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="School Gate and Cycle Stand">
      <SkyBackdropLayer lighting={lighting} horizonY={690} />

      {/* Courtyard Asphalt & Brick Wall Contact Shadow */}
      <rect x="0" y="690" width="1920" height="390" fill="#94A3B8" stroke={INK} strokeWidth="4" />
      <rect x="0" y="690" width="1920" height="18" fill="#0F172A" opacity="0.16" />

      {/* Red-Brick Boundary Walls + Chamfered Stone Coping */}
      <rect x="0" y="420" width="640" height="270" fill="#B45309" stroke={INK} strokeWidth="4.5" />
      <rect x="0" y="406" width="640" height="18" rx="4" fill="#D97706" stroke={INK} strokeWidth="3.5" />
      <rect x="1280" y="420" width="640" height="270" fill="#B45309" stroke={INK} strokeWidth="4.5" />
      <rect x="1280" y="406" width="640" height="18" rx="4" fill="#D97706" stroke={INK} strokeWidth="3.5" />

      {/* Watchman Cabin (Left) with Curved Overhang Roof */}
      <g transform="translate(335, 444)">
        <rect x="0" y="20" width="215" height="226" rx="6" fill="#FEF3C7" stroke={INK} strokeWidth="4" />
        <path
          d="M-20 22 Q108 -14 235 22 L222 36 Q108 8 -8 36 Z"
          fill="#475569"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <rect x="38" y="68" width="115" height="84" rx="8" fill="#7DD3FC" stroke={INK} strokeWidth="3.5" />
        <line x1="95" y1="68" x2="95" y2="152" stroke={INK} strokeWidth="3" />
      </g>

      {/* Ornamental Wrought-Iron Gate + Curved Bezier School Arch */}
      <g>
        {/* Wrought-Iron Curved Gate Leaves */}
        <path
          d="M664 352 Q805 316 944 352 L944 690 L664 690 Z"
          fill="#0F172A"
          opacity="0.06"
        />
        <path
          d="M976 352 Q1115 316 1256 352 L1256 690 L976 690 Z"
          fill="#0F172A"
          opacity="0.06"
        />
        {/* Vertical Iron Bars + Curved Top Rails */}
        {[710, 765, 820, 875, 920, 1000, 1045, 1100, 1155, 1210].map((gx) => (
          <line key={gx} x1={gx} y1="348" x2={gx} y2="690" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
        ))}
        <path d="M664 354 Q804 316 944 354" fill="none" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" />
        <path d="M976 354 Q1116 316 1256 354" fill="none" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" />
        <line x1="664" y1="490" x2="944" y2="490" stroke="#1E293B" strokeWidth="8" />
        <line x1="976" y1="490" x2="1256" y2="490" stroke="#1E293B" strokeWidth="8" />

        {/* Stone Pillars + Pillar Lamps */}
        <rect x="610" y="248" width="54" height="442" rx="4" fill="#FEF3C7" stroke={INK} strokeWidth="4.5" />
        <rect x="602" y="232" width="70" height="20" rx="5" fill="#D97706" stroke={INK} strokeWidth="3.5" />
        <circle cx="637" cy="216" r="14" fill="#FEF08A" stroke={INK} strokeWidth="3" />

        <rect x="1256" y="248" width="54" height="442" rx="4" fill="#FEF3C7" stroke={INK} strokeWidth="4.5" />
        <rect x="1248" y="232" width="70" height="20" rx="5" fill="#D97706" stroke={INK} strokeWidth="3.5" />
        <circle cx="1283" cy="216" r="14" fill="#FEF08A" stroke={INK} strokeWidth="3" />

        {/* Curved Bezier School Arch Board */}
        <path
          d="M664 252 Q960 202 1256 252 L1256 316 Q960 272 664 316 Z"
          fill="#1E3A8A"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <text x="960" y="276" textAnchor="middle" fill="#FEF08A" fontSize="27" fontWeight="800" fontFamily="sans-serif">
          GULMOHAR PUBLIC SCHOOL
        </text>
      </g>

      {/* Unified Swaying Trees & Hedges */}
      <GulmoharTreeLayer x={-48} y={108} scale={0.96} swayDeg={swayDeg} />
      <NeemAshokaTreeLayer x={1500} y={118} scale={0.94} variant="neem" swayDeg={swayDeg * 0.85} />
      <BushesAndHedgesLayer x={30} y={562} scale={0.6} />

      {/* Paved Concrete Cycle Stand Bay + Curved Corrugated Tin Shed */}
      <g>
        <polygon points="1335,688 1875,688 1895,716 1315,716" fill="#CBD5E1" stroke={INK} strokeWidth="3.5" />
        <path
          d="M1332 426 Q1600 374 1872 372 L1872 414 Q1600 416 1332 460 Z"
          fill="#475569"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <rect x="1365" y="454" width="18" height="236" fill="#334155" stroke={INK} strokeWidth="3.5" />
        <rect x="1805" y="414" width="18" height="276" fill="#334155" stroke={INK} strokeWidth="3.5" />
        <ParkedCyclesRackLayer x={1380} y={548} scale={0.94} />
      </g>

      {children}
    </svg>
  );
}
