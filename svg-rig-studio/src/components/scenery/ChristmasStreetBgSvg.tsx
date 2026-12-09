import type { CSSProperties } from 'react';

interface ChristmasStreetBgSvgProps {
  /** Horizontal pan in SVG units (0..900) for 5-plane parallax */
  parallaxX?: number;
  /** Timeline seconds for subtle twinkle on stars & fairy lights */
  timeSec?: number;
  className?: string;
  style?: CSSProperties;
}

export function ChristmasStreetBgSvg({
  parallaxX = 0,
  timeSec = 0,
  className = '',
  style,
}: ChristmasStreetBgSvgProps) {
  const twinkle = 0.72 + 0.28 * Math.sin(timeSec * 8.5);
  const farX = -(parallaxX * 0.15);
  const midX = -(parallaxX * 0.45);
  const heroX = -(parallaxX * 1.0);
  const fgX = -(parallaxX * 1.15);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1920 1080"
      role="img"
      aria-labelledby="scene-title scene-desc"
      className={`select-none ${className}`}
      style={style}
    >
      <title id="scene-title">Christmas Night on an Indian Street</title>
      <desc id="scene-desc">
        A 1920x1080 5-plane illustrated Indian street decorated for Christmas with fairy lights, hanging paper stars, a bakery and chai stall, a decorated auto-rickshaw, and a walkable foreground road.
      </desc>

      <defs>
        <linearGradient id="night-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0B1126" />
          <stop offset="55%" stopColor="#1A2247" />
          <stop offset="100%" stopColor="#3B294F" />
        </linearGradient>
        <radialGradient id="horizon-glow" cx="50%" cy="72%" r="52%">
          <stop offset="0%" stopColor="#FF9F5A" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#B04D6B" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1A2247" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="lamp-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5C4" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#FFBC58" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FF8C32" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="star-halo-gold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF2B2" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#FFB84D" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFB84D" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="star-halo-red" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD1D1" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#FF4757" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FF4757" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="wall-ochre" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C98A55" />
          <stop offset="100%" stopColor="#8C5832" />
        </linearGradient>
        <linearGradient id="wall-terracotta" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B65B4E" />
          <stop offset="100%" stopColor="#76352E" />
        </linearGradient>
        <linearGradient id="wall-teal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3E6E78" />
          <stop offset="100%" stopColor="#25444D" />
        </linearGradient>
        <linearGradient id="road-asphalt" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#222536" />
          <stop offset="45%" stopColor="#1A1C2A" />
          <stop offset="100%" stopColor="#11121C" />
        </linearGradient>
        <linearGradient id="auto-yellow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFD54F" />
          <stop offset="100%" stopColor="#D99B16" />
        </linearGradient>
        <linearGradient id="auto-green" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#237A4B" />
          <stop offset="100%" stopColor="#134A2C" />
        </linearGradient>
        <linearGradient id="shop-warm-interior" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE6A3" />
          <stop offset="100%" stopColor="#E89E4A" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <g id="layer-sky">
        <rect width="1920" height="760" fill="url(#night-sky)" />
        <rect width="1920" height="760" fill="url(#horizon-glow)" />

        <g id="part-moon" transform="translate(1540 130)">
          <circle cx="0" cy="0" r="64" fill="url(#star-halo-gold)" />
          <path d="M 8 -34 A 34 34 0 1 0 32 22 A 26 26 0 1 1 8 -34 Z" fill="#FFF4CC" />
        </g>

        <g id="part-sky-stars" fill="#FFF8DC" fillOpacity={twinkle.toFixed(2)}>
          <circle cx="180" cy="92" r="2.2" />
          <circle cx="340" cy="145" r="1.8" />
          <circle cx="510" cy="78" r="2.6" />
          <circle cx="690" cy="130" r="1.6" />
          <circle cx="860" cy="86" r="2.4" />
          <circle cx="1020" cy="155" r="1.9" />
          <circle cx="1180" cy="94" r="2.5" />
          <circle cx="1340" cy="140" r="1.8" />
          <circle cx="1720" cy="88" r="2.2" />
          <circle cx="1820" cy="175" r="1.7" />
        </g>
      </g>

      {/* Far Background (0.15x) */}
      <g id="layer-far-bg" transform={`translate(${farX.toFixed(2)} 0)`}>
        <g fill="#191D38">
          <rect x="40" y="370" width="210" height="390" />
          <rect x="82" y="346" width="32" height="24" rx="3" />
          <rect x="260" y="420" width="190" height="340" />
          <rect x="470" y="390" width="220" height="370" />
          <rect x="520" y="366" width="34" height="24" rx="3" />
          <rect x="1220" y="400" width="230" height="360" />
          <rect x="1370" y="376" width="32" height="24" rx="3" />
          <rect x="1480" y="350" width="210" height="410" />
          <rect x="1710" y="410" width="210" height="350" />
        </g>

        <g id="part-distant-church">
          <polygon points="960,210 924,350 996,350" fill="#23294D" />
          <rect x="912" y="350" width="96" height="410" fill="#1F2445" />
          <polygon points="870,470 960,415 1050,470 1050,760 870,760" fill="#1C2140" />
          <circle cx="960" cy="196" r="34" fill="url(#star-halo-gold)" />
          <rect x="957" y="176" width="6" height="36" rx="2" fill="#FFF3B8" />
          <rect x="947" y="186" width="26" height="6" rx="2" fill="#FFF3B8" />
          <path d="M 946 410 A 14 14 0 0 1 974 410 L 974 448 L 946 448 Z" fill="#FFCA6A" fillOpacity="0.8" />
          <path d="M 900 540 A 12 12 0 0 1 924 540 L 924 585 L 900 585 Z" fill="#FFCA6A" fillOpacity="0.6" />
          <path d="M 996 540 A 12 12 0 0 1 1020 540 L 1020 585 L 996 585 Z" fill="#FFCA6A" fillOpacity="0.6" />
        </g>

        <g fill="#FFB85C" fillOpacity="0.55">
          <rect x="78" y="410" width="18" height="24" rx="2" />
          <rect x="118" y="410" width="18" height="24" rx="2" />
          <rect x="118" y="460" width="18" height="24" rx="2" />
          <rect x="515" y="445" width="20" height="26" rx="2" />
          <rect x="560" y="445" width="20" height="26" rx="2" />
          <rect x="1265" y="455" width="20" height="24" rx="2" />
          <rect x="1310" y="495" width="20" height="24" rx="2" />
          <rect x="1535" y="405" width="22" height="26" rx="2" />
          <rect x="1585" y="455" width="22" height="26" rx="2" />
        </g>
      </g>

      {/* Midground (0.45x) */}
      <g id="layer-midground" transform={`translate(${midX.toFixed(2)} 0)`}>
        <g id="building-left">
          <rect x="0" y="250" width="490" height="530" fill="url(#wall-ochre)" />
          <rect x="0" y="232" width="498" height="24" fill="#6F4222" />
          <rect x="46" y="310" width="160" height="120" rx="4" fill="#2A1E2E" />
          <rect x="58" y="322" width="60" height="96" fill="#FFCA75" fillOpacity="0.72" />
          <rect x="134" y="322" width="60" height="96" fill="#FFCA75" fillOpacity="0.45" />
          <rect x="34" y="422" width="184" height="46" fill="none" stroke="#3D2618" strokeWidth="5" />
          <line x1="65" y1="422" x2="65" y2="468" stroke="#3D2618" strokeWidth="4" />
          <line x1="95" y1="422" x2="95" y2="468" stroke="#3D2618" strokeWidth="4" />
          <line x1="125" y1="422" x2="125" y2="468" stroke="#3D2618" strokeWidth="4" />
          <line x1="155" y1="422" x2="155" y2="468" stroke="#3D2618" strokeWidth="4" />
          <line x1="185" y1="422" x2="185" y2="468" stroke="#3D2618" strokeWidth="4" />

          <rect x="285" y="320" width="130" height="110" rx="4" fill="#2A1E2E" />
          <rect x="296" y="330" width="50" height="90" fill="#FFE09E" fillOpacity="0.65" />
          <rect x="356" y="330" width="48" height="90" fill="#FFE09E" fillOpacity="0.65" />

          <rect x="24" y="494" width="442" height="58" rx="6" fill="#B81D2B" stroke="#FFD56B" strokeWidth="3.5" />
          <text
            x="245"
            y="532"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="25"
            letterSpacing="1.5"
            fill="#FFF7D6"
          >
            SHARMA BAKERY &amp; CAKES
          </text>

          <g id="part-bakery-awning">
            <polygon points="18,556 472,556 490,606 0,606" fill="#D92B38" />
            <polygon points="56,556 106,556 102,606 46,606" fill="#FFF7EB" />
            <polygon points="156,556 206,556 204,606 150,606" fill="#FFF7EB" />
            <polygon points="256,556 306,556 308,606 254,606" fill="#FFF7EB" />
            <polygon points="356,556 406,556 414,606 360,606" fill="#FFF7EB" />
          </g>

          <rect x="26" y="606" width="438" height="174" fill="url(#shop-warm-interior)" />
          <rect x="48" y="672" width="186" height="108" fill="#5A331C" />
          <rect x="56" y="680" width="170" height="56" fill="#FFF6DC" fillOpacity="0.72" stroke="#8C5832" strokeWidth="3" />
          <rect x="74" y="708" width="38" height="22" rx="4" fill="#6E361E" />
          <rect x="74" y="704" width="38" height="7" rx="3" fill="#FFF9F0" />
          <rect x="132" y="704" width="42" height="26" rx="4" fill="#8C3D24" />
          <circle cx="153" cy="702" r="4" fill="#E63946" />

          <polygon points="278,610 264,648 292,648" fill="#E63946" />
          <rect x="262" y="646" width="32" height="7" rx="3" fill="#FFFFFF" />
          <polygon points="334,610 320,648 348,648" fill="#E63946" />
          <rect x="318" y="646" width="32" height="7" rx="3" fill="#FFFFFF" />
          <polygon points="390,610 376,648 404,648" fill="#E63946" />
          <rect x="374" y="646" width="32" height="7" rx="3" fill="#FFFFFF" />
        </g>

        <g id="building-mid-left">
          <rect x="490" y="340" width="230" height="440" fill="url(#wall-teal)" />
          <rect x="486" y="328" width="238" height="16" fill="#1D363D" />
          <path d="M 526 420 A 26 26 0 0 1 578 420 L 578 486 L 526 486 Z" fill="#1A2632" />
          <path d="M 532 424 A 20 20 0 0 1 572 424 L 572 480 L 532 480 Z" fill="#FFD17A" fillOpacity="0.62" />
          <path d="M 624 420 A 26 26 0 0 1 676 420 L 676 486 L 624 486 Z" fill="#1A2632" />
          <path d="M 630 424 A 20 20 0 0 1 670 424 L 670 480 L 630 480 Z" fill="#FFD17A" fillOpacity="0.32" />

          <rect x="515" y="566" width="180" height="214" fill="#2A3342" />
          <g stroke="#434E61" strokeWidth="3">
            <line x1="518" y1="586" x2="692" y2="586" />
            <line x1="518" y1="608" x2="692" y2="608" />
            <line x1="518" y1="630" x2="692" y2="630" />
            <line x1="518" y1="652" x2="692" y2="652" />
            <line x1="518" y1="674" x2="692" y2="674" />
            <line x1="518" y1="696" x2="692" y2="696" />
            <line x1="518" y1="718" x2="692" y2="718" />
            <line x1="518" y1="740" x2="692" y2="740" />
          </g>
        </g>

        <g id="building-right">
          <rect x="1350" y="230" width="570" height="550" fill="url(#wall-terracotta)" />
          <rect x="1342" y="212" width="578" height="22" fill="#592620" />
          <rect x="1410" y="295" width="126" height="122" rx="4" fill="#2A1A20" />
          <rect x="1420" y="305" width="48" height="102" fill="#FFCA75" fillOpacity="0.65" />
          <rect x="1478" y="305" width="48" height="102" fill="#FFCA75" fillOpacity="0.65" />
          <rect x="1610" y="295" width="220" height="122" rx="4" fill="#2A1A20" />
          <rect x="1622" y="305" width="90" height="102" fill="#FFE09E" fillOpacity="0.5" />
          <rect x="1726" y="305" width="90" height="102" fill="#FFE09E" fillOpacity="0.72" />

          <rect x="1386" y="486" width="490" height="58" rx="6" fill="#174D3A" stroke="#F4C44E" strokeWidth="3.5" />
          <text
            x="1631"
            y="524"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="25"
            letterSpacing="1.5"
            fill="#FFF7D6"
          >
            ROYAL CHAI &amp; XMAS SPECIALS
          </text>

          <rect x="1396" y="564" width="470" height="216" fill="url(#shop-warm-interior)" />
          <rect x="1396" y="688" width="470" height="92" fill="#4E2B18" />
          <circle cx="1485" cy="672" r="18" fill="#D9A043" stroke="#5A380C" strokeWidth="2.5" />
          <path d="M 1502 668 L 1518 656" stroke="#D9A043" strokeWidth="5" strokeLinecap="round" />
        </g>

        <g id="part-overhead-lights">
          <path d="M 480 280 Q 960 360 1360 270" fill="none" stroke="#11131F" strokeWidth="2.5" />
          <path d="M 480 310 Q 960 405 1360 300" fill="none" stroke="#11131F" strokeWidth="2" />
          <path d="M 460 340 Q 960 460 1380 330" fill="none" stroke="#2D3142" strokeWidth="3" />

          <g id="fx-garland-bulbs-1" opacity={twinkle.toFixed(2)}>
            <circle cx="560" cy="368" r="16" fill="url(#lamp-halo)" />
            <circle cx="560" cy="368" r="5" fill="#FFF4B8" />
            <circle cx="660" cy="390" r="16" fill="url(#star-halo-red)" />
            <circle cx="660" cy="390" r="5" fill="#FF6B6B" />
            <circle cx="760" cy="406" r="16" fill="url(#lamp-halo)" />
            <circle cx="760" cy="406" r="5" fill="#FFF4B8" />
            <circle cx="860" cy="415" r="16" fill="url(#star-halo-gold)" />
            <circle cx="860" cy="415" r="5" fill="#4ADE80" />
            <circle cx="960" cy="418" r="18" fill="url(#lamp-halo)" />
            <circle cx="960" cy="418" r="5.5" fill="#FFF4B8" />
            <circle cx="1060" cy="413" r="16" fill="url(#star-halo-red)" />
            <circle cx="1060" cy="413" r="5" fill="#FF6B6B" />
            <circle cx="1160" cy="401" r="16" fill="url(#lamp-halo)" />
            <circle cx="1160" cy="401" r="5" fill="#FFF4B8" />
            <circle cx="1260" cy="380" r="16" fill="url(#star-halo-gold)" />
            <circle cx="1260" cy="380" r="5" fill="#60A5FA" />
          </g>

          <g id="part-hanging-star-1" transform="translate(740 470)">
            <line x1="0" y1="-64" x2="0" y2="-28" stroke="#222" strokeWidth="2" />
            <circle cx="0" cy="0" r="58" fill="url(#star-halo-gold)" />
            <polygon
              points="0,-34 9,-11 33,-11 14,5 21,29 0,15 -21,29 -14,5 -33,-11 -9,-11"
              fill="#FFE89C"
              stroke="#D97706"
              strokeWidth="2.5"
            />
            <polygon points="0,-16 5,-5 16,-5 7,3 10,14 0,7 -10,14 -7,3 -16,-5 -5,-5" fill="#FFFFFF" />
          </g>

          <g id="part-hanging-star-2" transform="translate(960 502)">
            <line x1="0" y1="-84" x2="0" y2="-36" stroke="#222" strokeWidth="2" />
            <circle cx="0" cy="0" r="76" fill="url(#star-halo-red)" />
            <polygon
              points="0,-42 11,-14 40,-14 17,6 26,35 0,18 -26,35 -17,6 -40,-14 -11,-14"
              fill="#FF5E6C"
              stroke="#FFF2B2"
              strokeWidth="3"
            />
            <polygon points="0,-20 6,-6 19,-6 8,3 12,16 0,8 -12,16 -8,3 -19,-6 -6,-6" fill="#FFF6CC" />
          </g>

          <g id="part-hanging-star-3" transform="translate(1170 465)">
            <line x1="0" y1="-64" x2="0" y2="-28" stroke="#222" strokeWidth="2" />
            <circle cx="0" cy="0" r="58" fill="url(#star-halo-gold)" />
            <polygon
              points="0,-34 9,-11 33,-11 14,5 21,29 0,15 -21,29 -14,5 -33,-11 -9,-11"
              fill="#FFE89C"
              stroke="#D97706"
              strokeWidth="2.5"
            />
            <polygon points="0,-16 5,-5 16,-5 7,3 10,14 0,7 -10,14 -7,3 -16,-5 -5,-5" fill="#FFFFFF" />
          </g>
        </g>
      </g>

      {/* Hero Street (1.0x) */}
      <g id="layer-hero-street" transform={`translate(${heroX.toFixed(2)} 0)`}>
        {/* Extended left/right road & curb so panning never exposes edges */}
        <rect x="-600" y="760" width="3200" height="58" fill="#464452" />

        <g id="part-indian-curb">
          <rect x="-600" y="810" width="3200" height="22" fill="#E6E4DC" />
          <g fill="#1D1E28">
            <rect x="-480" y="810" width="120" height="22" />
            <rect x="-240" y="810" width="120" height="22" />
            <rect x="0" y="810" width="120" height="22" />
            <rect x="240" y="810" width="120" height="22" />
            <rect x="480" y="810" width="120" height="22" />
            <rect x="720" y="810" width="120" height="22" />
            <rect x="960" y="810" width="120" height="22" />
            <rect x="1200" y="810" width="120" height="22" />
            <rect x="1440" y="810" width="120" height="22" />
            <rect x="1680" y="810" width="120" height="22" />
            <rect x="1920" y="810" width="120" height="22" />
            <rect x="2160" y="810" width="120" height="22" />
          </g>
        </g>

        <rect x="-600" y="832" width="3200" height="248" fill="url(#road-asphalt)" />
        <ellipse cx="260" cy="895" rx="220" ry="34" fill="#FFB347" fillOpacity="0.1" />
        <ellipse cx="1580" cy="895" rx="240" ry="36" fill="#FFB347" fillOpacity="0.1" />
        <g fill="#E5DFC8" fillOpacity="0.28">
          <rect x="-440" y="965" width="120" height="10" rx="5" />
          <rect x="-180" y="965" width="120" height="10" rx="5" />
          <rect x="80" y="965" width="120" height="10" rx="5" />
          <rect x="340" y="965" width="120" height="10" rx="5" />
          <rect x="600" y="965" width="120" height="10" rx="5" />
          <rect x="860" y="965" width="120" height="10" rx="5" />
          <rect x="1120" y="965" width="120" height="10" rx="5" />
          <rect x="1380" y="965" width="120" height="10" rx="5" />
          <rect x="1640" y="965" width="120" height="10" rx="5" />
          <rect x="1900" y="965" width="120" height="10" rx="5" />
        </g>

        <g id="part-streetlamp-l">
          <rect x="506" y="450" width="12" height="352" fill="#232836" />
          <rect x="496" y="786" width="32" height="18" rx="3" fill="#181B26" />
          <path d="M 512 452 Q 514 426 556 426" fill="none" stroke="#232836" strokeWidth="8" strokeLinecap="round" />
          <circle cx="562" cy="436" r="95" fill="url(#lamp-halo)" />
          <ellipse cx="562" cy="432" rx="18" ry="8" fill="#FFF7CC" />
        </g>

        <g id="part-streetlamp-r">
          <rect x="1320" y="450" width="12" height="352" fill="#232836" />
          <rect x="1310" y="786" width="32" height="18" rx="3" fill="#181B26" />
          <path d="M 1326 452 Q 1324 426 1282 426" fill="none" stroke="#232836" strokeWidth="8" strokeLinecap="round" />
          <circle cx="1276" cy="436" r="95" fill="url(#lamp-halo)" />
          <ellipse cx="1276" cy="432" rx="18" ry="8" fill="#FFF7CC" />
        </g>

        <g id="part-xmas-tree" transform="translate(360 792)">
          <polygon points="-32,-48 32,-48 24,0 -24,0" fill="#A64B32" stroke="#592316" strokeWidth="3" />
          <rect x="-36" y="-56" width="72" height="12" rx="4" fill="#C45C3E" stroke="#592316" strokeWidth="2.5" />
          <polygon points="0,-245 -72,-120 72,-120" fill="#195C3A" stroke="#0E3823" strokeWidth="3" />
          <polygon points="0,-200 -88,-56 88,-56" fill="#1E6B43" stroke="#0E3823" strokeWidth="3" />
          <polygon points="0,-275 -50,-180 50,-180" fill="#247C4E" stroke="#0E3823" strokeWidth="3" />
          <circle cx="-22" cy="-195" r="7" fill="#FF4757" />
          <circle cx="18" cy="-152" r="7" fill="#FFD54F" />
          <circle cx="-38" cy="-126" r="8" fill="#60A5FA" />
          <circle cx="36" cy="-92" r="8" fill="#FF4757" />
          <circle cx="-12" cy="-84" r="7" fill="#FFD54F" />
          <circle cx="0" cy="-282" r="28" fill="url(#star-halo-gold)" />
          <polygon points="0,-298 4,-286 16,-286 6,-279 10,-267 0,-274 -10,-267 -6,-279 -16,-286 -4,-286" fill="#FFF3A8" />
        </g>

        <g id="part-indian-auto" transform="translate(1540 832)">
          <ellipse cx="0" cy="4" rx="158" ry="18" fill="#0A0B12" fillOpacity="0.58" />
          <path d="M -112 -156 C -104 -188, 96 -188, 118 -154 L 128 -84 L -120 -84 Z" fill="#1E212B" stroke="#0E1016" strokeWidth="3" />
          <path d="M -126 -88 L 128 -88 L 136 -26 L -128 -26 Z" fill="url(#auto-green)" stroke="#0D301D" strokeWidth="3" />
          <path
            d="M -132 -88 L -64 -88 L -58 -26 L -138 -26 C -144 -52, -142 -74, -132 -88 Z"
            fill="url(#auto-yellow)"
            stroke="#7A5608"
            strokeWidth="3"
          />
          <rect x="-58" y="-88" width="186" height="22" fill="url(#auto-yellow)" />
          <polygon points="-112,-150 -62,-150 -62,-88 -120,-88" fill="#89C2D9" fillOpacity="0.45" stroke="#181A22" strokeWidth="3" />
          <path d="M -42 -148 L 88 -148 L 88 -88 L -42 -88 Z" fill="#12151E" fillOpacity="0.72" />
          <circle cx="-142" cy="-58" r="28" fill="url(#lamp-halo)" />
          <circle cx="-138" cy="-58" r="10" fill="#FFF7C2" stroke="#594008" strokeWidth="2.5" />
          <g transform="translate(-82 -176) rotate(-14)">
            <polygon points="0,-34 -18,0 18,0" fill="#E63946" stroke="#4D0E12" strokeWidth="2" />
            <rect x="-20" y="-4" width="40" height="8" rx="4" fill="#FFFFFF" />
            <circle cx="0" cy="-36" r="6" fill="#FFFFFF" />
          </g>
          <path d="M -112 -152 Q 0 -142 118 -152" fill="none" stroke="#333" strokeWidth="2" />
          <circle cx="-80" cy="-149" r="4" fill="#FFF3A8" />
          <circle cx="-30" cy="-147" r="4" fill="#FF5E6C" />
          <circle cx="20" cy="-147" r="4" fill="#4ADE80" />
          <circle cx="70" cy="-149" r="4" fill="#FFF3A8" />
          <g id="pivot-auto-wheel-front">
            <circle cx="-106" cy="-22" r="26" fill="#16181F" stroke="#0A0B0F" strokeWidth="3" />
            <circle cx="-106" cy="-22" r="11" fill="#C9CDD6" />
            <circle cx="-106" cy="-22" r="4" fill="#333" />
          </g>
          <g id="pivot-auto-wheel-rear">
            <circle cx="88" cy="-22" r="26" fill="#16181F" stroke="#0A0B0F" strokeWidth="3" />
            <circle cx="88" cy="-22" r="11" fill="#C9CDD6" />
            <circle cx="88" cy="-22" r="4" fill="#333" />
          </g>
        </g>
      </g>

      {/* Foreground foliage (1.15x) */}
      <g id="layer-foreground" transform={`translate(${fgX.toFixed(2)} 0)`}>
        <path d="M 0 0 L 210 0 C 165 44, 110 72, 0 92 Z" fill="#0B1618" fillOpacity="0.88" />
        <circle cx="86" cy="54" r="18" fill="url(#lamp-halo)" />
        <circle cx="86" cy="54" r="5" fill="#FFF5C2" />
        <circle cx="154" cy="24" r="16" fill="url(#star-halo-red)" />
        <circle cx="154" cy="24" r="4.5" fill="#FF6B6B" />

        <path d="M 1920 0 L 1710 0 C 1755 44, 1810 72, 1920 92 Z" fill="#0B1618" fillOpacity="0.88" />
        <circle cx="1834" cy="54" r="18" fill="url(#lamp-halo)" />
        <circle cx="1834" cy="54" r="5" fill="#FFF5C2" />
        <circle cx="1766" cy="24" r="16" fill="url(#star-halo-gold)" />
        <circle cx="1766" cy="24" r="4.5" fill="#FFD54F" />
      </g>
    </svg>
  );
}
