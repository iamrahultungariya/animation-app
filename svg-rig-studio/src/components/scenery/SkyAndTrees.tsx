import { useId } from 'react';

const INK = '#1C1514';

export type SceneryLighting = 'morning' | 'day' | 'evening' | 'night';

interface SkyPalette {
  top: string;
  bottom: string;
  sunFill: string;
  sunGlow: string;
  sunY: number;
  sunX: number;
  cloudFill: string;
  cloudShadow: string;
  hillFar: string;
  hillNear: string;
  starOpacity: number;
}

const SKY_PALETTES: Record<SceneryLighting, SkyPalette> = {
  morning: {
    top: '#7DD3FC',
    bottom: '#FEF3C7',
    sunFill: '#FEF08A',
    sunGlow: '#FDE68A',
    sunX: 1540,
    sunY: 210,
    cloudFill: '#FFFBEB',
    cloudShadow: '#FDE68A',
    hillFar: '#93C5FD',
    hillNear: '#4ADE80',
    starOpacity: 0,
  },
  day: {
    top: '#38BDF8',
    bottom: '#E0F2FE',
    sunFill: '#FEF08A',
    sunGlow: '#BAE6FD',
    sunX: 1480,
    sunY: 135,
    cloudFill: '#FFFFFF',
    cloudShadow: '#DBEAFE',
    hillFar: '#7DD3FC',
    hillNear: '#22C55E',
    starOpacity: 0,
  },
  evening: {
    top: '#7C3AED',
    bottom: '#FDBA74',
    sunFill: '#FB923C',
    sunGlow: '#FDBA74',
    sunX: 1440,
    sunY: 345,
    cloudFill: '#FFEDD5',
    cloudShadow: '#FDBA74',
    hillFar: '#A78BFA',
    hillNear: '#15803D',
    starOpacity: 0.25,
  },
  night: {
    top: '#0F172A',
    bottom: '#1E293B',
    sunFill: '#F8FAFC',
    sunGlow: '#94A3B8',
    sunX: 1520,
    sunY: 165,
    cloudFill: '#475569',
    cloudShadow: '#334155',
    hillFar: '#1E293B',
    hillNear: '#064E3B',
    starOpacity: 0.85,
  },
};

function CartoonCloud({
  x,
  y,
  scale = 1,
  fill,
  shadow,
}: {
  x: number;
  y: number;
  scale?: number;
  fill: string;
  shadow: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        d="M-110 24 Q-122 -6 -90 -16 Q-76 -52 -34 -48 Q-10 -78 36 -56 Q82 -60 96 -20 Q130 -10 120 24 Z"
        fill={shadow}
        stroke={INK}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M-104 16 Q-114 -8 -86 -16 Q-72 -48 -32 -44 Q-10 -72 34 -52 Q76 -55 90 -18 Q120 -10 112 16 Z"
        fill={fill}
      />
    </g>
  );
}

/**
 * Reusable sky + horizon treeline layer (`1920x700` upper band inside `1920x1080` sets).
 */
export function SkyBackdropLayer({
  lighting = 'day',
  cloudOffset = 0,
  horizonY = 660,
}: {
  lighting?: SceneryLighting;
  cloudOffset?: number;
  horizonY?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const pal = SKY_PALETTES[lighting];
  const gradId = `sky-grad-${uid}`;
  const shift = ((cloudOffset % 2200) + 2200) % 2200;

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={pal.top} />
          <stop offset="100%" stopColor={pal.bottom} />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1920" height={horizonY + 20} fill={`url(#${gradId})`} />

      {pal.starOpacity > 0 && (
        <g opacity={pal.starOpacity} fill="#FEF9C3">
          {[
            [180, 90, 3],
            [420, 140, 2.5],
            [690, 75, 3.5],
            [980, 115, 2.5],
            [1210, 65, 3],
            [1710, 120, 3.2],
            [310, 210, 2],
            [860, 195, 2.2],
            [1340, 185, 2.5],
          ].map(([sx, sy, r], idx) => (
            <circle key={idx} cx={sx} cy={sy} r={r} />
          ))}
        </g>
      )}

      {/* Sun / Moon */}
      <g>
        <circle cx={pal.sunX} cy={pal.sunY} r="94" fill={pal.sunGlow} opacity="0.28" />
        <circle cx={pal.sunX} cy={pal.sunY} r="62" fill={pal.sunGlow} opacity="0.45" />
        <circle cx={pal.sunX} cy={pal.sunY} r="44" fill={pal.sunFill} stroke={INK} strokeWidth="3.2" />
      </g>

      {/* Drifting Cartoon Clouds */}
      <g transform={`translate(${shift - 300}, 0)`}>
        <CartoonCloud x={340} y={145} scale={0.95} fill={pal.cloudFill} shadow={pal.cloudShadow} />
        <CartoonCloud x={960} y={108} scale={1.15} fill={pal.cloudFill} shadow={pal.cloudShadow} />
        <CartoonCloud x={1620} y={175} scale={0.85} fill={pal.cloudFill} shadow={pal.cloudShadow} />
        <CartoonCloud x={2180} y={135} scale={1.0} fill={pal.cloudFill} shadow={pal.cloudShadow} />
      </g>

      {/* Far Rishipur Hill & Distant Treeline */}
      <path
        d={`M0 ${horizonY} L0 ${horizonY - 95} Q240 ${horizonY - 155} 520 ${horizonY - 100} Q840 ${horizonY - 165} 1180 ${horizonY - 95} Q1560 ${horizonY - 150} 1920 ${horizonY - 90} L1920 ${horizonY} Z`}
        fill={pal.hillFar}
        opacity="0.72"
      />
      <path
        d={`M0 ${horizonY} L0 ${horizonY - 46} Q180 ${horizonY - 78} 380 ${horizonY - 44} Q620 ${horizonY - 88} 890 ${horizonY - 42} Q1160 ${horizonY - 82} 1450 ${horizonY - 45} Q1720 ${horizonY - 78} 1920 ${horizonY - 40} L1920 ${horizonY} Z`}
        fill={pal.hillNear}
        stroke={INK}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
    </g>
  );
}

/**
 * Reusable organic foliage cluster (3-tone cel shading: shadow -> mid -> sunlit leaf tips).
 */
function FoliageCluster({
  cx,
  cy,
  rx,
  ry,
  dark,
  mid,
  light,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  dark: string;
  mid: string;
  light: string;
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Main Scalloped Organic Crown */}
      <path
        d={`M${-rx} ${ry * 0.18}
           C${-rx * 1.05} ${-ry * 0.42}, ${-rx * 0.62} ${-ry * 0.92}, ${-rx * 0.18} ${-ry * 0.84}
           C${0} ${-ry * 1.08}, ${rx * 0.45} ${-ry * 1.04}, ${rx * 0.62} ${-ry * 0.72}
           C${rx * 1.04} ${-ry * 0.62}, ${rx * 1.08} ${-ry * 0.05}, ${rx * 0.86} ${ry * 0.36}
           C${rx * 0.56} ${ry * 0.76}, ${0} ${ry * 0.74}, ${-rx * 0.34} ${ry * 0.62}
           C${-rx * 0.82} ${ry * 0.7}, ${-rx * 1.02} ${ry * 0.44}, ${-rx} ${ry * 0.18} Z`}
        fill={dark}
        stroke={INK}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Mid-Tone Leaf Mass */}
      <path
        d={`M${-rx * 0.84} ${ry * 0.04}
           C${-rx * 0.84} ${-ry * 0.45}, ${-rx * 0.48} ${-ry * 0.82}, ${-rx * 0.12} ${-ry * 0.76}
           C${rx * 0.06} ${-ry * 0.96}, ${rx * 0.46} ${-ry * 0.9}, ${rx * 0.6} ${-ry * 0.6}
           C${rx * 0.9} ${-ry * 0.48}, ${rx * 0.88} ${0}, ${rx * 0.64} ${ry * 0.28}
           C${rx * 0.32} ${ry * 0.48}, ${-rx * 0.36} ${ry * 0.46}, ${-rx * 0.84} ${ry * 0.04} Z`}
        fill={mid}
      />
      {/* Top Sunlit Leaf Highlight */}
      <path
        d={`M${-rx * 0.56} ${-ry * 0.26}
           C${-rx * 0.46} ${-ry * 0.66}, ${-rx * 0.1} ${-ry * 0.76}, ${rx * 0.16} ${-ry * 0.76}
           C${rx * 0.44} ${-ry * 0.74}, ${rx * 0.64} ${-ry * 0.48}, ${rx * 0.52} ${-ry * 0.22}
           C${rx * 0.24} ${-ry * 0.1}, ${-rx * 0.28} ${-ry * 0.08}, ${-rx * 0.56} ${-ry * 0.26} Z`}
        fill={light}
        opacity="0.78"
      />
      {/* Leaf Notch Texture Lines */}
      <path
        d={`M${-rx * 0.42} ${ry * 0.1} Q${-rx * 0.22} ${-ry * 0.08} ${-rx * 0.08} ${ry * 0.08}
           M${rx * 0.14} ${-ry * 0.16} Q${rx * 0.34} ${-ry * 0.32} ${rx * 0.52} ${-ry * 0.12}`}
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.45"
      />
    </g>
  );
}

/**
 * Detailed, cohesive Indian Gulmohar Tree (`560x620` local space, base at `x=280, y=592`).
 * Features root-flared bark trunk, branching limbs peeking through canopy, green compound foliage under-layer,
 * and layered scarlet-orange-gold floral clusters.
 */
export function GulmoharTreeLayer({
  x = 0,
  y = 0,
  scale = 1,
  swayDeg = 0,
}: {
  x?: number;
  y?: number;
  scale?: number;
  swayDeg?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft Ground Cast Shadow */}
      <ellipse cx="282" cy="594" rx="160" ry="22" fill="#0F172A" opacity="0.2" />

      {/* Root-Flared Bark Trunk & Forking Limbs */}
      <path
        d="M214 592 Q245 552 248 455 Q250 385 236 340 L166 254 L190 240 L256 312 L274 218 L302 222 L298 314 L378 246 L398 266 L316 348 Q308 445 318 545 Q324 576 352 592 Z"
        fill="#6D3B1A"
        stroke={INK}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      {/* 3D Lit Side of Bark + Grain */}
      <path
        d="M254 585 Q264 475 262 355 L288 355 Q286 475 294 585 Z"
        fill="#92400E"
      />
      <path
        d="M266 560 Q272 470 269 390 M294 548 Q296 465 292 400 M246 430 Q254 415 262 426"
        fill="none"
        stroke="#451A03"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Multi-Layered Organic Canopy */}
      <g transform={`rotate(${swayDeg} 280 330)`}>
        {/* Deep Back Green Compound Leaves */}
        <FoliageCluster cx={145} cy={248} rx={92} ry={66} dark="#14532D" mid="#15803D" light="#22C55E" />
        <FoliageCluster cx={418} cy={246} rx={92} ry={66} dark="#14532D" mid="#15803D" light="#22C55E" />
        <FoliageCluster cx={280} cy={236} rx={118} ry={76} dark="#14532D" mid="#166534" light="#16A34A" />

        {/* Secondary Visible Branch Tips */}
        <path
          d="M210 275 L155 225 M345 270 L405 222"
          stroke="#5C2D12"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Layered Gulmohar Scarlet & Orange Blossom Clusters */}
        <FoliageCluster cx={136} cy={205} rx={86} ry={58} dark="#B91C1C" mid="#DC2626" light="#F97316" />
        <FoliageCluster cx={426} cy={206} rx={86} ry={58} dark="#B91C1C" mid="#EA580C" light="#FB923C" />
        <FoliageCluster cx={215} cy={148} rx={95} ry={64} dark="#B91C1C" mid="#EA580C" light="#FB923C" />
        <FoliageCluster cx={348} cy={146} rx={94} ry={62} dark="#991B1B" mid="#DC2626" light="#F97316" />
        <FoliageCluster cx={282} cy={112} rx={102} ry={64} dark="#DC2626" mid="#F97316" light="#FDBA74" />
        <FoliageCluster cx={282} cy={196} rx={96} ry={54} dark="#B91C1C" mid="#EA580C" light="#FB923C" />

        {/* Tiny 4-Petal Blossom Sprinkles */}
        {[
          [165, 192],
          [246, 132],
          [314, 106],
          [384, 168],
          [285, 188],
          [198, 212],
          [352, 214],
        ].map(([bx, by], i) => (
          <g key={i} transform={`translate(${bx}, ${by})`}>
            <circle cx="-5" cy="0" r="4.5" fill="#FDE047" stroke={INK} strokeWidth="1.4" />
            <circle cx="5" cy="0" r="4.5" fill="#FB923C" stroke={INK} strokeWidth="1.4" />
            <circle cx="0" cy="-5" r="4.5" fill="#FEF08A" stroke={INK} strokeWidth="1.4" />
            <circle cx="0" cy="5" r="4.5" fill="#F97316" stroke={INK} strokeWidth="1.4" />
            <circle cx="0" cy="0" r="2.5" fill="#DC2626" />
          </g>
        ))}
      </g>
    </g>
  );
}

/**
 * Cohesive Indian Neem or Tall Ashoka Tree (`440x580` local space).
 */
export function NeemAshokaTreeLayer({
  x = 0,
  y = 0,
  scale = 1,
  variant = 'neem',
  swayDeg = 0,
}: {
  x?: number;
  y?: number;
  scale?: number;
  variant?: 'neem' | 'ashoka';
  swayDeg?: number;
}) {
  if (variant === 'ashoka') {
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <ellipse cx="220" cy="560" rx="82" ry="16" fill="#0F172A" opacity="0.2" />
        <path
          d="M196 560 Q206 490 205 370 L235 370 Q234 490 246 560 Z"
          fill="#6D3B1A"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <rect x="212" y="380" width="12" height="174" fill="#92400E" />
        <g transform={`rotate(${swayDeg} 220 420)`}>
          {/* Tiered Ashoka Leaf Cones */}
          <FoliageCluster cx={220} cy={350} rx={96} ry={66} dark="#14532D" mid="#15803D" light="#22C55E" />
          <FoliageCluster cx={220} cy={272} rx={84} ry={62} dark="#14532D" mid="#16A34A" light="#4ADE80" />
          <FoliageCluster cx={220} cy={196} rx={68} ry={58} dark="#15803D" mid="#16A34A" light="#4ADE80" />
          <FoliageCluster cx={220} cy={122} rx={48} ry={52} dark="#15803D" mid="#22C55E" light="#86EFAC" />
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="222" cy="560" rx="128" ry="18" fill="#0F172A" opacity="0.2" />
      <path
        d="M188 560 Q202 515 202 420 Q202 365 192 330 L146 266 L168 252 L208 304 L222 238 L244 242 L238 308 L286 254 L306 270 L248 338 Q242 425 250 520 Q254 548 268 560 Z"
        fill="#6D3B1A"
        stroke={INK}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path d="M214 554 Q218 455 216 345 L234 345 Q232 455 238 554 Z" fill="#92400E" />
      <g transform={`rotate(${swayDeg} 220 330)`}>
        <FoliageCluster cx={128} cy={246} rx={78} ry={58} dark="#14532D" mid="#15803D" light="#22C55E" />
        <FoliageCluster cx={312} cy={248} rx={78} ry={58} dark="#14532D" mid="#15803D" light="#22C55E" />
        <FoliageCluster cx={175} cy={166} rx={84} ry={62} dark="#14532D" mid="#16A34A" light="#4ADE80" />
        <FoliageCluster cx={274} cy={168} rx={82} ry={60} dark="#14532D" mid="#15803D" light="#4ADE80" />
        <FoliageCluster cx={222} cy={120} rx={86} ry={58} dark="#15803D" mid="#22C55E" light="#86EFAC" />
        <FoliageCluster cx={222} cy={214} rx={86} ry={52} dark="#14532D" mid="#16A34A" light="#4ADE80" />
      </g>
    </g>
  );
}

/**
 * Reusable scalloped roadside/boundary bushes with 3D shadow + grass tufts (`620x150` local space).
 */
export function BushesAndHedgesLayer({
  x = 0,
  y = 0,
  scale = 1,
  withFlowers = true,
}: {
  x?: number;
  y?: number;
  scale?: number;
  withFlowers?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="300" cy="138" rx="285" ry="12" fill="#0F172A" opacity="0.18" />
      <path
        d="M10 135 Q12 82 58 78 Q82 38 138 48 Q182 14 238 44 Q288 26 334 54 Q392 22 444 54 Q498 34 536 74 Q584 74 592 135 Z"
        fill="#14532D"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M32 124 Q38 84 78 82 Q104 50 150 60 Q192 32 242 58 Q290 44 330 68 Q380 44 426 70 Q472 54 502 88 Q542 88 554 124 Z"
        fill="#16A34A"
      />
      <path
        d="M110 74 Q146 48 188 64 Q228 40 272 62 Q334 50 378 66 Q418 52 454 74 Q360 88 242 84 Q162 88 110 74 Z"
        fill="#4ADE80"
        opacity="0.55"
      />
      <path
        d="M84 136 L76 114 L92 128 L102 106 L108 136 M310 136 L304 114 L318 128 L328 108 L334 136 M482 136 L474 116 L490 128 L498 110 L504 136"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {withFlowers && (
        <g>
          {[
            [134, 86, '#FB7185'],
            [248, 72, '#FACC15'],
            [366, 82, '#FB7185'],
            [452, 88, '#FACC15'],
          ].map(([fx, fy, col], i) => (
            <circle key={i} cx={fx as number} cy={fy as number} r="6.5" fill={col as string} stroke={INK} strokeWidth="2" />
          ))}
        </g>
      )}
    </g>
  );
}

/**
 * Terracotta potted plants for Verma Residence porch / school veranda (`260x180` local space).
 */
export function PottedBalconyPlantsLayer({
  x = 0,
  y = 0,
  scale = 1,
}: {
  x?: number;
  y?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="130" cy="166" rx="108" ry="10" fill="#0F172A" opacity="0.18" />
      {/* Left Tulsi Pot */}
      <g>
        <path d="M46 112 L94 112 L86 164 L54 164 Z" fill="#C2410C" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M74 112 L94 112 L86 164 L74 164 Z" fill="#9A3412" opacity="0.45" />
        <rect x="40" y="102" width="60" height="14" rx="4" fill="#EA580C" stroke={INK} strokeWidth="3.2" />
        <path d="M70 102 Q42 78 48 56 Q68 62 70 102 Z" fill="#16A34A" stroke={INK} strokeWidth="3" />
        <path d="M70 102 Q70 54 70 42 Q88 64 70 102 Z" fill="#22C55E" stroke={INK} strokeWidth="3" />
        <path d="M70 102 Q98 78 92 56 Q72 62 70 102 Z" fill="#15803D" stroke={INK} strokeWidth="3" />
      </g>
      {/* Right Palm / Money Plant Pot */}
      <g transform="translate(115, 10)">
        <path d="M44 106 L96 106 L88 154 L52 154 Z" fill="#B45309" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M74 106 L96 106 L88 154 L74 154 Z" fill="#78350F" opacity="0.45" />
        <rect x="38" y="96" width="64" height="14" rx="4" fill="#D97706" stroke={INK} strokeWidth="3.2" />
        <path d="M70 96 Q28 70 22 46 Q52 52 70 96 Z" fill="#15803D" stroke={INK} strokeWidth="3" />
        <path d="M70 96 Q58 46 66 24 Q84 48 70 96 Z" fill="#22C55E" stroke={INK} strokeWidth="3" />
        <path d="M70 96 Q106 66 116 42 Q86 52 70 96 Z" fill="#16A34A" stroke={INK} strokeWidth="3" />
      </g>
    </g>
  );
}

/**
 * Floating 3-petal Gulmohar blossom cluster for subtle drift overlays.
 */
export function GulmoharPetalCluster({
  x = 0,
  y = 0,
  scale = 1,
}: {
  x?: number;
  y?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="11" ry="5" transform="rotate(-24)" fill="#EA580C" stroke={INK} strokeWidth="2" />
      <ellipse cx="42" cy="24" rx="9" ry="4.5" transform="rotate(18 42 24)" fill="#F97316" stroke={INK} strokeWidth="2" />
      <ellipse cx="18" cy="52" rx="10" ry="4.5" transform="rotate(-10 18 52)" fill="#DC2626" stroke={INK} strokeWidth="2" />
    </g>
  );
}

export function SkyAndTreesShowcaseSvg({
  lighting = 'day',
  cloudOffset = 0,
  swayDeg = 0,
}: {
  lighting?: SceneryLighting;
  cloudOffset?: number;
  swayDeg?: number;
}) {
  return (
    <svg viewBox="0 0 1920 1080" className="h-full w-full select-none" role="img" aria-label="Sky and Indian Trees Kit">
      <SkyBackdropLayer lighting={lighting} cloudOffset={cloudOffset} horizonY={740} />

      <rect x="0" y="740" width="1920" height="340" fill="#86EFAC" stroke={INK} strokeWidth="4" />
      <rect x="0" y="880" width="1920" height="200" fill="#4ADE80" opacity="0.45" />

      <BushesAndHedgesLayer x={30} y={660} scale={1.05} />
      <BushesAndHedgesLayer x={1250} y={665} scale={1.0} />

      <GulmoharTreeLayer x={100} y={240} scale={1.05} swayDeg={swayDeg} />
      <NeemAshokaTreeLayer x={720} y={255} scale={1.02} variant="neem" swayDeg={swayDeg * 0.8} />
      <NeemAshokaTreeLayer x={1220} y={245} scale={1.04} variant="ashoka" swayDeg={swayDeg * 0.6} />

      <PottedBalconyPlantsLayer x={1560} y={735} scale={1.1} />
      <GulmoharPetalCluster x={480} y={485} scale={1.15} />
    </svg>
  );
}
