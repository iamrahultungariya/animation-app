import type { ReactNode } from 'react';
import {
  BackgroundStudentLayer,
  type BackgroundStudentVariant,
} from '../../scenery/SharedSceneProps';
import {
  BushesAndHedgesLayer,
  GulmoharTreeLayer,
  NeemAshokaTreeLayer,
  SkyBackdropLayer,
} from '../../scenery/SkyAndTrees';

const INK = '#1C1514';

export interface SchoolAssemblyProps {
  lighting?: 'day' | 'evening';
  swayDeg?: number;
  /** Student facing direction: 'back' faces the stage (default), 'front' faces camera */
  studentView?: 'front' | 'back';
  /** Optional slot keys like 'L-2-2' or 'R-1-1' to omit so hero characters can stand in line */
  hiddenSlots?: string[];
  children?: ReactNode;
}

const ASSEMBLY_VARIANTS: BackgroundStudentVariant[] = [
  'boy_spiky',
  'boy_parted',
  'girl_braids',
  'girl_ponytail',
];

/**
 * Gulmohar Public School Morning Assembly Ground (`1920x1080`):
 * Raised stage + podium + mic + Indian flagpole, painted perspective chalk assembly lines,
 * and 3 receding rows of 4-variant uniform students in namaste prayer pose (center aisle clear).
 */
export function SchoolAssembly({
  lighting = 'day',
  swayDeg = 0,
  studentView = 'back',
  hiddenSlots = [],
  children,
}: SchoolAssemblyProps) {
  const rows = [
    { y: 495, scale: 0.56, leftStart: 425, rightStart: 1185, gap: 68 },
    { y: 555, scale: 0.72, leftStart: 365, rightStart: 1215, gap: 88 },
    { y: 635, scale: 0.9, leftStart: 285, rightStart: 1245, gap: 112 },
  ];

  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Gulmohar Public School Assembly Ground">
      <SkyBackdropLayer lighting={lighting} horizonY={545} />

      {/* Background Cream-Yellow School Building */}
      <g>
        <rect x="210" y="145" width="1440" height="395" fill="#FEF3C7" stroke={INK} strokeWidth="4.5" />
        <rect x="1650" y="145" width="65" height="395" fill="#FDE68A" stroke={INK} strokeWidth="4.5" />
        <rect x="190" y="122" width="1540" height="32" rx="6" fill="#B45309" stroke={INK} strokeWidth="4" />
        {[280, 455, 630, 1110, 1285, 1460].map((wx) => (
          <g key={wx}>
            <rect x={wx} y="198" width="110" height="96" rx="6" fill="#7DD3FC" stroke={INK} strokeWidth="3.5" />
            <line x1={wx + 55} y1="198" x2={wx + 55} y2="294" stroke={INK} strokeWidth="2.6" />
          </g>
        ))}
        {/* Veranda Shading */}
        <rect x="240" y="365" width="1380" height="175" fill="#78350F" opacity="0.2" />
        {[260, 520, 780, 1120, 1380, 1600].map((px) => (
          <rect key={px} x={px} y="355" width="32" height="185" fill="#FEF3C7" stroke={INK} strokeWidth="3.5" />
        ))}
        {/* School Signboard */}
        <rect x="690" y="176" width="540" height="52" rx="8" fill="#1E3A8A" stroke={INK} strokeWidth="4" />
        <text x="960" y="211" textAnchor="middle" fill="#FEF08A" fontSize="24" fontWeight="800" fontFamily="sans-serif">
          GULMOHAR PUBLIC SCHOOL
        </text>
      </g>

      {/* Unified Swaying Trees Flanking School Building */}
      <GulmoharTreeLayer x={-65} y={18} scale={0.92} swayDeg={swayDeg} />
      <NeemAshokaTreeLayer x={1525} y={42} scale={0.92} variant="neem" swayDeg={swayDeg * 0.85} />
      <BushesAndHedgesLayer x={215} y={452} scale={0.72} />
      <BushesAndHedgesLayer x={1230} y={452} scale={0.72} />

      {/* Assembly Courtyard Ground + Painted Perspective Chalk Lines */}
      <rect x="0" y="540" width="1920" height="540" fill="#CBD5E1" stroke={INK} strokeWidth="4" />
      <rect x="0" y="540" width="1920" height="16" fill="#0F172A" opacity="0.14" />
      {/* White Assembly Queue Lines */}
      <g stroke="#F8FAFC" strokeWidth="5" opacity="0.72">
        <line x1="440" y1="560" x2="180" y2="1080" />
        <line x1="590" y1="560" x2="430" y2="1080" />
        <line x1="740" y1="560" x2="680" y2="1080" />
        <line x1="1180" y1="560" x2="1240" y2="1080" />
        <line x1="1330" y1="560" x2="1490" y2="1080" />
        <line x1="1480" y1="560" x2="1740" y2="1080" />
      </g>

      {/* Raised Assembly Stage + Flagpole + Principal/PT Podium + Mic */}
      <g>
        <ellipse cx="960" cy="566" rx="285" ry="16" fill="#0F172A" opacity="0.2" />
        {/* Stage Plinth & Steps */}
        <rect x="700" y="472" width="520" height="84" rx="6" fill="#E2E8F0" stroke={INK} strokeWidth="4" />
        <rect x="700" y="458" width="520" height="18" rx="4" fill="#94A3B8" stroke={INK} strokeWidth="3.5" />
        <rect x="850" y="534" width="220" height="22" rx="3" fill="#CBD5E1" stroke={INK} strokeWidth="3" />

        {/* Indian Flagpole on Stage Left (clear of signboard text) */}
        <g transform="translate(572, 130)">
          <rect x="0" y="0" width="10" height="410" fill="#E2E8F0" stroke={INK} strokeWidth="3" />
          <circle cx="5" cy="-4" r="7" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
          <rect x="10" y="8" width="96" height="20" fill="#F97316" stroke={INK} strokeWidth="2.4" />
          <rect x="10" y="28" width="96" height="20" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <circle cx="58" cy="38" r="7" fill="none" stroke="#1E3A8A" strokeWidth="2.2" />
          <rect x="10" y="48" width="96" height="20" fill="#16A34A" stroke={INK} strokeWidth="2.4" />
        </g>

        {/* Podium & Mic */}
        <g transform="translate(918, 372)">
          <rect x="0" y="14" width="84" height="76" rx="4" fill="#78350F" stroke={INK} strokeWidth="3.5" />
          <polygon points="-8,0 92,0 98,16 -2,16" fill="#B45309" stroke={INK} strokeWidth="3.2" />
          <path d="M42 0 L42 -26 Q42 -36 52 -36" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          <circle cx="54" cy="-36" r="5" fill="#1E293B" stroke={INK} strokeWidth="2" />
        </g>
      </g>

      {/* 3 Receding Perspective Rows of 4-Variant Students in Namaste Prayer Pose */}
      {rows.map((row, rIdx) => (
        <g key={row.y}>
          {/* Left Student Columns */}
          {[0, 1, 2, 3].map((col) => {
            const slotKey = `L-${rIdx}-${col}`;
            if (hiddenSlots.includes(slotKey)) return null;
            const variant = ASSEMBLY_VARIANTS[(col + rIdx) % ASSEMBLY_VARIANTS.length];
            return (
              <g key={slotKey}>
                <BackgroundStudentLayer
                  x={row.leftStart + col * row.gap}
                  y={row.y}
                  scale={row.scale}
                  variant={variant}
                  pose="namaste"
                  view={studentView}
                />
              </g>
            );
          })}
          {/* Right Student Columns */}
          {[0, 1, 2, 3].map((col) => {
            const slotKey = `R-${rIdx}-${col}`;
            if (hiddenSlots.includes(slotKey)) return null;
            const variant = ASSEMBLY_VARIANTS[(col + rIdx + 2) % ASSEMBLY_VARIANTS.length];
            return (
              <g key={slotKey}>
                <BackgroundStudentLayer
                  x={row.rightStart + col * row.gap}
                  y={row.y}
                  scale={row.scale}
                  variant={variant}
                  pose="namaste"
                  view={studentView}
                />
              </g>
            );
          })}
        </g>
      ))}

      {children}
    </svg>
  );
}
