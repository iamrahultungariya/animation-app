import type { ReactNode } from 'react';

const INK = '#1C1514';

export interface RoomEntryHallProps {
  lighting?: 'day' | 'evening' | 'night';
  /** 0 = closed, 1 = swung open inward on left hinge */
  doorOpen?: number;
  sockInShoe?: boolean;
  children?: ReactNode;
}

/**
 * Verma Residence Entry Hall (`1920x1080`):
 * Real-life scaled doorway (340x525), left-hinged inward swing revealing sunlit porch,
 * diagonal floor light beam when open, chest-height switchboard, waist-height shoe rack,
 * key hook, and umbrella stand.
 */
export function RoomEntryHall({
  lighting = 'day',
  doorOpen = 0,
  sockInShoe = true,
  children,
}: RoomEntryHallProps) {
  const isNight = lighting === 'night';
  const isEvening = lighting === 'evening';
  const wallFill = isNight ? '#1E293B' : isEvening ? '#FCD34D' : '#FDE68A';
  const sideWallFill = isNight ? '#0F172A' : isEvening ? '#F59E0B' : '#FCD34D';
  const floorFill = isNight ? '#0F172A' : '#E2E8F0';
  const outdoorSky = isNight ? '#0F172A' : isEvening ? '#FDBA74' : '#BAE6FD';
  const doorScaleX = Math.max(0.14, 1 - doorOpen * 0.86);

  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Entry Hall">
      {/* Main Wall + Ceiling Cornice */}
      <rect x="0" y="0" width="1920" height="780" fill={wallFill} />
      <rect x="0" y="0" width="1920" height="24" fill={sideWallFill} stroke={INK} strokeWidth="3.5" />

      {/* Left & Right 2.5D Hallway Return Walls */}
      <polygon points="0,0 185,44 185,758 0,842" fill={sideWallFill} stroke={INK} strokeWidth="4" />
      <polygon points="1920,0 1735,44 1735,758 1920,842" fill={sideWallFill} stroke={INK} strokeWidth="4" />

      {/* Floor + Perspective Tile Lines + Wooden Baseboard */}
      <polygon points="185,758 1735,758 1920,842 1920,1080 0,1080 0,842" fill={floorFill} stroke={INK} strokeWidth="4" />
      <rect x="185" y="740" width="1550" height="22" fill="#92400E" stroke={INK} strokeWidth="3.5" />
      {[380, 680, 960, 1240, 1540].map((fx) => (
        <line key={fx} x1={fx} y1="762" x2={fx + (fx - 960) * 0.24} y2="1080" stroke="#94A3B8" strokeWidth="2.5" opacity="0.5" />
      ))}

      {/* Wall Key & Bag Hook Rack (Left) */}
      <g transform="translate(335, 350)">
        <rect x="4" y="6" width="175" height="26" rx="6" fill="#0F172A" opacity="0.15" />
        <rect x="0" y="0" width="175" height="26" rx="6" fill="#78350F" stroke={INK} strokeWidth="3.5" />
        <circle cx="42" cy="13" r="6" fill="#FACC15" stroke={INK} strokeWidth="2" />
        <circle cx="132" cy="13" r="6" fill="#FACC15" stroke={INK} strokeWidth="2" />
        {/* Hung Brass House Key */}
        <circle cx="42" cy="30" r="7" fill="none" stroke="#D97706" strokeWidth="3" />
        <line x1="42" y1="37" x2="42" y2="54" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Chest-Height Switchboard */}
      <g transform="translate(632, 430)">
        <rect x="5" y="6" width="76" height="102" rx="8" fill="#0F172A" opacity="0.14" />
        <rect x="0" y="0" width="76" height="102" rx="8" fill="#F8FAFC" stroke={INK} strokeWidth="3.8" />
        <rect x="16" y="24" width="18" height="52" rx="3" fill="#CBD5E1" stroke={INK} strokeWidth="2.5" />
        <rect x="42" y="24" width="18" height="52" rx="3" fill="#CBD5E1" stroke={INK} strokeWidth="2.5" />
      </g>

      {/* Real-Life Scaled Main Doorway (340x525) */}
      <g>
        {/* Outer Wooden Jamb & Threshold */}
        <rect x="774" y="217" width="372" height="541" rx="6" fill="#5C2D12" stroke={INK} strokeWidth="4.5" />
        <rect x="790" y="233" width="340" height="525" fill={outdoorSky} stroke={INK} strokeWidth="4" />

        {/* Outdoor Porch View Revealed When Open */}
        <rect x="790" y="688" width="340" height="70" fill="#CBD5E1" stroke={INK} strokeWidth="3.2" />
        <path d="M980 688 L990 645 L1035 645 L1045 688 Z" fill="#C2410C" stroke={INK} strokeWidth="3" />
        <circle cx="1012" cy="632" r="22" fill="#16A34A" stroke={INK} strokeWidth="3" />

        {/* Diagonal Morning Sunlight Beam When Door Open */}
        {doorOpen > 0.05 && !isNight && (
          <polygon
            points="790,758 1130,758 1280,1080 640,1080"
            fill="#FEF08A"
            opacity={Math.min(0.24, doorOpen * 0.35)}
          />
        )}

        {/* Left-Hinged Wooden Door (Swings inward on left hinge x=790) */}
        <g transform={`translate(790, 233) scale(${doorScaleX}, 1) translate(-790, -233)`}>
          <rect x="790" y="233" width="340" height="525" fill="#7C2D12" stroke={INK} strokeWidth="4.5" />
          {/* Upper & Lower Beveled Wood Panels */}
          <rect x="822" y="268" width="276" height="175" rx="6" fill="#9A3412" stroke={INK} strokeWidth="3.2" />
          <rect x="822" y="472" width="276" height="245" rx="6" fill="#9A3412" stroke={INK} strokeWidth="3.2" />
          {/* Peephole & Brass Handle */}
          <circle cx="960" cy="355" r="7" fill="#CBD5E1" stroke={INK} strokeWidth="2.4" />
          <circle cx="1096" cy="494" r="11" fill="#FBBF24" stroke={INK} strokeWidth="2.8" />
        </g>

        {/* Door Threshold Step */}
        <rect x="770" y="756" width="380" height="14" rx="3" fill="#92400E" stroke={INK} strokeWidth="3" />
      </g>

      {/* Umbrella Stand Beside Door (Right) */}
      <g transform="translate(1176, 615)">
        <ellipse cx="26" cy="148" rx="30" ry="7" fill="#0F172A" opacity="0.18" />
        <path d="M8 46 L44 46 L40 144 L12 144 Z" fill="#475569" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M22 46 L22 14 Q22 2 32 4" fill="none" stroke="#DC2626" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Proportional Woven Doormat with Cast Shadow */}
      <ellipse cx="962" cy="856" rx="182" ry="34" fill="#0F172A" opacity="0.18" />
      <ellipse cx="960" cy="850" rx="175" ry="32" fill="#166534" stroke={INK} strokeWidth="3.8" />
      <ellipse cx="960" cy="850" rx="146" ry="21" fill="#22C55E" opacity="0.35" />

      {/* Waist-Height Compact 3D Shoe Rack + Scuffed School Shoes + Second Sock */}
      <g transform="translate(1275, 570)">
        <ellipse cx="165" cy="204" rx="175" ry="15" fill="#0F172A" opacity="0.2" />
        <rect x="0" y="0" width="310" height="188" rx="8" fill="#78350F" stroke={INK} strokeWidth="4.2" />
        <rect x="310" y="10" width="24" height="178" rx="4" fill="#5C2D12" stroke={INK} strokeWidth="3.8" />
        <line x1="0" y1="94" x2="310" y2="94" stroke={INK} strokeWidth="3.5" />
        {/* School Shoes */}
        <path d="M36 62 L98 62 L112 82 L30 82 Z" fill="#1E293B" stroke={INK} strokeWidth="3" />
        <path d="M126 62 L188 62 L202 82 L120 82 Z" fill="#1E293B" stroke={INK} strokeWidth="3" />
        {sockInShoe && (
          <path d="M48 36 L74 36 L78 62 L46 62 Z" fill="#0F172A" stroke={INK} strokeWidth="2.6" />
        )}
        {/* Lower Shelf Chappals */}
        <rect x="40" y="152" width="74" height="14" rx="5" fill="#2563EB" stroke={INK} strokeWidth="2.6" />
        <rect x="132" y="152" width="74" height="14" rx="5" fill="#2563EB" stroke={INK} strokeWidth="2.6" />
      </g>

      {children}
    </svg>
  );
}
