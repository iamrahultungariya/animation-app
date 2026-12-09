const INK = '#1C1514';

export type BackgroundStudentVariant =
  | 'boy_spiky'
  | 'boy_parted'
  | 'girl_braids'
  | 'girl_ponytail';

/**
 * 3D Perspective Ceiling Fan (`260x130` local space, ceiling anchor at `x=0, y=0`).
 * Uses horizontal ellipse foreshortening (`scaleY(0.28)`) + curved Bezier blades + motion blur arcs.
 */
export function CeilingFanLayer({
  x = 0,
  y = 0,
  scale = 1,
  angle = 0,
  isSpinning = true,
}: {
  x?: number;
  y?: number;
  scale?: number;
  angle?: number;
  isSpinning?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ceiling Canopy Cup */}
      <path d="M-24 0 Q0 -4 24 0 L16 14 L-16 14 Z" fill="#E2E8F0" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
      {/* Downrod */}
      <rect x="-6" y="14" width="12" height="36" fill="#94A3B8" stroke={INK} strokeWidth="3" />

      {/* 3D Foreshortened Blade Plane */}
      <g transform="translate(0, 56) scale(1, 0.28)">
        {isSpinning && (
          <circle
            cx="0"
            cy="0"
            r="164"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="12"
            strokeDasharray="64 44"
            opacity="0.45"
          />
        )}
        <g transform={`rotate(${angle})`}>
          {[0, 120, 240].map((deg) => (
            <g key={deg} transform={`rotate(${deg})`}>
              {/* Metal Blade Arm */}
              <rect x="26" y="-7" width="32" height="14" rx="4" fill="#64748B" stroke={INK} strokeWidth="4" />
              {/* Tapered Curved Bezier Blade */}
              <path
                d="M50 -16 C92 -22 142 -20 174 -10 C182 -4 182 8 174 14 C142 22 92 20 50 14 Z"
                fill="#F8FAFC"
                stroke={INK}
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M64 -10 C102 -14 140 -12 166 -4"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </g>

      {/* 3D Motor Dome + Brass Trim (on top of blade roots) */}
      <ellipse cx="0" cy="60" rx="36" ry="16" fill="#CBD5E1" stroke={INK} strokeWidth="3.2" />
      <path d="M-36 56 C-36 42 36 42 36 56 L36 62 C36 74 -36 74 -36 62 Z" fill="#F8FAFC" stroke={INK} strokeWidth="3.2" />
      <ellipse cx="0" cy="64" rx="28" ry="8" fill="#D97706" stroke={INK} strokeWidth="2.4" />
    </g>
  );
}

/**
 * 2.5D Indian School Desk + Rear Bench Seat (`470x215` local space).
 * Unambiguously separates the front writing desk from the rear bench seat & backrest facing forward.
 */
export function SchoolDeskBenchLayer({
  x = 0,
  y = 0,
  scale = 1,
  withBooks = true,
  bagColor = '#1E3A8A',
}: {
  x?: number;
  y?: number;
  scale?: number;
  withBooks?: boolean;
  bagColor?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ground Contact Shadow */}
      <ellipse cx="235" cy="196" rx="225" ry="18" fill="#0F172A" opacity="0.18" />

      {/* ── REAR BENCH SEAT & BACKREST (Where Students Sit) ── */}
      <g>
        {/* Bench Back Legs */}
        <rect x="44" y="96" width="16" height="96" rx="3" fill="#475569" stroke={INK} strokeWidth="3" />
        <rect x="404" y="96" width="16" height="96" rx="3" fill="#475569" stroke={INK} strokeWidth="3" />
        {/* Wooden Seat Plank (3D chamfer) */}
        <polygon points="34,116 432,116 444,132 22,132" fill="#D97706" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <rect x="22" y="132" width="422" height="14" rx="4" fill="#92400E" stroke={INK} strokeWidth="3.2" />
        {/* Rear Backrest Rail */}
        <rect x="40" y="64" width="14" height="54" fill="#475569" stroke={INK} strokeWidth="3" />
        <rect x="410" y="64" width="14" height="54" fill="#475569" stroke={INK} strokeWidth="3" />
        <rect x="28" y="62" width="410" height="28" rx="6" fill="#B45309" stroke={INK} strokeWidth="3.5" />
      </g>

      {/* ── FRONT WRITING DESK (Faces Forward Toward Blackboard) ── */}
      <g>
        {/* Front Steel Desk Legs */}
        <rect x="30" y="34" width="18" height="156" rx="3" fill="#334155" stroke={INK} strokeWidth="3.2" />
        <rect x="418" y="34" width="18" height="156" rx="3" fill="#334155" stroke={INK} strokeWidth="3.2" />
        {/* Under-Desk Book Shelf */}
        <rect x="48" y="68" width="370" height="26" rx="3" fill="#78350F" stroke={INK} strokeWidth="3" />
        {/* Slanted 3D Wooden Desk Top */}
        <polygon points="18,12 448,12 462,36 4,36" fill="#F59E0B" stroke={INK} strokeWidth="3.8" strokeLinejoin="round" />
        <rect x="4" y="36" width="458" height="14" rx="4" fill="#B45309" stroke={INK} strokeWidth="3.5" />

        {/* Hanging School Backpack on Side Hook */}
        <g transform="translate(442, 42)">
          <path d="M0 0 Q18 4 16 26 L16 86 Q16 98 2 98 L-10 98 L-10 18 Z" fill={bagColor} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="-4" y="48" width="16" height="28" rx="4" fill="#3B82F6" stroke={INK} strokeWidth="2.4" />
        </g>

        {/* Optional Open Notebook & Pen */}
        {withBooks && (
          <g transform="translate(88, 4)">
            <polygon points="0,12 88,6 96,22 8,28" fill="#F8FAFC" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
            <line x1="44" y1="9" x2="52" y2="25" stroke="#94A3B8" strokeWidth="2" />
            <line x1="112" y1="16" x2="146" y2="12" stroke="#2563EB" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
}

/**
 * Reusable Background Indian School Student (`120x250` local space, feet at `y=236`).
 * Provides 4 distinct face/hair/uniform variants for lively assembly & classroom crowds.
 */
export function BackgroundStudentLayer({
  x = 0,
  y = 0,
  scale = 1,
  variant = 'boy_spiky',
  pose = 'namaste',
  view = 'front',
}: {
  x?: number;
  y?: number;
  scale?: number;
  variant?: BackgroundStudentVariant;
  pose?: 'stand' | 'namaste';
  view?: 'front' | 'back';
}) {
  const isGirl = variant === 'girl_braids' || variant === 'girl_ponytail';
  const skin =
    variant === 'boy_spiky'
      ? '#F4BA8F'
      : variant === 'girl_braids'
        ? '#F7C6A3'
        : '#FCD5B5';
  const hair = variant === 'boy_parted' ? '#2B1E1A' : '#1E293B';
  const heightShift = variant === 'boy_spiky' ? -6 : variant === 'girl_braids' ? 4 : 0;

  return (
    <g transform={`translate(${x}, ${y + heightShift}) scale(${scale})`}>
      {/* Ground Contact Shadow */}
      <ellipse cx="60" cy="238" rx="34" ry="8" fill="#0F172A" opacity="0.2" />

      {/* Shoes & White Socks */}
      <rect x="42" y="210" width="12" height="16" fill="#F8FAFC" stroke={INK} strokeWidth="2.4" />
      <rect x="66" y="210" width="12" height="16" fill="#F8FAFC" stroke={INK} strokeWidth="2.4" />
      <path d="M36 226 L56 226 L58 236 L34 236 Z" fill="#1E293B" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M64 226 L84 226 L86 236 L62 236 Z" fill="#1E293B" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />

      {/* Navy Trousers or Pinafore Skirt */}
      {isGirl ? (
        <path
          d="M36 146 L84 146 L94 198 Q60 206 26 198 Z"
          fill="#1E3A8A"
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ) : (
        <g>
          <rect x="38" y="148" width="20" height="64" rx="5" fill="#1E3A8A" stroke={INK} strokeWidth="3" />
          <rect x="62" y="148" width="20" height="64" rx="5" fill="#1E3A8A" stroke={INK} strokeWidth="3" />
          <rect x="38" y="144" width="44" height="18" fill="#1E3A8A" stroke={INK} strokeWidth="2.8" />
        </g>
      )}

      {/* White Shirt (+ Navy/Amber Tie in Front View) */}
      <path
        d="M34 94 Q60 88 86 94 L90 148 L30 148 Z"
        fill="#F8FAFC"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {view === 'front' && (
        <>
          <polygon points="56,96 64,96 66,134 60,142 54,134" fill="#1E3A8A" stroke={INK} strokeWidth="2" />
          <line x1="56" y1="112" x2="64" y2="108" stroke="#F59E0B" strokeWidth="2.5" />
        </>
      )}

      {/* Arms */}
      {pose === 'namaste' ? (
        <g>
          <path d="M34 98 Q22 122 48 124" fill="none" stroke="#F8FAFC" strokeWidth="11" strokeLinecap="round" />
          <path d="M34 98 Q22 122 48 124" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M86 98 Q98 122 72 124" fill="none" stroke="#F8FAFC" strokeWidth="11" strokeLinecap="round" />
          <path d="M86 98 Q98 122 72 124" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          {view === 'front' && (
            <path d="M52 108 Q60 98 68 108 L64 128 L56 128 Z" fill={skin} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          )}
        </g>
      ) : (
        <g>
          <path d="M32 98 L24 148" stroke="#F8FAFC" strokeWidth="10" strokeLinecap="round" />
          <path d="M32 98 L24 148" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M88 98 L96 148" stroke="#F8FAFC" strokeWidth="10" strokeLinecap="round" />
          <path d="M88 98 L96 148" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="152" r="6" fill={skin} stroke={INK} strokeWidth="2.4" />
          <circle cx="96" cy="152" r="6" fill={skin} stroke={INK} strokeWidth="2.4" />
        </g>
      )}

      {/* Neck & Head */}
      <rect x="53" y="76" width="14" height="18" rx="4" fill={skin} stroke={INK} strokeWidth="2.6" />
      {variant === 'girl_braids' && (
        <g>
          <path d="M32 54 Q20 84 26 112" fill="none" stroke={hair} strokeWidth="10" strokeLinecap="round" />
          <path d="M88 54 Q100 84 94 112" fill="none" stroke={hair} strokeWidth="10" strokeLinecap="round" />
          <circle cx="26" cy="108" r="4.5" fill="#F8FAFC" stroke={INK} strokeWidth="2" />
          <circle cx="94" cy="108" r="4.5" fill="#F8FAFC" stroke={INK} strokeWidth="2" />
        </g>
      )}
      {variant === 'girl_ponytail' && (
        <g>
          <path d="M84 40 Q108 42 104 82 Q98 96 88 86 Z" fill={hair} stroke={INK} strokeWidth="2.8" />
          <circle cx="84" cy="40" r="5" fill="#F8FAFC" stroke={INK} strokeWidth="2" />
        </g>
      )}

      {view === 'back' ? (
        /* Back of Head (facing away toward assembly stage) */
        <g>
          <ellipse cx="60" cy="54" rx="28" ry="29" fill={hair} stroke={INK} strokeWidth="3" />
          <path d="M40 72 Q60 80 80 72" fill="none" stroke={INK} strokeWidth="2.2" opacity="0.45" />
          {variant === 'boy_spiky' && (
            <path d="M36 32 L46 16 L58 24 L70 15 L82 32" fill={hair} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          )}
          {variant === 'girl_ponytail' && (
            <g>
              <circle cx="60" cy="48" r="6" fill="#F8FAFC" stroke={INK} strokeWidth="2" />
              <path d="M54 52 Q60 88 56 106 Q60 110 64 106 Q60 88 66 52 Z" fill={hair} stroke={INK} strokeWidth="2.4" />
            </g>
          )}
        </g>
      ) : (
        <>
          <ellipse cx="60" cy="54" rx="28" ry="29" fill={skin} stroke={INK} strokeWidth="3" />
          {/* Facial Expression (Calm Neutral / Closed Eyes for Prayer) */}
          {pose === 'namaste' ? (
            <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none">
              <path d="M44 54 Q49 58 54 54" />
              <path d="M66 54 Q71 58 76 54" />
            </g>
          ) : (
            <g>
              <circle cx="49" cy="53" r="3.2" fill={INK} />
              <circle cx="71" cy="53" r="3.2" fill={INK} />
            </g>
          )}
          <path d="M55 66 Q60 70 65 66" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

          {/* Hair Crown */}
          {variant === 'boy_spiky' ? (
            <path
              d="M32 48 Q30 22 46 24 L54 14 L64 24 L76 16 L80 28 Q90 32 88 48 Q74 34 60 36 Q46 34 32 48 Z"
              fill={hair}
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          ) : variant === 'boy_parted' ? (
            <path
              d="M32 50 Q32 22 60 22 Q88 22 88 50 Q72 34 48 38 Q38 42 32 50 Z"
              fill={hair}
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M32 50 Q32 22 60 22 Q88 22 88 50 Q74 34 60 38 Q46 34 32 50 Z"
              fill={hair}
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          )}
        </>
      )}
    </g>
  );
}

/**
 * Standalone `1920x1080` Showcase SVG for inspecting all Phase A shared components.
 */
export function SharedKitPhaseAShowcaseSvg({ fanAngle = 0, isSpinning = true }: { fanAngle?: number; isSpinning?: boolean }) {
  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Phase A Shared Realism Kit">
      <rect x="0" y="0" width="1920" height="1080" fill="#F8FAFC" />
      <rect x="0" y="510" width="1920" height="18" fill="#E2E8F0" stroke={INK} strokeWidth="3" />

      {/* 3D Perspective Ceiling Fan */}
      <g>
        <rect x="110" y="40" width="520" height="390" rx="18" fill="#FEF9C3" stroke={INK} strokeWidth="3.5" />
        <CeilingFanLayer x={370} y={40} scale={1.45} angle={fanAngle} isSpinning={isSpinning} />
        <text x="370" y="405" textAnchor="middle" fill={INK} fontSize="22" fontWeight="700" fontFamily="sans-serif">
          3D Perspective Ceiling Fan
        </text>
      </g>

      {/* Clear Front Desk + Rear Bench Seat */}
      <g>
        <SchoolDeskBenchLayer x={740} y={180} scale={1.08} withBooks bagColor="#1E3A8A" />
        <SchoolDeskBenchLayer x={1310} y={180} scale={1.08} withBooks={false} bagColor="#DC2626" />
        <text x="1280" y="455" textAnchor="middle" fill={INK} fontSize="22" fontWeight="700" fontFamily="sans-serif">
          2.5D School Desk (Front) + Bench Seat (Rear)
        </text>
      </g>

      {/* 4 Background Student Variants */}
      <g>
        <BackgroundStudentLayer x={230} y={620} scale={1.42} variant="boy_spiky" pose="namaste" />
        <BackgroundStudentLayer x={590} y={620} scale={1.42} variant="boy_parted" pose="stand" />
        <BackgroundStudentLayer x={950} y={620} scale={1.42} variant="girl_braids" pose="namaste" />
        <BackgroundStudentLayer x={1310} y={620} scale={1.42} variant="girl_ponytail" pose="stand" />
        <text x="960" y="1025" textAnchor="middle" fill={INK} fontSize="22" fontWeight="700" fontFamily="sans-serif">
          4 Distinct Uniform Student Variants (Namaste &amp; Stand)
        </text>
      </g>
    </svg>
  );
}
