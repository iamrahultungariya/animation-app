import type { ReactNode } from 'react';

const INK = '#1C1514';

export interface RoomKitchenProps {
  lighting?: 'day' | 'evening' | 'night';
  cookerSteam?: boolean;
  children?: ReactNode;
}

/**
 * Dedicated Verma Residence Kitchen (`1920x1080`):
 * 2.5D side return wall, tiled backsplash, upper masala/dabba shelf, stainless sink & tap,
 * 2-burner gas stove with whistling pressure cooker, tiffin dabba stack, and 3D fridge.
 */
export function RoomKitchen({
  lighting = 'day',
  cookerSteam = true,
  children,
}: RoomKitchenProps) {
  const isNight = lighting === 'night';
  const isEvening = lighting === 'evening';
  const wallFill = isNight ? '#1E293B' : isEvening ? '#FEF3C7' : '#F5F5F4';
  const sideWallFill = isNight ? '#0F172A' : isEvening ? '#FDE68A' : '#E7E5E4';
  const floorFill = isNight ? '#0F172A' : '#E2E8F0';
  const windowSky = isNight ? '#0F172A' : isEvening ? '#FDBA74' : '#BAE6FD';

  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Verma Kitchen">
      {/* Main Wall & Ceiling Cornice */}
      <rect x="0" y="0" width="1920" height="760" fill={wallFill} />
      <rect x="0" y="0" width="1920" height="24" fill={sideWallFill} stroke={INK} strokeWidth="3.5" />

      {/* Right 2.5D Return Wall */}
      <polygon points="1810,24 1920,0 1920,835 1810,758" fill={sideWallFill} stroke={INK} strokeWidth="4" />

      {/* Floor + Perspective Tile Lines + Baseboard */}
      <polygon points="0,758 1810,758 1920,835 1920,1080 0,1080" fill={floorFill} stroke={INK} strokeWidth="4" />
      <rect x="0" y="740" width="1810" height="22" fill="#64748B" stroke={INK} strokeWidth="3.5" />
      {[320, 680, 1040, 1400, 1740].map((fx) => (
        <line key={fx} x1={fx} y1="762" x2={fx - 120} y2="1080" stroke="#94A3B8" strokeWidth="2.5" opacity="0.45" />
      ))}

      {/* Kitchen Tiled Backsplash */}
      <rect x="80" y="360" width="1190" height="165" fill="#E0F2FE" stroke={INK} strokeWidth="3.5" />
      {[200, 320, 440, 560, 680, 800, 920, 1040, 1160].map((tx) => (
        <line key={tx} x1={tx} y1="360" x2={tx} y2="525" stroke="#BAE6FD" strokeWidth="2.5" />
      ))}
      <line x1="80" y1="442" x2="1270" y2="442" stroke="#BAE6FD" strokeWidth="2.5" />

      {/* Kitchen Window (Center-Right) */}
      <g>
        <rect x="815" y="118" width="380" height="224" rx="10" fill={windowSky} stroke="#78350F" strokeWidth="8" />
        <line x1="1005" y1="118" x2="1005" y2="342" stroke={INK} strokeWidth="3.8" />
        <line x1="815" y1="230" x2="1195" y2="230" stroke={INK} strokeWidth="3.8" />
        <rect x="800" y="336" width="410" height="16" rx="4" fill="#92400E" stroke={INK} strokeWidth="3" />
      </g>

      {/* Upper Wall Steel Dabba & Spice Shelf + Cast Shadow */}
      <g>
        <rect x="135" y="274" width="585" height="14" fill="#0F172A" opacity="0.16" />
        <rect x="135" y="256" width="585" height="18" rx="4" fill="#92400E" stroke={INK} strokeWidth="3.5" />
        {[165, 255, 345, 445, 535, 625].map((dx, i) => (
          <g key={dx}>
            <rect
              x={dx}
              y={184 + (i % 2) * 16}
              width="58"
              height={72 - (i % 2) * 16}
              rx="6"
              fill={i === 2 ? '#DC2626' : i === 4 ? '#16A34A' : '#CBD5E1'}
              stroke={INK}
              strokeWidth="3"
            />
            <rect x={dx - 4} y={178 + (i % 2) * 16} width="66" height="11" rx="3" fill="#475569" stroke={INK} strokeWidth="2.5" />
          </g>
        ))}
      </g>

      {/* Main Granite Kitchen Counter & Lower Cabinets */}
      <g>
        <ellipse cx="675" cy="770" rx="610" ry="18" fill="#0F172A" opacity="0.18" />
        <rect x="85" y="544" width="1180" height="214" fill="#334155" stroke={INK} strokeWidth="4.2" />
        <rect x="85" y="544" width="1180" height="14" fill="#0F172A" opacity="0.24" />

        {/* Granite Top Slab with 3D Bevel */}
        <polygon points="72,512 1272,512 1286,530 85,530" fill="#1E293B" stroke={INK} strokeWidth="3.8" />
        <rect x="85" y="530" width="1201" height="18" fill="#0F172A" stroke={INK} strokeWidth="3.5" />

        {/* Cabinet Doors */}
        <rect x="115" y="576" width="240" height="162" rx="6" fill="#991B1B" stroke={INK} strokeWidth="3.2" />
        <rect x="380" y="576" width="240" height="162" rx="6" fill="#991B1B" stroke={INK} strokeWidth="3.2" />
        <rect x="650" y="576" width="280" height="74" rx="5" fill="#15803D" stroke={INK} strokeWidth="3.2" />
        <rect x="650" y="664" width="280" height="74" rx="5" fill="#15803D" stroke={INK} strokeWidth="3.2" />
        <rect x="960" y="576" width="270" height="162" rx="6" fill="#15803D" stroke={INK} strokeWidth="3.2" />
        <circle cx="332" cy="656" r="6" fill="#FACC15" />
        <circle cx="404" cy="656" r="6" fill="#FACC15" />
        <circle cx="790" cy="613" r="6" fill="#FACC15" />
        <circle cx="790" cy="701" r="6" fill="#FACC15" />

        {/* Stainless Sink & Gooseneck Tap (Left) */}
        <g transform="translate(175, 438)">
          <ellipse cx="95" cy="78" rx="84" ry="12" fill="#94A3B8" stroke={INK} strokeWidth="3" />
          <path d="M95 72 L95 20 Q95 -2 118 2 Q132 6 132 24" fill="none" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
          <path d="M95 72 L95 20 Q95 -2 118 2 Q132 6 132 24" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* 2-Burner Gas Stove & Whistling Pressure Cooker (Center) */}
        <g transform="translate(650, 400)">
          <rect x="0" y="88" width="265" height="26" rx="5" fill="#475569" stroke={INK} strokeWidth="3.2" />
          <circle cx="52" cy="101" r="7" fill="#1E293B" />
          <circle cx="212" cy="101" r="7" fill="#1E293B" />
          <rect x="52" y="22" width="110" height="66" rx="14" fill="#E2E8F0" stroke={INK} strokeWidth="3.5" />
          <rect x="64" y="28" width="26" height="54" rx="6" fill="#FFFFFF" opacity="0.6" />
          <rect x="98" y="2" width="18" height="20" rx="4" fill="#475569" stroke={INK} strokeWidth="2.5" />
          <path d="M4 44 L52 44" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          {cookerSteam && (
            <g opacity="0.7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2">
              <circle cx="107" cy="-24" r="14" />
              <circle cx="120" cy="-58" r="20" />
              <circle cx="102" cy="-94" r="24" />
            </g>
          )}
        </g>

        {/* Steel Tiffin Box on Counter (Right) */}
        <g transform="translate(1055, 422)">
          <rect x="8" y="18" width="76" height="72" rx="10" fill="#CBD5E1" stroke={INK} strokeWidth="3.2" />
          <line x1="8" y1="44" x2="84" y2="44" stroke={INK} strokeWidth="2.4" />
          <line x1="8" y1="68" x2="84" y2="68" stroke={INK} strokeWidth="2.4" />
          <rect x="4" y="8" width="84" height="14" rx="6" fill="#E2E8F0" stroke={INK} strokeWidth="3.2" />
          <path d="M28 8 C28 -6 64 -6 64 8" fill="none" stroke={INK} strokeWidth="3" />
        </g>
      </g>

      {/* 3D Fridge (Right) with Shaded Side Panel & Magnets */}
      <g transform="translate(1380, 200)">
        <ellipse cx="135" cy="564" rx="145" ry="18" fill="#0F172A" opacity="0.2" />
        <rect x="0" y="0" width="220" height="558" rx="12" fill="#BAE6FD" stroke={INK} strokeWidth="4.5" />
        <rect x="220" y="6" width="42" height="552" rx="6" fill="#7DD3FC" stroke={INK} strokeWidth="4" />
        <line x1="0" y1="190" x2="220" y2="190" stroke={INK} strokeWidth="4" />
        <rect x="22" y="96" width="14" height="64" rx="4" fill="#475569" />
        <rect x="22" y="232" width="14" height="84" rx="4" fill="#475569" />
        <circle cx="132" cy="68" r="11" fill="#EF4444" stroke={INK} strokeWidth="2.4" />
        <rect x="116" y="102" width="28" height="34" rx="4" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
      </g>

      {children}
    </svg>
  );
}
