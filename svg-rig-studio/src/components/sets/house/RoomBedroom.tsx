import type { ReactNode } from 'react';

const INK = '#1C1514';

export interface RoomBedroomProps {
  lighting?: 'day' | 'evening' | 'night';
  sheetLift?: number;
  showMissingSock?: boolean;
  children?: ReactNode;
}

/**
 * Aarav's Bedroom (Verma Residence, `1920x1080`):
 * 2.5D room corner perspective, baseboard, ceiling cornice, recessed window with sunlight beam,
 * curved study desk + angled chair + desk lamp + NCERT stack, 3D bed + bedside night-table + chappals.
 */
export function RoomBedroom({
  lighting = 'day',
  sheetLift = 0,
  showMissingSock = false,
  children,
}: RoomBedroomProps) {
  const isNight = lighting === 'night';
  const isEvening = lighting === 'evening';
  const wallFill = isNight ? '#1E293B' : isEvening ? '#FDE68A' : '#FEF3C7';
  const sideWallFill = isNight ? '#0F172A' : isEvening ? '#FCD34D' : '#FDE68A';
  const floorFill = isNight ? '#0F172A' : '#E2E8F0';
  const windowSky = isNight ? '#0F172A' : isEvening ? '#FDBA74' : '#BAE6FD';
  const sheetPivotAngle = sheetLift * 0.135;
  const sheetLiftRatio = Math.min(1, Math.max(0, sheetLift / 45));

  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Aarav Bedroom">
      <defs>
        <linearGradient id="bedroom-wall-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.10" />
          <stop offset="55%" stopColor="#0F172A" stopOpacity="0" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="bedroom-floor-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.20" />
          <stop offset="45%" stopColor="#0F172A" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="bedroom-sunbeam" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      {/* Back Wall & Ceiling Cornice (Far Distance) */}
      <rect x="0" y="0" width="1920" height="760" fill={wallFill} />
      <rect x="0" y="0" width="1920" height="760" fill="url(#bedroom-wall-depth)" />
      <rect x="0" y="0" width="1920" height="24" fill={sideWallFill} stroke={INK} strokeWidth="3.5" />

      {/* Left 2.5D Return Wall + Corner Ambient Occlusion */}
      <polygon points="0,0 115,36 115,744 0,810" fill={sideWallFill} stroke={INK} strokeWidth="4" />
      <rect x="115" y="24" width="28" height="720" fill="#0F172A" opacity="0.08" />

      {/* Floor + Perspective Tile Lines + Depth Gradient + Wooden Baseboard */}
      <polygon points="115,744 1920,744 1920,1080 0,1080 0,810" fill={floorFill} stroke={INK} strokeWidth="4" />
      <polygon points="115,744 1920,744 1920,1080 0,1080 0,810" fill="url(#bedroom-floor-depth)" />
      <rect x="115" y="726" width="1805" height="22" fill="#92400E" stroke={INK} strokeWidth="3.5" />
      {[360, 720, 1080, 1440, 1800].map((fx) => (
        <line key={fx} x1={fx} y1="748" x2={fx - 130} y2="1080" stroke="#94A3B8" strokeWidth="2.5" opacity="0.5" />
      ))}

      {/* Woven Bedside Rug with Shadow */}
      <polygon points="730,860 1440,860 1370,985 640,985" fill="#F59E0B" stroke={INK} strokeWidth="3.8" />
      <polygon points="755,876 1412,876 1354,968 675,968" fill="#FBBF24" />

      {/* Pair of Bedside Slippers */}
      <g transform="translate(865, 815)">
        <ellipse cx="32" cy="24" rx="28" ry="11" fill="#2563EB" stroke={INK} strokeWidth="3" />
        <path d="M18 16 Q32 8 46 16" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="96" cy="28" rx="28" ry="11" fill="#2563EB" stroke={INK} strokeWidth="3" />
        <path d="M82 20 Q96 12 110 20" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Recessed Window + Sky + Sunlight Beam */}
      <g>
        <rect x="1294" y="142" width="424" height="344" rx="10" fill="#0F172A" opacity="0.14" />
        <rect x="1266" y="118" width="448" height="364" rx="12" fill="#92400E" stroke={INK} strokeWidth="4.5" />
        <rect x="1286" y="138" width="408" height="324" rx="6" fill={windowSky} stroke={INK} strokeWidth="4" />
        <path d="M1288 460 Q1360 390 1450 420 Q1540 370 1630 415 L1692 430 L1692 460 Z" fill="#16A34A" opacity="0.5" />
        <line x1="1490" y1="138" x2="1490" y2="462" stroke="#78350F" strokeWidth="10" />
        <line x1="1490" y1="138" x2="1490" y2="462" stroke={INK} strokeWidth="3.5" />
        <line x1="1286" y1="300" x2="1694" y2="300" stroke="#78350F" strokeWidth="10" />
        <line x1="1286" y1="300" x2="1694" y2="300" stroke={INK} strokeWidth="3.5" />
        <rect x="1252" y="472" width="476" height="22" rx="5" fill="#B45309" stroke={INK} strokeWidth="4" />
        {!isNight && (
          <g>
            <polygon points="1286,482 1694,482 1320,1080 740,1080" fill="url(#bedroom-sunbeam)" />
            <circle cx="1360" cy="610" r="3" fill="#FEF9C3" opacity="0.55" />
            <circle cx="1220" cy="690" r="2.2" fill="#FEF9C3" opacity="0.45" />
            <circle cx="1140" cy="760" r="2.8" fill="#FEF9C3" opacity="0.4" />
          </g>
        )}
      </g>

      {/* Framed Wall Poster with Drop Shadow */}
      <g transform="translate(460, 145)">
        <rect x="10" y="12" width="160" height="210" rx="6" fill="#0F172A" opacity="0.16" />
        <rect x="0" y="0" width="160" height="210" rx="6" fill="#1E3A8A" stroke="#78350F" strokeWidth="8" />
        <rect x="14" y="16" width="132" height="178" rx="4" fill="#3B82F6" />
        <circle cx="80" cy="90" r="36" fill="#FACC15" stroke={INK} strokeWidth="3" />
        <rect x="34" y="146" width="92" height="12" rx="4" fill="#E0F2FE" />
      </g>

      {/* Wall Clock (7:08 AM) with Drop Shadow */}
      <g transform="translate(880, 185)">
        <circle cx="8" cy="10" r="70" fill="#0F172A" opacity="0.16" />
        <circle cx="0" cy="0" r="70" fill="#334155" stroke={INK} strokeWidth="4.5" />
        <circle cx="0" cy="0" r="58" fill="#FFFFFF" stroke={INK} strokeWidth="3.5" />
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1="0" y1="-48" x2="0" y2="-40" stroke={INK} strokeWidth="4" transform={`rotate(${a})`} />
        ))}
        <circle cx="0" cy="0" r="5" fill={INK} />
        <line x1="0" y1="0" x2="-26" y2="16" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <line x1="0" y1="0" x2="24" y2="-34" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* 3D Study Desk + Desk Lamp + NCERT Stack + Clear Angled Chair */}
      <g>
        <ellipse cx="375" cy="765" rx="260" ry="18" fill="#0F172A" opacity="0.18" />
        {/* Desk Legs & Drawer Pedestal */}
        <rect x="155" y="556" width="28" height="202" fill="#78350F" stroke={INK} strokeWidth="4" />
        <rect x="440" y="556" width="150" height="202" fill="#92400E" stroke={INK} strokeWidth="4" />
        <rect x="590" y="556" width="28" height="202" fill="#78350F" stroke={INK} strokeWidth="4" />
        <rect x="456" y="576" width="118" height="48" rx="4" fill="#B45309" stroke={INK} strokeWidth="3" />
        <circle cx="515" cy="600" r="5" fill="#FACC15" stroke={INK} strokeWidth="2" />
        <rect x="456" y="638" width="118" height="58" rx="4" fill="#B45309" stroke={INK} strokeWidth="3" />
        <circle cx="515" cy="667" r="5" fill="#FACC15" stroke={INK} strokeWidth="2" />

        {/* 3D Desk Top + Overhang Shadow */}
        <rect x="145" y="556" width="470" height="10" fill="#0F172A" opacity="0.18" />
        <polygon points="130,524 606,524 624,542 146,542" fill="#B45309" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <rect x="146" y="542" width="478" height="18" rx="4" fill="#78350F" stroke={INK} strokeWidth="4" />

        {/* Curved Study Lamp */}
        <g transform="translate(178, 430)">
          <ellipse cx="22" cy="92" rx="22" ry="6" fill="#334155" stroke={INK} strokeWidth="2.8" />
          <path d="M18 90 Q10 42 36 22" fill="none" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <path d="M26 16 L54 28 L42 46 L16 32 Z" fill="#FACC15" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        </g>

        {/* NCERT Book Stack (3D spines + page edges) */}
        <g transform="translate(72, 0)">
          <rect x="180" y="492" width="130" height="32" rx="4" fill="#2563EB" stroke={INK} strokeWidth="3.2" />
          <rect x="292" y="496" width="14" height="24" fill="#F8FAFC" />
          <rect x="190" y="462" width="120" height="30" rx="4" fill="#EF4444" stroke={INK} strokeWidth="3.2" />
          <rect x="294" y="466" width="12" height="22" fill="#F8FAFC" />
          <rect x="198" y="436" width="110" height="26" rx="4" fill="#10B981" stroke={INK} strokeWidth="3.2" />
        </g>

        {/* Pen Holder */}
        <rect x="520" y="480" width="38" height="44" rx="5" fill="#E2E8F0" stroke={INK} strokeWidth="3" />
        <line x1="532" y1="480" x2="526" y2="454" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" />
        <line x1="546" y1="480" x2="554" y2="456" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />

        {/* Ergonomic Study Chair (Pulled slightly out in front of knee space — no leg clash) */}
        <g transform="translate(275, 616)">
          <ellipse cx="70" cy="176" rx="76" ry="12" fill="#0F172A" opacity="0.2" />
          <rect x="18" y="88" width="14" height="86" rx="3" fill="#451A03" stroke={INK} strokeWidth="3.2" />
          <rect x="108" y="88" width="14" height="86" rx="3" fill="#451A03" stroke={INK} strokeWidth="3.2" />
          {/* Curved Backrest */}
          <path d="M16 4 Q70 -6 124 4 L120 62 Q70 56 20 62 Z" fill="#B45309" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
          {/* Cushioned Seat */}
          <polygon points="8,68 132,68 142,88 0,88" fill="#2563EB" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      </g>

      {/* 3D Single Bed + Crumpled Bezier Blanket + Cast Shadow */}
      <g>
        <ellipse cx="1115" cy="778" rx="365" ry="26" fill="#0F172A" opacity="0.22" />

        {/* Wooden Headboard (Right) & Side Depth */}
        <rect x="1396" y="445" width="44" height="295" rx="8" fill="#78350F" stroke={INK} strokeWidth="4.5" />
        <rect x="1440" y="458" width="32" height="282" rx="6" fill="#5C2D12" stroke={INK} strokeWidth="4" />

        {/* Bed Base Frame + Side Return */}
        <rect x="765" y="650" width="650" height="90" rx="10" fill="#78350F" stroke={INK} strokeWidth="4.5" />
        <rect x="1415" y="644" width="56" height="96" rx="8" fill="#5C2D12" stroke={INK} strokeWidth="4" />
        <rect x="787" y="740" width="30" height="34" fill="#451A03" stroke={INK} strokeWidth="3.5" />
        <rect x="1378" y="740" width="30" height="34" fill="#451A03" stroke={INK} strokeWidth="3.5" />

        {/* Mattress Top & Side Thickness */}
        <polygon points="780,582 1415,582 1455,606 800,606" fill="#FFFFFF" stroke={INK} strokeWidth="3.8" />
        <rect x="780" y="606" width="635" height="48" rx="6" fill="#E2E8F0" stroke={INK} strokeWidth="4" />

        {/* Plump Pillow with Seam */}
        <rect x="1254" y="544" width="146" height="54" rx="18" fill="#CBD5E1" />
        <rect x="1246" y="534" width="148" height="54" rx="18" fill="#FFFFFF" stroke={INK} strokeWidth="3.8" />

        {/* Under-Sheet Reveal Shadow (appears as corner lifts) */}
        <path
          d="M782 606 L1200 606 L1200 662 L782 662 Z"
          fill="#0F172A"
          opacity={(0.08 + sheetLiftRatio * 0.24).toFixed(2)}
        />

        {/* Movable Crumpled Bezier Bedsheet (hinged at right mattress edge 1210,585 — never floats in air) */}
        <g transform={`rotate(${sheetPivotAngle.toFixed(2)} 1210 585)`}>
          <path
            d="M785 585 C885 552 1085 560 1210 585 C1222 630 1228 675 1222 715 C1065 730 885 725 780 706 Z"
            fill="#3B82F6"
            stroke={INK}
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <path
            d="M792 588 C890 562 1080 568 1204 588 L1208 648 C1050 662 885 658 788 644 Z"
            fill="#60A5FA"
          />
          <path
            d="M875 618 Q965 636 1095 612 M845 668 Q980 684 1155 662"
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        {showMissingSock && (
          <path d="M845 648 L875 648 L887 670 L849 670 Z" fill="#1E293B" stroke={INK} strokeWidth="3" />
        )}
      </g>

      {/* Bedside Night-Table + Table Lamp + Alarm Clock + Water Glass */}
      <g transform="translate(1515, 588)">
        <ellipse cx="82" cy="186" rx="92" ry="14" fill="#0F172A" opacity="0.2" />
        <rect x="0" y="18" width="145" height="164" rx="6" fill="#78350F" stroke={INK} strokeWidth="4" />
        <rect x="145" y="24" width="24" height="158" rx="4" fill="#5C2D12" stroke={INK} strokeWidth="3.5" />
        <polygon points="-8,0 156,0 172,18 0,18" fill="#B45309" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        <rect x="16" y="34" width="112" height="44" rx="4" fill="#92400E" stroke={INK} strokeWidth="3" />
        <circle cx="72" cy="56" r="5" fill="#FACC15" stroke={INK} strokeWidth="2" />
        {/* Bedside Lamp */}
        <path d="M96 -28 L128 -28 L138 -2 L86 -2 Z" fill="#FDE047" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <rect x="108" y="-2" width="8" height="10" fill="#475569" />
        {/* Alarm Clock & Steel Glass */}
        <circle cx="38" cy="-14" r="14" fill="#EF4444" stroke={INK} strokeWidth="2.8" />
        <circle cx="38" cy="-14" r="9" fill="#FFFFFF" />
        <rect x="64" y="-20" width="16" height="20" rx="2" fill="#CBD5E1" stroke={INK} strokeWidth="2.2" />
      </g>

      {children}

      {/* Near-Distance Foreground Depth Framing (Doorframe Edge + Soft Floor Vignette) */}
      <g pointerEvents="none">
        <rect x="0" y="0" width="38" height="1080" fill="#451A03" opacity="0.88" />
        <rect x="38" y="0" width="14" height="1080" fill="#0F172A" opacity="0.22" />
        <polygon points="1790,1080 1920,910 1920,1080" fill="#0F172A" opacity="0.22" />
        <rect x="0" y="1020" width="1920" height="60" fill="#0F172A" opacity="0.14" />
      </g>
    </svg>
  );
}
