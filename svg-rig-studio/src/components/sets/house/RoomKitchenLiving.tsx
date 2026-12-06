import type { ReactNode } from 'react';

const INK = '#1C1514';

export interface RoomKitchenLivingProps {
  lighting?: 'day' | 'evening' | 'night';
  fanAngle?: number;
  cookerSteam?: boolean;
  children?: ReactNode;
}

/**
 * Combined Indian Middle-Class Kitchen (left) + Living Room (right) Set (`1920x1080`):
 * 2.5D ceiling cornice, baseboard, recessed archway, granite counter bevel, 3D fridge,
 * pleated curtains, 3-seater sofa with cast shadow, coffee table + chai & newspaper.
 */
export function RoomKitchenLiving({
  lighting = 'day',
  fanAngle = 0,
  cookerSteam = true,
  children,
}: RoomKitchenLivingProps) {
  const isNight = lighting === 'night';
  const isEvening = lighting === 'evening';
  const wallFill = isNight ? '#1E293B' : isEvening ? '#FDE68A' : '#FEF9C3';
  const sideWallFill = isNight ? '#0F172A' : isEvening ? '#FCD34D' : '#FEF08A';
  const floorFill = isNight ? '#0F172A' : '#E2E8F0';
  const windowSky = isNight ? '#0F172A' : isEvening ? '#FDBA74' : '#BAE6FD';

  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Kitchen and Living Room">
      {/* Living Room Wall + Ceiling Cornice */}
      <rect x="0" y="0" width="1920" height="770" fill={wallFill} />
      <rect x="0" y="0" width="1920" height="24" fill={sideWallFill} stroke={INK} strokeWidth="3.5" />

      {/* Right 2.5D Return Wall */}
      <polygon points="1830,24 1920,0 1920,825 1830,756" fill={sideWallFill} stroke={INK} strokeWidth="4" />

      {/* Floor + Perspective Tile Grid + Baseboard */}
      <polygon points="0,756 1830,756 1920,825 1920,1080 0,1080" fill={floorFill} stroke={INK} strokeWidth="4" />
      <rect x="0" y="738" width="1830" height="22" fill="#92400E" stroke={INK} strokeWidth="3.5" />
      {[280, 620, 960, 1300, 1640].map((fx) => (
        <line key={fx} x1={fx} y1="760" x2={fx - 120} y2="1080" stroke="#94A3B8" strokeWidth="2.5" opacity="0.45" />
      ))}

      {/* Kitchen Archway (Left Half) with 2.5D Jamb Depth */}
      <g>
        <rect x="64" y="122" width="772" height="634" fill="#D6D3D1" stroke={INK} strokeWidth="5" />
        <rect x="86" y="142" width="750" height="614" fill={isNight ? '#27272A' : '#F5F5F4'} stroke={INK} strokeWidth="4" />

        {/* Upper Wall Steel Dabba Shelf + Cast Shadow */}
        <rect x="115" y="274" width="420" height="14" fill="#0F172A" opacity="0.16" />
        <rect x="115" y="256" width="420" height="18" rx="4" fill="#92400E" stroke={INK} strokeWidth="3.5" />
        {[145, 215, 285, 365, 445].map((dx, i) => (
          <g key={dx}>
            <rect
              x={dx}
              y={192 + (i % 2) * 14}
              width="48"
              height={64 - (i % 2) * 14}
              rx="6"
              fill={i === 2 ? '#DC2626' : '#CBD5E1'}
              stroke={INK}
              strokeWidth="3"
            />
            <rect x={dx - 3} y={186 + (i % 2) * 14} width="54" height="10" rx="3" fill="#475569" stroke={INK} strokeWidth="2.5" />
          </g>
        ))}

        {/* Kitchen Countertop + 3D Granite Overhang Shadow + Cabinets */}
        <rect x="86" y="544" width="510" height="212" fill="#334155" stroke={INK} strokeWidth="4" />
        <rect x="86" y="544" width="510" height="14" fill="#0F172A" opacity="0.25" />
        <polygon points="74,514 600,514 612,530 86,530" fill="#1E293B" stroke={INK} strokeWidth="3.5" />
        <rect x="86" y="530" width="526" height="18" fill="#0F172A" stroke={INK} strokeWidth="3.5" />
        <rect x="115" y="576" width="180" height="162" rx="4" fill="#991B1B" stroke={INK} strokeWidth="3.2" />
        <rect x="315" y="576" width="220" height="74" rx="4" fill="#15803D" stroke={INK} strokeWidth="3.2" />
        <rect x="315" y="664" width="220" height="74" rx="4" fill="#15803D" stroke={INK} strokeWidth="3.2" />
        <circle cx="275" cy="656" r="6" fill="#FACC15" />
        <circle cx="425" cy="613" r="6" fill="#FACC15" />
        <circle cx="425" cy="701" r="6" fill="#FACC15" />

        {/* Gas Stove & Whistling Pressure Cooker */}
        <rect x="255" y="488" width="180" height="26" rx="5" fill="#475569" stroke={INK} strokeWidth="3.2" />
        <circle cx="295" cy="501" r="6" fill="#1E293B" />
        <circle cx="395" cy="501" r="6" fill="#1E293B" />
        <rect x="295" y="422" width="96" height="66" rx="14" fill="#E2E8F0" stroke={INK} strokeWidth="3.5" />
        <rect x="304" y="428" width="24" height="54" rx="6" fill="#FFFFFF" opacity="0.6" />
        <rect x="335" y="402" width="16" height="20" rx="4" fill="#475569" stroke={INK} strokeWidth="2.5" />
        <path d="M250 442 L295 442" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        {cookerSteam && (
          <g opacity="0.68" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2">
            <circle cx="342" cy="375" r="14" />
            <circle cx="354" cy="343" r="20" />
            <circle cx="336" cy="309" r="24" />
          </g>
        )}

        {/* 3D Fridge with Shaded Side Panel & Magnets */}
        <rect x="615" y="255" width="168" height="501" rx="10" fill="#BAE6FD" stroke={INK} strokeWidth="4.5" />
        <rect x="783" y="255" width="32" height="501" rx="6" fill="#7DD3FC" stroke={INK} strokeWidth="4" />
        <line x1="615" y1="425" x2="783" y2="425" stroke={INK} strokeWidth="4" />
        <rect x="632" y="335" width="12" height="54" rx="4" fill="#475569" />
        <rect x="632" y="455" width="12" height="72" rx="4" fill="#475569" />
        <circle cx="712" cy="310" r="10" fill="#EF4444" stroke={INK} strokeWidth="2" />
        <rect x="702" y="340" width="22" height="28" rx="3" fill="#FEF08A" stroke={INK} strokeWidth="2" />
      </g>

      {/* Living Room (Right Half) */}
      <g>
        {/* Wall Photo Frame with Drop Shadow */}
        <g transform="translate(970, 175)">
          <rect x="8" y="10" width="145" height="185" rx="6" fill="#0F172A" opacity="0.14" />
          <rect x="0" y="0" width="145" height="185" rx="6" fill="#FEF3C7" stroke="#78350F" strokeWidth="8" />
          <circle cx="72" cy="72" r="28" fill="#FDE047" stroke={INK} strokeWidth="2.8" />
          <path d="M22 154 L62 110 L95 140 L124 118 L124 166 L22 166 Z" fill="#16A34A" />
        </g>

        {/* Window + Recessed Sill + Pleated Curtains */}
        <g>
          <rect x="1220" y="130" width="460" height="310" rx="10" fill={windowSky} stroke={INK} strokeWidth="5" />
          <line x1="1450" y1="130" x2="1450" y2="440" stroke={INK} strokeWidth="4" />
          <rect x="1205" y="434" width="490" height="18" rx="4" fill="#B45309" stroke={INK} strokeWidth="3.5" />
          {/* Curtain Rod */}
          <rect x="1185" y="108" width="530" height="12" rx="6" fill="#78350F" stroke={INK} strokeWidth="3" />
          {/* Left & Right Pleated Curtains */}
          <path d="M1198 118 L1298 118 L1280 468 L1198 468 Z" fill="#FB7185" stroke={INK} strokeWidth="4" />
          <line x1="1234" y1="122" x2="1228" y2="465" stroke="#E11D48" strokeWidth="4" />
          <line x1="1264" y1="122" x2="1256" y2="465" stroke="#E11D48" strokeWidth="4" />
          <path d="M1606 118 L1706 118 L1706 468 L1624 468 Z" fill="#FB7185" stroke={INK} strokeWidth="4" />
          <line x1="1640" y1="122" x2="1648" y2="465" stroke="#E11D48" strokeWidth="4" />
          <line x1="1672" y1="122" x2="1678" y2="465" stroke="#E11D48" strokeWidth="4" />
        </g>

        {/* Ceiling Fan */}
        <g transform="translate(1420, 62)">
          <rect x="-8" y="-62" width="16" height="62" fill="#475569" stroke={INK} strokeWidth="3" />
          <g transform={`rotate(${fanAngle})`}>
            <rect x="-150" y="-8" width="300" height="16" rx="8" fill="#E2E8F0" stroke={INK} strokeWidth="3" />
            <circle cx="0" cy="0" r="22" fill="#94A3B8" stroke={INK} strokeWidth="3" />
          </g>
        </g>

        {/* Area Rug under Coffee Table */}
        <polygon points="1030,840 1760,840 1710,975 975,975" fill="#93C5FD" stroke={INK} strokeWidth="3.5" />
        <polygon points="1062,856 1728,856 1688,958 1010,958" fill="#DBEAFE" />

        {/* 3D 3-Seater Sofa + Floor Cast Shadow */}
        <ellipse cx="1400" cy="765" rx="420" ry="26" fill="#0F172A" opacity="0.2" />
        <rect x="1020" y="535" width="760" height="150" rx="22" fill="#B45309" stroke={INK} strokeWidth="4.5" />
        {/* 3 Plush Back Cushions */}
        {[1042, 1282, 1522].map((cx) => (
          <rect key={cx} x={cx} y="550" width="224" height="106" rx="16" fill="#D97706" stroke={INK} strokeWidth="3.5" />
        ))}
        <rect x="1040" y="644" width="720" height="84" rx="14" fill="#F59E0B" stroke={INK} strokeWidth="4" />
        <rect x="986" y="596" width="66" height="152" rx="16" fill="#92400E" stroke={INK} strokeWidth="4" />
        <rect x="1748" y="596" width="66" height="152" rx="16" fill="#92400E" stroke={INK} strokeWidth="4" />

        {/* 3D Coffee Table + Newspaper + Steel Chai Cup */}
        <ellipse cx="1410" cy="942" rx="270" ry="18" fill="#0F172A" opacity="0.2" />
        <rect x="1180" y="814" width="24" height="122" fill="#451A03" stroke={INK} strokeWidth="3.5" />
        <rect x="1616" y="814" width="24" height="122" fill="#451A03" stroke={INK} strokeWidth="3.5" />
        <polygon points="1135,774 1665,774 1685,794 1150,794" fill="#92400E" stroke={INK} strokeWidth="4" />
        <rect x="1150" y="794" width="535" height="22" rx="4" fill="#78350F" stroke={INK} strokeWidth="4" />
        {/* Newspaper & Steel Chai Glass */}
        <polygon points="1245,762 1385,762 1405,786 1260,786" fill="#F8FAFC" stroke={INK} strokeWidth="2.8" />
        <rect x="1510" y="746" width="32" height="36" rx="4" fill="#CBD5E1" stroke={INK} strokeWidth="2.8" />
      </g>

      {children}
    </svg>
  );
}
