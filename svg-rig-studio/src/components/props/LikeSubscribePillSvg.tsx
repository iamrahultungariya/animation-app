import type { CSSProperties } from 'react';

interface LikeSubscribePillSvgProps {
  /** Elapsed seconds since the overlay appeared (0..4.0s for 0:05 -> 0:09) */
  ageSec: number;
  className?: string;
  style?: CSSProperties;
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

export function LikeSubscribePillSvg({
  ageSec,
  className = '',
  style,
}: LikeSubscribePillSvgProps) {
  const t = Math.max(0, ageSec);

  // 1. LIKE POP (0.35s - 1.05s)
  let likeScale = 1;
  let likeRot = 0;
  if (t >= 0.35 && t < 0.50) {
    const u = (t - 0.35) / 0.15;
    likeScale = 1 - 0.14 * u;
    likeRot = 8 * u;
  } else if (t >= 0.50 && t < 0.72) {
    const u = (t - 0.50) / 0.22;
    likeScale = 0.86 + 0.32 * u;
    likeRot = 8 - 20 * u;
  } else if (t >= 0.72 && t < 0.95) {
    const u = (t - 0.72) / 0.23;
    likeScale = 1.18 - 0.18 * u;
    likeRot = -12 + 12 * u;
  }
  const likeActive = t >= 0.52;
  const likeFill = likeActive ? '#FF3B4E' : '#E2E6F0';

  let burstOpacity = 0;
  let burstScale = 0.55;
  if (t >= 0.48 && t <= 0.98) {
    const u = (t - 0.48) / 0.50;
    burstOpacity = Math.sin(u * Math.PI);
    burstScale = 0.55 + 0.70 * u;
  }

  // 2. SUBSCRIBE TOGGLE (1.15s - 2.00s)
  let subScale = 1;
  if (t >= 1.25 && t < 1.42) {
    const u = (t - 1.25) / 0.17;
    subScale = 1 - 0.07 * u;
  } else if (t >= 1.42 && t < 1.65) {
    const u = (t - 1.42) / 0.23;
    subScale = 0.93 + 0.11 * u;
  } else if (t >= 1.65 && t < 1.85) {
    const u = (t - 1.65) / 0.20;
    subScale = 1.04 - 0.04 * u;
  }

  const subDoneProgress = clamp01((t - 1.38) / 0.18);
  const subIdleOpacity = 1 - subDoneProgress;
  const subDoneOpacity = subDoneProgress;

  // Sheen sweep (0.90s - 1.38s)
  let sheenX = -180;
  let sheenOpacity = 0;
  if (t >= 0.90 && t <= 1.38) {
    const u = (t - 0.90) / 0.48;
    sheenX = -180 + 560 * u;
    sheenOpacity = Math.sin(u * Math.PI);
  }

  // 3. BELL RING (2.05s - 3.25s)
  let bellRot = 0;
  let clapperX = 0;
  let wavesOpacity = 0;
  let wavesScale = 0.86;
  if (t >= 2.05 && t <= 3.25) {
    const u = (t - 2.05) / 1.20;
    const decay = 1 - u;
    bellRot = Math.sin(u * Math.PI * 5) * -20 * decay;
    clapperX = Math.sin(u * Math.PI * 5 - 0.6) * 5 * decay;
    wavesOpacity = Math.sin(u * Math.PI) * 0.95;
    wavesScale = 0.86 + 0.28 * u;
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 180"
      role="img"
      aria-labelledby="ls-title ls-desc"
      className={`select-none ${className}`}
      style={style}
    >
      <title id="ls-title">Animated Like, Subscribe, and Notification Bell</title>
      <desc id="ls-desc">
        Dark minimal pill overlay with sequenced Like pop, Subscribe toggle, and ringing notification bell animations.
      </desc>

      <defs>
        <linearGradient id="ls-pill-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1C1F2B" />
          <stop offset="100%" stopColor="#11131B" />
        </linearGradient>
        <linearGradient id="ls-sub-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F03240" />
          <stop offset="100%" stopColor="#C41422" />
        </linearGradient>
        <linearGradient id="ls-sub-done" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#292E3D" />
          <stop offset="100%" stopColor="#1E222E" />
        </linearGradient>
        <linearGradient id="ls-gold-bell" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0A6" />
          <stop offset="50%" stopColor="#F5C249" />
          <stop offset="100%" stopColor="#C78A18" />
        </linearGradient>
        <linearGradient id="ls-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ls-pill-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#05060A" stopOpacity="0.52" />
          <stop offset="75%" stopColor="#05060A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#05060A" stopOpacity="0" />
        </radialGradient>

        <clipPath id="ls-sub-clip">
          <rect x="188" y="54" width="296" height="72" rx="36" />
        </clipPath>
      </defs>

      <g id="layer-shadow">
        <ellipse cx="320" cy="156" rx="285" ry="14" fill="url(#ls-pill-shadow)" />
      </g>

      <g id="layer-base">
        <rect x="24" y="28" width="592" height="124" rx="62" fill="url(#ls-pill-bg)" stroke="#2C3142" strokeWidth="2" />
        <path d="M 86 30 L 554 30" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="166" y1="54" x2="166" y2="126" stroke="#2C3142" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Like */}
      <g id="layer-like">
        <circle cx="104" cy="90" r="40" fill="#1F2330" stroke="#2F3547" strokeWidth="1.5" />
        <g
          id="fx-like-burst"
          stroke="#FF5468"
          strokeWidth="3"
          strokeLinecap="round"
          opacity={burstOpacity.toFixed(3)}
          transform={`translate(104 90) scale(${burstScale.toFixed(3)}) translate(-104 -90)`}
        >
          <line x1="104" y1="44" x2="104" y2="35" />
          <line x1="104" y1="136" x2="104" y2="145" />
          <line x1="58" y1="90" x2="49" y2="90" />
          <line x1="150" y1="90" x2="159" y2="90" />
          <line x1="71" y1="57" x2="64" y2="50" />
          <line x1="137" y1="57" x2="144" y2="50" />
          <line x1="71" y1="123" x2="64" y2="130" />
          <line x1="137" y1="123" x2="144" y2="130" />
        </g>

        <g
          id="pivot-like-thumb"
          transform={`translate(104 96) rotate(${likeRot.toFixed(2)}) scale(${likeScale.toFixed(3)}) translate(-104 -96)`}
        >
          <path
            id="part-like-fill"
            d="M 84 88 L 92 88 L 92 108 L 84 108 C 82 108, 81 107, 81 105 L 81 91 C 81 89, 82 88, 84 88 Z
               M 96 88 L 105 71 C 107 67, 112 68, 112 73 L 111 84 L 122 84 C 126 84, 128 87, 127 91 L 124 104 C 123 107, 120 108, 117 108 L 96 108 Z"
            fill={likeFill}
          />
        </g>
      </g>

      {/* Subscribe */}
      <g
        id="pivot-sub-btn"
        transform={`translate(336 90) scale(${subScale.toFixed(3)}) translate(-336 -90)`}
      >
        <g id="part-sub-idle" opacity={subIdleOpacity.toFixed(3)}>
          <rect x="188" y="54" width="296" height="72" rx="36" fill="url(#ls-sub-red)" />
          <path d="M 224 56 L 448 56" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round" />
          <polygon points="228,80 228,100 245,90" fill="#FFFFFF" />
          <text
            x="348"
            y="99"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="26"
            letterSpacing="1.8"
            fill="#FFFFFF"
          >
            SUBSCRIBE
          </text>
          <g clipPath="url(#ls-sub-clip)">
            <rect
              id="fx-sub-sheen"
              x="188"
              y="44"
              width="90"
              height="92"
              opacity={sheenOpacity.toFixed(3)}
              transform={`translate(${sheenX.toFixed(1)} 0) skewX(-22)`}
              fill="url(#ls-sheen)"
            />
          </g>
        </g>

        <g id="part-sub-done" opacity={subDoneOpacity.toFixed(3)}>
          <rect x="188" y="54" width="296" height="72" rx="36" fill="url(#ls-sub-done)" stroke="#3D4459" strokeWidth="2" />
          <circle cx="232" cy="90" r="14" fill="#22C55E" fillOpacity="0.18" />
          <path d="M 225 90 L 230 95 L 240 84" fill="none" stroke="#4ADE80" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="352"
            y="99"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="700"
            fontSize="25"
            letterSpacing="1.4"
            fill="#E6EAF4"
          >
            SUBSCRIBED
          </text>
        </g>
      </g>

      {/* Bell */}
      <g id="layer-bell">
        <circle cx="548" cy="90" r="40" fill="#1F2330" stroke="#2F3547" strokeWidth="1.5" />
        <g
          id="fx-bell-waves"
          fill="none"
          stroke="#F5C249"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity={wavesOpacity.toFixed(3)}
          transform={`translate(548 90) scale(${wavesScale.toFixed(3)}) translate(-548 -90)`}
        >
          <path d="M 516 74 A 34 34 0 0 0 516 106" />
          <path d="M 580 74 A 34 34 0 0 1 580 106" />
          <path d="M 508 68 A 42 42 0 0 0 508 112" strokeOpacity="0.55" />
          <path d="M 588 68 A 42 42 0 0 1 588 112" strokeOpacity="0.55" />
        </g>

        <g id="pivot-bell-body" transform={`rotate(${bellRot.toFixed(2)} 548 66)`}>
          <g id="pivot-bell-clapper" transform={`translate(${clapperX.toFixed(2)} 0)`}>
            <circle cx="548" cy="109" r="5.5" fill="#D99B16" />
          </g>
          <circle cx="548" cy="67" r="4" fill="#FFF0A6" />
          <path
            d="M 548 70 C 536 70, 530 78, 530 90 L 530 97 L 525 103 C 524 104, 525 106, 527 106 L 569 106 C 571 106, 572 104, 571 103 L 566 97 L 566 90 C 566 78, 560 70, 548 70 Z"
            fill="url(#ls-gold-bell)"
            stroke="#6B480C"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 536 88 C 536 80, 540 75, 546 74"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}
