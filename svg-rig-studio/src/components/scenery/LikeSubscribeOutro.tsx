interface LikeSubscribeOutroProps {
  /** Normalized progress [0, 1] across the 2.5s outro segment */
  progress: number;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function LikeSubscribeOutro({ progress }: LikeSubscribeOutroProps) {
  // Pure SVG stroke-drawing progression (NO pulse, NO scale bounce)
  const cardBorderDraw = clamp01(progress / 0.25);
  const likeStrokeDraw = clamp01((progress - 0.12) / 0.36);
  const likeFillOpacity = clamp01((progress - 0.45) / 0.16);
  const subStrokeDraw = clamp01((progress - 0.32) / 0.38);
  const subFillOpacity = clamp01((progress - 0.66) / 0.16);
  const labelOpacity = clamp01((progress - 0.55) / 0.22);

  return (
    <svg
      viewBox="0 0 1080 1920"
      className="w-full h-full block select-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Minimal Warm Studio Backdrop */}
      <rect x="0" y="0" width="1080" height="1920" fill="#FFFDF7" />

      {/* Outer Minimal Drawn Frame */}
      <rect
        x="110"
        y="520"
        width="860"
        height="880"
        rx="56"
        fill="#FFFFFF"
        fillOpacity={cardBorderDraw > 0.2 ? 0.9 : 0}
        stroke="#1C1514"
        strokeWidth={6}
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100 * (1 - cardBorderDraw)}
        strokeLinecap="round"
      />

      {/* LIKE Section (Top half of card) */}
      <g transform="translate(540, 770)">
        {/* Minimal Drawn Circle Container */}
        <circle
          cx="-175"
          cy="0"
          r="76"
          fill="#DBEAFE"
          fillOpacity={likeFillOpacity}
          stroke="#2563EB"
          strokeWidth={6}
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - likeStrokeDraw)}
          strokeLinecap="round"
        />

        {/* Thumbs-Up SVG Stroke Drawing */}
        <g transform="translate(-175, 0)">
          {/* Thumb + Hand Outline */}
          <path
            d="M -26 -4 L -26 28 L -14 28 L -14 -4 Z M -14 0 L -2 -28 C 1 -35 11 -33 10 -23 L 7 -6 L 26 -6 C 33 -6 37 1 35 8 L 30 24 C 28 30 23 32 17 32 L -14 32"
            fill="#2563EB"
            fillOpacity={likeFillOpacity * 0.22}
            stroke="#1D4ED8"
            strokeWidth={5.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 * (1 - likeStrokeDraw)}
          />
        </g>

        {/* LIKE Text */}
        <text
          x="-55"
          y="22"
          fill="#1E293B"
          opacity={labelOpacity}
          fontSize="74"
          fontWeight="700"
          letterSpacing="4"
          fontFamily="'Fredoka', 'Outfit', 'Trebuchet MS', sans-serif"
        >
          LIKE
        </text>
      </g>

      {/* Minimal Divider Line */}
      <line
        x1="230"
        y1="960"
        x2="850"
        y2="960"
        stroke="#E2E8F0"
        strokeWidth={4}
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100 * (1 - subStrokeDraw)}
        strokeLinecap="round"
      />

      {/* SUBSCRIBE Section (Bottom half of card) */}
      <g transform="translate(540, 1150)">
        {/* Minimal Drawn Play-Box Container */}
        <rect
          x="-255"
          y="-64"
          width="160"
          height="112"
          rx="28"
          fill="#DC2626"
          fillOpacity={subFillOpacity}
          stroke="#DC2626"
          strokeWidth={6}
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - subStrokeDraw)}
          strokeLinecap="round"
        />

        {/* Play Triangle SVG Stroke Drawing */}
        <path
          d="M -194 -30 L -144 -8 L -194 14 Z"
          fill="#FFFFFF"
          fillOpacity={subFillOpacity}
          stroke={subFillOpacity > 0.5 ? '#FFFFFF' : '#DC2626'}
          strokeWidth={5}
          strokeLinejoin="round"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 * (1 - subStrokeDraw)}
        />

        {/* SUBSCRIBE Text */}
        <text
          x="-62"
          y="16"
          fill="#DC2626"
          opacity={labelOpacity}
          fontSize="68"
          fontWeight="700"
          letterSpacing="3"
          fontFamily="'Fredoka', 'Outfit', 'Trebuchet MS', sans-serif"
        >
          SUBSCRIBE
        </text>
      </g>
    </svg>
  );
}
