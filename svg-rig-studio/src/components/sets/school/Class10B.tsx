import type { ReactNode } from 'react';
import { CeilingFanLayer, SchoolDeskBenchLayer } from '../../scenery/SharedSceneProps';

const INK = '#1C1514';

export interface Class10BProps {
  lighting?: 'day' | 'evening';
  fanAngle?: number;
  isFanSpinning?: boolean;
  children?: ReactNode;
}

/**
 * Class 10-B Classroom (`1920x1080`):
 * 2.5D corner perspective, notice board, chalk-dusted blackboard with tray & duster,
 * teacher podium, non-overlapping SchoolDeskBenchLayer rows, 3D CeilingFanLayer, sunlight beams.
 */
export function Class10B({
  lighting = 'day',
  fanAngle = 0,
  isFanSpinning = true,
  children,
}: Class10BProps) {
  const isEvening = lighting === 'evening';
  const wallFill = isEvening ? '#FDE68A' : '#FEF9C3';
  const sideWallFill = isEvening ? '#FCD34D' : '#FEF08A';
  const skyFill = isEvening ? '#FDBA74' : '#BAE6FD';

  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Class 10-B Classroom">
      {/* Main Wall + Ceiling Cornice */}
      <rect x="0" y="0" width="1920" height="760" fill={wallFill} />
      <rect x="0" y="0" width="1920" height="24" fill={sideWallFill} stroke={INK} strokeWidth="3.5" />

      {/* Left & Right 2.5D Classroom Return Walls */}
      <polygon points="0,0 115,34 115,742 0,810" fill={sideWallFill} stroke={INK} strokeWidth="4" />
      <polygon points="1920,0 1480,34 1480,742 1920,860" fill={sideWallFill} stroke={INK} strokeWidth="4" />

      {/* Classroom Floor + Perspective Tile Grid + Baseboard */}
      <polygon points="115,742 1480,742 1920,860 1920,1080 0,1080 0,810" fill="#CBD5E1" stroke={INK} strokeWidth="4" />
      <rect x="115" y="722" width="1365" height="22" fill="#92400E" stroke={INK} strokeWidth="3.5" />
      {[320, 620, 920, 1220].map((fx) => (
        <line key={fx} x1={fx} y1="744" x2={fx - 135} y2="1080" stroke="#94A3B8" strokeWidth="2.5" opacity="0.55" />
      ))}

      {/* Class 10-B Timetable / Notice Pinboard (Left Wall) */}
      <g transform="translate(145, 160)">
        <rect x="6" y="8" width="135" height="175" rx="6" fill="#0F172A" opacity="0.14" />
        <rect x="0" y="0" width="135" height="175" rx="6" fill="#D97706" stroke="#78350F" strokeWidth="8" />
        <rect x="14" y="18" width="52" height="66" rx="3" fill="#F8FAFC" stroke={INK} strokeWidth="2" />
        <rect x="74" y="24" width="46" height="56" rx="3" fill="#FEF08A" stroke={INK} strokeWidth="2" />
        <rect x="20" y="96" width="96" height="58" rx="3" fill="#BAE6FD" stroke={INK} strokeWidth="2" />
      </g>

      {/* Green Chalkboard with 3D Frame, Chalk Tray & Duster */}
      <g>
        <rect x="342" y="132" width="968" height="378" rx="10" fill="#0F172A" opacity="0.14" />
        <rect x="330" y="118" width="968" height="374" rx="10" fill="#14532D" stroke="#78350F" strokeWidth="16" />
        <text x="380" y="202" fill="#F8FAFC" fontSize="34" fontWeight="700" fontFamily="sans-serif" opacity="0.92">
          Maths — Ex 4.2 (Theorem · 4 Marks)
        </text>
        <line x1="380" y1="240" x2="950" y2="240" stroke="#E2E8F0" strokeWidth="4" opacity="0.65" />
        <line x1="380" y1="292" x2="870" y2="292" stroke="#E2E8F0" strokeWidth="4" opacity="0.55" />
        <line x1="380" y1="344" x2="750" y2="344" stroke="#E2E8F0" strokeWidth="4" opacity="0.5" />
        {/* Wooden Chalk Tray + Chalks + Duster */}
        <rect x="322" y="486" width="984" height="22" rx="4" fill="#92400E" stroke={INK} strokeWidth="3.5" />
        <rect x="430" y="472" width="74" height="16" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.5" />
        <rect x="530" y="478" width="28" height="8" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
        <rect x="568" y="478" width="24" height="8" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="1.5" />
      </g>

      {/* Side Wall Recessed Window + Sunlight Beams */}
      <g>
        <polygon points="1540,145 1845,115 1845,515 1540,485" fill={skyFill} stroke="#78350F" strokeWidth="10" />
        <line x1="1692" y1="130" x2="1692" y2="500" stroke={INK} strokeWidth="4" />
        <line x1="1540" y1="315" x2="1845" y2="315" stroke={INK} strokeWidth="4" />
        <polygon points="1540,485 1845,515 1340,1080 860,1080" fill="#FEF08A" opacity="0.16" />
      </g>

      {/* New 3D Perspective Ceiling Fan */}
      <CeilingFanLayer x={820} y={24} scale={1.22} angle={fanAngle} isSpinning={isFanSpinning} />

      {/* Teacher's Wooden Podium (Left — clear of student benches) */}
      <g transform="translate(124, 548)">
        <ellipse cx="75" cy="212" rx="82" ry="12" fill="#0F172A" opacity="0.18" />
        <rect x="14" y="24" width="118" height="182" rx="4" fill="#78350F" stroke={INK} strokeWidth="4" />
        <polygon points="0,0 138,0 150,24 12,24" fill="#B45309" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        <rect x="32" y="-12" width="76" height="12" rx="3" fill="#2563EB" stroke={INK} strokeWidth="2.5" />
      </g>

      {/* Clear 2.5D School Desk (Front) + Bench Seat (Rear) in 2x2 Grid */}
      <SchoolDeskBenchLayer x={315} y={565} scale={0.92} withBooks bagColor="#1E3A8A" />
      <SchoolDeskBenchLayer x={910} y={565} scale={0.92} withBooks bagColor="#DC2626" />
      <SchoolDeskBenchLayer x={275} y={775} scale={1.04} withBooks bagColor="#15803D" />
      <SchoolDeskBenchLayer x={915} y={775} scale={1.04} withBooks={false} bagColor="#475569" />

      {children}
    </svg>
  );
}
