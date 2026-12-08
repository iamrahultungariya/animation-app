import { BoyRigSvg } from '../BoyRigSvg';
import type { VisemeId } from '../../data/rigContracts';

interface TrainStationSceneProps {
  /** Normalized progress [0, 1) within the 2.5s seamless loop */
  loopT: number;
  /** Elapsed time in seconds (0..10.58) for audio-synced crying intensity */
  timeSec: number;
}

const INK = '#1C1514';

function CloseUpTearStreams({
  cx,
  eyeY,
  loopT,
}: {
  cx: number;
  eyeY: number;
  loopT: number;
}) {
  const t = (loopT * 3.5) % 1;
  const dropY1 = t * 95;
  const dropY2 = ((t + 0.5) % 1) * 95;
  const wobble = Math.sin(loopT * Math.PI * 8) * 4;

  return (
    <g>
      {/* Continuous glossy cartoon tear streams */}
      <path
        d={`M ${cx - 48} ${eyeY + 10} Q ${cx - 58 + wobble} ${eyeY + 55} ${cx - 52} ${eyeY + 105}`}
        fill="none"
        stroke="#38BDF8"
        strokeWidth={13}
        strokeLinecap="round"
        opacity={0.9}
      />
      <path
        d={`M ${cx - 48} ${eyeY + 10} Q ${cx - 56 + wobble} ${eyeY + 55} ${cx - 52} ${eyeY + 105}`}
        fill="none"
        stroke="#BAE6FD"
        strokeWidth={4.5}
        strokeLinecap="round"
        opacity={0.85}
      />
      <path
        d={`M ${cx + 48} ${eyeY + 10} Q ${cx + 58 - wobble} ${eyeY + 55} ${cx + 52} ${eyeY + 105}`}
        fill="none"
        stroke="#38BDF8"
        strokeWidth={13}
        strokeLinecap="round"
        opacity={0.9}
      />
      <path
        d={`M ${cx + 48} ${eyeY + 10} Q ${cx + 56 - wobble} ${eyeY + 55} ${cx + 52} ${eyeY + 105}`}
        fill="none"
        stroke="#BAE6FD"
        strokeWidth={4.5}
        strokeLinecap="round"
        opacity={0.85}
      />
      {/* Falling droplets */}
      <ellipse cx={cx - 52} cy={eyeY + 20 + dropY1} rx={8} ry={11} fill="#7DD3FC" opacity={1 - t * 0.75} />
      <ellipse cx={cx + 52} cy={eyeY + 20 + dropY2} rx={8} ry={11} fill="#7DD3FC" opacity={1 - ((t + 0.5) % 1) * 0.75} />
    </g>
  );
}

export function TrainStationScene({ loopT, timeSec }: TrainStationSceneProps) {
  const theta = loopT * Math.PI * 2;
  const isYelling = timeSec >= 1.45;

  // Subtle close-up chug & shake
  const coachBobY = Math.sin(theta * 4) * (isYelling ? 5 : 2.5);
  const coachTilt = Math.sin(theta * 2) * (isYelling ? 0.35 : 0.15);

  // Seamless parallax scrolling behind & below the close-up train
  const bgPillarShift = -(loopT * 540);
  const fgPlatformShift = -(loopT * 360);
  const cloudShift = -(loopT * 360);

  // Crying mouth & head shake
  const cryViseme: VisemeId = !isYelling ? 'O' : Math.sin(theta * 6) > 0 ? 'A' : 'O';
  const headShakeY = Math.sin(theta * 6) * (isYelling ? 8 : 3);
  const headShakeX = Math.cos(theta * 3) * (isYelling ? 4 : 1);

  return (
    <svg
      viewBox="0 0 1080 1920"
      className="w-full h-full block select-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Sky & Atmospheric Morning Sunlight */}
        <linearGradient id="cuSky" x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="45%" stopColor="#93C5FD" />
          <stop offset="82%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FDE047" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sunBeam" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.34" />
          <stop offset="60%" stopColor="#FEF08A" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#FDE047" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stationWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="65%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="shedRoofGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="65%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="bgHazeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0" />
          <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.32" />
        </linearGradient>

        {/* 3D Coach Gradients */}
        <linearGradient id="cuCoachRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="45%" stopColor="#94A3B8" />
          <stop offset="85%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="cuCoachUpper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="30%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="cuCoachCream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="cuCoachLower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>
        <linearGradient id="cuRedStripe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="35%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>

        {/* 3D Recessed Window Bevel & Interior */}
        <linearGradient id="winBevelOuter" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="winInterior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="60%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="barMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="35%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>

        {/* Platform Perspective Gradients */}
        <linearGradient id="platformFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="18%" stopColor="#94A3B8" />
          <stop offset="55%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="trainCastShadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.62" />
          <stop offset="65%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </linearGradient>

        <clipPath id="singleWinClip">
          <rect x="205" y="795" width="670" height="500" rx="34" />
        </clipPath>
      </defs>

      {/* =========================================================
          1. SCENE: POLISHED STATION VIEW BEHIND TRAIN (y 0..700)
         ========================================================= */}
      <rect x="0" y="0" width="1080" height="800" fill="url(#cuSky)" />

      {/* Warm Sun Halo + Volumetric Sunbeams */}
      <circle cx="920" cy="210" r="175" fill="url(#sunGlow)" />
      <circle cx="920" cy="210" r="68" fill="#FEF9C3" opacity="0.95" />
      <polygon points="1080,0 710,0 220,720 820,720" fill="url(#sunBeam)" />

      {/* Drifting Layered Clouds */}
      <g transform={`translate(${cloudShift}, 0)`}>
        {[160, 560, 960, 1340].map((cx, i) => (
          <g key={i} transform={`translate(${cx}, ${335 + (i % 2) * 48})`} opacity="0.92">
            <ellipse cx="0" cy="6" rx="92" ry="26" fill="#E2E8F0" opacity="0.5" />
            <ellipse cx="0" cy="0" rx="88" ry="28" fill="#FFFFFF" />
            <ellipse cx="-34" cy="-15" rx="46" ry="25" fill="#FFFFFF" />
            <ellipse cx="32" cy="-19" rx="50" ry="28" fill="#FFFFFF" />
          </g>
        ))}
      </g>

      {/* Distant Trees & City Silhouette on Horizon */}
      <path
        d="M 0 548 Q 70 505 140 535 Q 210 492 290 532 Q 370 500 450 538 Q 540 495 620 534 Q 710 502 800 536 Q 890 498 980 535 Q 1035 510 1080 535 L 1080 570 L 0 570 Z"
        fill="#64748B"
        opacity="0.35"
      />

      {/* Overhead Railway Catenary Wires (OHE) */}
      <line x1="0" y1="458" x2="1080" y2="458" stroke="#334155" strokeWidth={2} opacity="0.55" />
      <line x1="0" y1="472" x2="1080" y2="472" stroke="#1E293B" strokeWidth={2.5} opacity="0.65" />

      {/* Distant Platform Wall with Tile Dado & Atmospheric Haze */}
      <rect x="0" y="545" width="1080" height="200" fill="url(#stationWallGrad)" />
      <rect x="0" y="545" width="1080" height="14" fill="#64748B" />
      <rect x="0" y="559" width="1080" height="6" fill="#F8FAFC" opacity="0.5" />
      <rect x="0" y="545" width="1080" height="200" fill="url(#bgHazeGrad)" />

      {/* Scrolling 3D Station Pillars, Lamps, Yellow Board & Clock */}
      <g transform={`translate(${bgPillarShift}, 0)`}>
        {[160, 700, 1240, 1780].map((px, idx) => (
          <g key={idx} transform={`translate(${px}, 0)`}>
            {/* 3D Chamfered Steel Pillar (Front + Side Isometric Face) */}
            <rect x="-20" y="420" width="26" height="310" fill="#64748B" stroke={INK} strokeWidth={3} />
            <rect x="6" y="420" width="16" height="310" fill="#334155" stroke={INK} strokeWidth={3} />
            <rect x="-15" y="424" width="6" height="300" fill="#94A3B8" opacity="0.6" />
            {/* Steel Gusset Truss Brackets */}
            <path d="M -20 482 L -82 420 L -20 420 Z" fill="#475569" stroke={INK} strokeWidth={2.5} />
            <path d="M 22 482 L 84 420 L 22 420 Z" fill="#334155" stroke={INK} strokeWidth={2.5} />

            {/* Warm Station Canopy Tube Light + Glow */}
            <g transform="translate(0, 442)">
              <ellipse cx="0" cy="48" rx="95" ry="65" fill="url(#lampGlow)" />
              <rect x="-42" y="-4" width="84" height="11" rx="5" fill="#FEF9C3" stroke={INK} strokeWidth={2.5} />
            </g>

            {/* Alternate Yellow Station Nameboard & Analog Station Clock */}
            {idx % 2 === 0 ? (
              <g transform="translate(135, 505)">
                <line x1="55" y1="-85" x2="55" y2="0" stroke={INK} strokeWidth={4} />
                <line x1="215" y1="-85" x2="215" y2="0" stroke={INK} strokeWidth={4} />
                <rect x="8" y="8" width="270" height="82" rx="12" fill="#0F172A" opacity="0.28" />
                <rect x="0" y="0" width="270" height="82" rx="12" fill="#FACC15" stroke={INK} strokeWidth={4} />
                <rect x="4" y="4" width="262" height="8" rx="4" fill="#FEF08A" opacity="0.7" />
                <rect x="10" y="10" width="250" height="62" rx="7" fill="none" stroke={INK} strokeWidth={2.2} />
                <text
                  x="135"
                  y="52"
                  textAnchor="middle"
                  fill={INK}
                  fontSize="30"
                  fontWeight="800"
                  fontFamily="'Fredoka', 'Trebuchet MS', sans-serif"
                >
                  PLATFORM 1
                </text>
              </g>
            ) : (
              <g transform="translate(270, 515)">
                <line x1="0" y1="-95" x2="0" y2="-44" stroke={INK} strokeWidth={4} />
                <circle cx="6" cy="6" r="46" fill="#0F172A" opacity="0.28" />
                <circle cx="0" cy="0" r="46" fill="#1E293B" stroke={INK} strokeWidth={3.5} />
                <circle cx="0" cy="0" r="39" fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
                {/* Clock Hour Ticks */}
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <line
                    key={deg}
                    x1="0"
                    y1="-34"
                    x2="0"
                    y2={deg % 90 === 0 ? '-27' : '-31'}
                    stroke="#334155"
                    strokeWidth={deg % 90 === 0 ? 3 : 1.8}
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle cx="0" cy="0" r="4" fill={INK} />
                <line x1="0" y1="0" x2="0" y2="-23" stroke={INK} strokeWidth={3.8} strokeLinecap="round" />
                <line x1="0" y1="0" x2="18" y2="9" stroke="#DC2626" strokeWidth={3.2} strokeLinecap="round" />
                {/* Glass Shine */}
                <path d="M -26 -22 Q -10 -34 14 -28" fill="none" stroke="#FFFFFF" strokeWidth={3} opacity="0.65" strokeLinecap="round" />
              </g>
            )}
          </g>
        ))}
      </g>

      {/* Station Shed Canopy Overhang (3D Roof + Corrugated Edge + Deep Cast Shadow) */}
      <polygon points="0,425 1080,425 1080,350 0,372" fill="url(#shedRoofGrad)" stroke={INK} strokeWidth={4} />
      <line x1="0" y1="382" x2="1080" y2="362" stroke="#94A3B8" strokeWidth={3} opacity="0.45" />
      <rect x="0" y="420" width="1080" height="22" fill="#1E293B" stroke={INK} strokeWidth={3} />
      <rect x="0" y="442" width="1080" height="22" fill="#0F172A" opacity="0.32" />

      {/* =========================================================
          2. BOTTOM PLATFORM (y: 1470..1920) WITH ISOMETRIC TILES
         ========================================================= */}
      <rect x="0" y="1465" width="1080" height="455" fill="url(#platformFloorGrad)" />

      {/* Perspective / Isometric Grout Lines on Platform */}
      <g transform={`translate(${fgPlatformShift}, 0)`} opacity="0.38">
        {Array.from({ length: 12 }).map((_, i) => {
          const xTop = i * 180 - 360;
          const xBot = xTop - 160;
          return (
            <line
              key={i}
              x1={xTop}
              y1={1470}
              x2={xBot}
              y2={1920}
              stroke="#334155"
              strokeWidth={3}
            />
          );
        })}
      </g>
      {/* Horizontal Perspective Tile Lines */}
      <line x1="0" y1="1585" x2="1080" y2="1585" stroke="#475569" strokeWidth={2.5} opacity="0.35" />
      <line x1="0" y1="1730" x2="1080" y2="1730" stroke="#475569" strokeWidth={2.5} opacity="0.35" />

      {/* Yellow Tactile Safety Strip with 3D Bevel */}
      <rect x="0" y="1518" width="1080" height="36" fill="#FACC15" stroke={INK} strokeWidth={3} />
      <rect x="0" y="1518" width="1080" height="7" fill="#FEF08A" />
      <rect x="0" y="1548" width="1080" height="6" fill="#CA8A04" />

      {/* Deep Cast Shadow under Train Coach */}
      <rect x="0" y="1465" width="1080" height="85" fill="url(#trainCastShadow)" />

      {/* =========================================================
          3. CLOSE-UP TRAIN COACH + SINGLE BIG WINDOW (y: 620..1495)
         ========================================================= */}
      <g transform={`translate(540, 1060) rotate(${coachTilt}) translate(-540, ${-1060 + coachBobY})`}>
        {/* 3D Curved Metallic Roof */}
        <path
          d="M -20 675 Q 540 605 1100 675 L 1100 715 L -20 715 Z"
          fill="url(#cuCoachRoof)"
          stroke={INK}
          strokeWidth={5}
        />
        {/* Roof Rain Gutter Shadow */}
        <rect x="-20" y="698" width="1120" height="16" fill="#1E293B" stroke={INK} strokeWidth={3} />

        {/* Upper Blue Coach Band */}
        <rect x="-20" y="712" width="1120" height="72" fill="url(#cuCoachUpper)" stroke={INK} strokeWidth={4} />
        {/* Specular Highlight */}
        <rect x="-20" y="716" width="1120" height="8" fill="#93C5FD" opacity="0.55" />

        {/* Cream Window Band */}
        <rect x="-20" y="784" width="1120" height="530" fill="url(#cuCoachCream)" stroke={INK} strokeWidth={4} />
        {/* Subtle Coach Steel Panel Vertical Seams & Rivets */}
        {[95, 985].map((sx) => (
          <g key={sx}>
            <line x1={sx} y1="712" x2={sx} y2="1475" stroke="#64748B" strokeWidth={3} opacity="0.5" />
            {[745, 840, 960, 1080, 1200, 1380].map((ry) => (
              <circle key={ry} cx={sx - 12} cy={ry} r={3.5} fill="#475569" opacity="0.6" />
            ))}
          </g>
        ))}

        {/* Red Accent Stripe with 3D Top Highlight & Bottom Shadow */}
        <rect x="-20" y="1314" width="1120" height="44" fill="url(#cuRedStripe)" stroke={INK} strokeWidth={4} />
        <rect x="-20" y="1317" width="1120" height="5" fill="#FCA5A5" opacity="0.6" />

        {/* Lower Blue Coach Body + Ribbing */}
        <rect x="-20" y="1358" width="1120" height="122" fill="url(#cuCoachLower)" stroke={INK} strokeWidth={5} />
        <line x1="-20" y1="1395" x2="1100" y2="1395" stroke="#1E40AF" strokeWidth={4} />
        <line x1="-20" y1="1430" x2="1100" y2="1430" stroke="#0F172A" strokeWidth={4} opacity="0.45" />

        {/* =====================================================
            SINGLE BIG RECESSED 3D WINDOW + MAIN CHARACTER
           ===================================================== */}
        {/* Outer 3D Beveled Window Frame */}
        <rect
          x="182"
          y="772"
          width="716"
          height="546"
          rx="44"
          fill="url(#winBevelOuter)"
          stroke={INK}
          strokeWidth={5}
        />
        {/* Inner Window Sill Shadow */}
        <rect
          x="198"
          y="788"
          width="684"
          height="514"
          rx="36"
          fill="#0F172A"
          stroke={INK}
          strokeWidth={4}
        />

        {/* Clipped Window Interior + Character */}
        <g clipPath="url(#singleWinClip)">
          {/* Dark Train Interior Wall & Seat Silhouette */}
          <rect x="205" y="795" width="670" height="500" fill="url(#winInterior)" />
          {/* Interior Overhead Luggage Rack Hint */}
          <rect x="205" y="810" width="670" height="16" fill="#334155" opacity="0.55" />
          {/* Interior Blue Seat Back behind Character */}
          <rect x="235" y="1145" width="610" height="165" rx="28" fill="#1E3A8A" stroke={INK} strokeWidth={4} />
          <rect x="255" y="1160" width="570" height="18" rx="8" fill="#3B82F6" opacity="0.35" />

          {/* Main Character Close-Up (BoyRigSvg - Aarav) */}
          <foreignObject x="205" y="795" width="670" height="500">
            <div style={{ width: 670, height: 500, overflow: 'hidden', position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  left: -75 + headShakeX,
                  top: -52 + headShakeY,
                  width: 820,
                  height: 990,
                }}
              >
                <BoyRigSvg
                  svgId="train-closeup-boy"
                  className="w-full h-full"
                  viewOverride="front"
                  pose="static"
                  disableStoreMotion
                  expression="sad"
                  viseme={cryViseme}
                  outfit="varsity"
                  variant="aarav"
                />
              </div>
            </div>
          </foreignObject>

          {/* Glossy Close-Up Tears */}
          <CloseUpTearStreams cx={540 + headShakeX} eyeY={1028 + headShakeY} loopT={loopT} />

          {/* Interior Top Cast Shadow */}
          <rect x="205" y="795" width="670" height="32" fill="#000000" opacity="0.35" />

          {/* 3D Horizontal Window Bars (exact 70px equal spacing: 1095, 1165, 1235) */}
          {[1095, 1165, 1235].map((by) => (
            <g key={by}>
              {/* Shadow cast behind bar */}
              <rect x="205" y={by + 10} width="670" height="14" fill="#000000" opacity="0.32" />
              {/* Cylindrical metallic bar */}
              <rect x="202" y={by} width="676" height="16" fill="url(#barMetal)" stroke={INK} strokeWidth={3} />
            </g>
          ))}

          {/* Subtle Diagonal Glass Reflection */}
          <polygon points="240,795 360,795 205,1120 205,940" fill="#FFFFFF" opacity="0.09" />
          <polygon points="410,795 455,795 230,1295 205,1295 205,1235" fill="#FFFFFF" opacity="0.06" />
        </g>

        {/* Crisp Inner Window Frame Stroke */}
        <rect x="205" y="795" width="670" height="500" rx="34" fill="none" stroke={INK} strokeWidth={5} />

        {/* Comic Yelling Sound Arcs at Window Top */}
        {isYelling && (
          <g
            opacity={0.8 + Math.sin(theta * 8) * 0.2}
            stroke="#EF4444"
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
          >
            <path d="M 480 655 Q 540 612 600 655" />
            <path d="M 445 615 Q 540 555 635 615" />
          </g>
        )}
      </g>
    </svg>
  );
}
