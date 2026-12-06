import type { ReactNode } from 'react';
import { CeilingFanLayer } from '../../scenery/SharedSceneProps';

const INK = '#1C1514';

export interface RoomLivingProps {
  lighting?: 'day' | 'evening' | 'night';
  fanAngle?: number;
  isFanSpinning?: boolean;
  children?: ReactNode;
}

/**
 * Dedicated Verma Residence Living Room (`1920x1080`):
 * 2.5D corner walls, TV unit, sunny pleated-curtain window, 3D CeilingFanLayer,
 * 3-seater fabric sofa with cast shadow, coffee table (newspaper + steel chai + remote).
 */
export function RoomLiving({
  lighting = 'day',
  fanAngle = 0,
  isFanSpinning = true,
  children,
}: RoomLivingProps) {
  const isNight = lighting === 'night';
  const isEvening = lighting === 'evening';
  const wallFill = isNight ? '#1E293B' : isEvening ? '#FDE68A' : '#FEF9C3';
  const sideWallFill = isNight ? '#0F172A' : isEvening ? '#FCD34D' : '#FEF08A';
  const floorFill = isNight ? '#0F172A' : '#E2E8F0';
  const windowSky = isNight ? '#0F172A' : isEvening ? '#FDBA74' : '#BAE6FD';

  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Verma Living Room">
      {/* Main Wall + Ceiling Cornice */}
      <rect x="0" y="0" width="1920" height="760" fill={wallFill} />
      <rect x="0" y="0" width="1920" height="24" fill={sideWallFill} stroke={INK} strokeWidth="3.5" />

      {/* Left & Right 2.5D Return Walls */}
      <polygon points="0,0 115,36 115,748 0,820" fill={sideWallFill} stroke={INK} strokeWidth="4" />
      <polygon points="1920,0 1805,36 1805,748 1920,820" fill={sideWallFill} stroke={INK} strokeWidth="4" />

      {/* Floor + Perspective Tile Grid + Baseboard */}
      <polygon points="115,748 1805,748 1920,820 1920,1080 0,1080 0,820" fill={floorFill} stroke={INK} strokeWidth="4" />
      <rect x="115" y="730" width="1690" height="22" fill="#92400E" stroke={INK} strokeWidth="3.5" />
      {[340, 650, 960, 1270, 1580].map((fx) => (
        <line key={fx} x1={fx} y1="752" x2={fx + (fx - 960) * 0.18} y2="1080" stroke="#94A3B8" strokeWidth="2.5" opacity="0.45" />
      ))}

      {/* Wall Photo Frame (Center-Left) */}
      <g transform="translate(650, 158)">
        <rect x="8" y="10" width="150" height="190" rx="6" fill="#0F172A" opacity="0.14" />
        <rect x="0" y="0" width="150" height="190" rx="6" fill="#FEF3C7" stroke="#78350F" strokeWidth="8" />
        <circle cx="75" cy="74" r="28" fill="#FDE047" stroke={INK} strokeWidth="2.8" />
        <path d="M22 158 L64 112 L96 142 L126 120 L126 170 L22 170 Z" fill="#16A34A" />
      </g>

      {/* Wall Calendar (Right) */}
      <g transform="translate(1575, 175)">
        <rect x="6" y="8" width="120" height="150" rx="5" fill="#0F172A" opacity="0.14" />
        <rect x="0" y="0" width="120" height="150" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
        <rect x="0" y="0" width="120" height="44" rx="5" fill="#DC2626" stroke={INK} strokeWidth="3.5" />
        <rect x="18" y="64" width="84" height="66" rx="4" fill="#F1F5F9" />
      </g>

      {/* Recessed Window + Pleated Curtains */}
      <g>
        <rect x="960" y="128" width="510" height="316" rx="10" fill={windowSky} stroke={INK} strokeWidth="5" />
        <line x1="1215" y1="128" x2="1215" y2="444" stroke={INK} strokeWidth="4" />
        <rect x="945" y="438" width="540" height="18" rx="4" fill="#B45309" stroke={INK} strokeWidth="3.5" />
        <rect x="925" y="106" width="580" height="12" rx="6" fill="#78350F" stroke={INK} strokeWidth="3" />
        <path d="M936 116 L1040 116 L1022 472 L936 472 Z" fill="#FB7185" stroke={INK} strokeWidth="4" />
        <line x1="974" y1="120" x2="968" y2="468" stroke="#E11D48" strokeWidth="4" />
        <line x1="1006" y1="120" x2="998" y2="468" stroke="#E11D48" strokeWidth="4" />
        <path d="M1390 116 L1494 116 L1494 472 L1408 472 Z" fill="#FB7185" stroke={INK} strokeWidth="4" />
        <line x1="1426" y1="120" x2="1434" y2="468" stroke="#E11D48" strokeWidth="4" />
        <line x1="1458" y1="120" x2="1464" y2="468" stroke="#E11D48" strokeWidth="4" />
      </g>

      {/* New 3D Perspective Ceiling Fan */}
      <CeilingFanLayer x={960} y={24} scale={1.25} angle={fanAngle} isSpinning={isFanSpinning} />

      {/* Left TV Unit / Wooden Console */}
      <g transform="translate(175, 420)">
        <ellipse cx="160" cy="342" rx="170" ry="16" fill="#0F172A" opacity="0.2" />
        {/* Wooden Cabinet */}
        <rect x="0" y="158" width="310" height="178" rx="8" fill="#78350F" stroke={INK} strokeWidth="4.2" />
        <rect x="310" y="164" width="28" height="172" rx="4" fill="#5C2D12" stroke={INK} strokeWidth="3.8" />
        <rect x="20" y="178" width="128" height="132" rx="4" fill="#92400E" stroke={INK} strokeWidth="3" />
        <rect x="162" y="178" width="128" height="132" rx="4" fill="#92400E" stroke={INK} strokeWidth="3" />
        {/* TV Screen + Stand */}
        <rect x="128" y="132" width="54" height="26" fill="#334155" stroke={INK} strokeWidth="3" />
        <rect x="36" y="12" width="238" height="126" rx="10" fill="#1E293B" stroke={INK} strokeWidth="4.5" />
        <rect x="50" y="24" width="210" height="102" rx="5" fill="#0F172A" />
      </g>

      {/* Woven Area Rug */}
      <polygon points="620,835 1450,835 1390,985 560,985" fill="#93C5FD" stroke={INK} strokeWidth="3.5" />
      <polygon points="656,852 1414,852 1368,966 600,966" fill="#DBEAFE" />

      {/* 3D 3-Seater Sofa + Throw Cushions + Cast Shadow */}
      <g>
        <ellipse cx="1040" cy="765" rx="420" ry="26" fill="#0F172A" opacity="0.2" />
        <rect x="660" y="535" width="760" height="150" rx="22" fill="#B45309" stroke={INK} strokeWidth="4.5" />
        {[682, 922, 1162].map((cx) => (
          <rect key={cx} x={cx} y="550" width="224" height="106" rx="16" fill="#D97706" stroke={INK} strokeWidth="3.5" />
        ))}
        {/* Throw Cushions */}
        <rect x="704" y="585" width="74" height="66" rx="12" transform="rotate(-8 704 585)" fill="#EF4444" stroke={INK} strokeWidth="3" />
        <rect x="1300" y="576" width="74" height="66" rx="12" transform="rotate(10 1300 576)" fill="#FACC15" stroke={INK} strokeWidth="3" />
        <rect x="680" y="644" width="720" height="84" rx="14" fill="#F59E0B" stroke={INK} strokeWidth="4" />
        <rect x="626" y="596" width="66" height="152" rx="16" fill="#92400E" stroke={INK} strokeWidth="4" />
        <rect x="1388" y="596" width="66" height="152" rx="16" fill="#92400E" stroke={INK} strokeWidth="4" />
      </g>

      {/* 3D Coffee Table + Newspaper + Steel Chai Cup + Remote */}
      <g>
        <ellipse cx="1045" cy="944" rx="275" ry="18" fill="#0F172A" opacity="0.2" />
        <rect x="815" y="814" width="24" height="122" fill="#451A03" stroke={INK} strokeWidth="3.5" />
        <rect x="1250" y="814" width="24" height="122" fill="#451A03" stroke={INK} strokeWidth="3.5" />
        <polygon points="770,774 1300,774 1320,794 785,794" fill="#92400E" stroke={INK} strokeWidth="4" />
        <rect x="785" y="794" width="535" height="22" rx="4" fill="#78350F" stroke={INK} strokeWidth="4" />
        {/* Newspaper, Remote & Steel Chai Glass */}
        <polygon points="865,762 1005,762 1025,786 880,786" fill="#F8FAFC" stroke={INK} strokeWidth="2.8" />
        <rect x="1065" y="772" width="46" height="14" rx="4" fill="#1E293B" stroke={INK} strokeWidth="2" />
        <rect x="1155" y="746" width="32" height="36" rx="4" fill="#CBD5E1" stroke={INK} strokeWidth="2.8" />
      </g>

      {children}
    </svg>
  );
}
