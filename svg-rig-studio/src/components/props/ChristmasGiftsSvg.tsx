import type { CSSProperties } from 'react';

interface GiftProps {
  className?: string;
  style?: CSSProperties;
  lidLift?: number;
  lidRot?: number;
}

export function GiftRedSvg({ className = '', style, lidLift = 0, lidRot = 0 }: GiftProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className={className} style={style}>
      <defs>
        <linearGradient id="g1-box-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E63946" />
          <stop offset="65%" stopColor="#C81D2B" />
          <stop offset="100%" stopColor="#94121D" />
        </linearGradient>
        <linearGradient id="g1-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2AE" />
          <stop offset="45%" stopColor="#F4C44E" />
          <stop offset="100%" stopColor="#B87D18" />
        </linearGradient>
        <linearGradient id="g1-ao" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A0509" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#2A0509" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="g1-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0E1018" stopOpacity="0.42" />
          <stop offset="70%" stopColor="#0E1018" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0E1018" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g id="layer-shadow">
        <ellipse cx="128" cy="224" rx="76" ry="13" fill="url(#g1-shadow)" />
      </g>
      <g id="rig-gift-red">
        <g id="part-box-base">
          <rect x="58" y="114" width="140" height="108" rx="8" fill="url(#g1-box-red)" stroke="#470A10" strokeWidth="3.5" />
          <path d="M 164 116 L 190 116 C 194 116, 196 118, 196 122 L 196 214 C 196 218, 194 220, 190 220 L 164 220 Z" fill="#6E0B14" fillOpacity="0.32" />
          <rect x="114" y="114" width="28" height="108" fill="url(#g1-gold)" stroke="#6B480C" strokeWidth="2.5" />
          <rect x="60" y="114" width="136" height="16" fill="url(#g1-ao)" />
        </g>
        <g id="pivot-lid" transform={`translate(0 ${lidLift}) rotate(${lidRot} 128 100)`}>
          <g id="part-bow">
            <path d="M 128 84 C 102 44, 62 50, 68 78 C 72 94, 102 92, 128 88 Z" fill="url(#g1-gold)" stroke="#6B480C" strokeWidth="3" strokeLinejoin="round" />
            <path d="M 128 84 C 154 44, 194 50, 188 78 C 184 94, 154 92, 128 88 Z" fill="url(#g1-gold)" stroke="#6B480C" strokeWidth="3" strokeLinejoin="round" />
            <path d="M 118 82 C 100 66, 82 68, 82 78" fill="none" stroke="#8C5B0E" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 138 82 C 156 66, 174 68, 174 78" fill="none" stroke="#8C5B0E" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="116" y="72" width="24" height="20" rx="7" fill="url(#g1-gold)" stroke="#6B480C" strokeWidth="3" />
          </g>
          <rect x="48" y="84" width="160" height="34" rx="7" fill="url(#g1-box-red)" stroke="#470A10" strokeWidth="3.5" />
          <line x1="56" y1="89" x2="198" y2="89" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="2" strokeLinecap="round" />
          <rect x="112" y="84" width="32" height="34" fill="url(#g1-gold)" stroke="#6B480C" strokeWidth="2.5" />
        </g>
      </g>
    </svg>
  );
}

export function GiftEmeraldSvg({ className = '', style, lidLift = 0, lidRot = 0 }: GiftProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className={className} style={style}>
      <defs>
        <linearGradient id="g2-green" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#278556" />
          <stop offset="65%" stopColor="#19613D" />
          <stop offset="100%" stopColor="#0E3E26" />
        </linearGradient>
        <linearGradient id="g2-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF5964" />
          <stop offset="60%" stopColor="#D62839" />
          <stop offset="100%" stopColor="#961522" />
        </linearGradient>
        <linearGradient id="g2-ao" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#071F12" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#071F12" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="g2-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0E1018" stopOpacity="0.42" />
          <stop offset="70%" stopColor="#0E1018" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0E1018" stopOpacity="0" />
        </radialGradient>
        <clipPath id="g2-body-clip">
          <rect x="76" y="88" width="104" height="134" rx="7" />
        </clipPath>
      </defs>
      <g id="layer-shadow">
        <ellipse cx="128" cy="224" rx="64" ry="12" fill="url(#g2-shadow)" />
      </g>
      <g id="rig-gift-emerald">
        <g id="part-box-base">
          <rect x="76" y="88" width="104" height="134" rx="7" fill="url(#g2-green)" stroke="#092919" strokeWidth="3.5" />
          <g clipPath="url(#g2-body-clip)" fill="#A7F3D0" fillOpacity="0.28">
            <circle cx="94" cy="112" r="7" />
            <circle cx="162" cy="112" r="7" />
            <circle cx="94" cy="154" r="7" />
            <circle cx="162" cy="154" r="7" />
            <circle cx="94" cy="196" r="7" />
            <circle cx="162" cy="196" r="7" />
          </g>
          <rect x="116" y="88" width="24" height="134" fill="url(#g2-ribbon)" stroke="#5C0D16" strokeWidth="2.5" />
          <rect x="78" y="88" width="100" height="15" fill="url(#g2-ao)" />
        </g>
        <g id="pivot-lid" transform={`translate(0 ${lidLift}) rotate(${lidRot} 128 75)`}>
          <path d="M 122 62 L 94 94 L 106 96 L 128 70 Z" fill="url(#g2-ribbon)" stroke="#5C0D16" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M 128 60 C 106 24, 72 34, 80 56 C 85 68, 108 66, 128 64 Z" fill="url(#g2-ribbon)" stroke="#5C0D16" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 128 60 C 150 24, 184 34, 176 56 C 171 68, 148 66, 128 64 Z" fill="url(#g2-ribbon)" stroke="#5C0D16" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="128" cy="58" r="10" fill="url(#g2-ribbon)" stroke="#5C0D16" strokeWidth="3" />
          <rect x="68" y="60" width="120" height="30" rx="6" fill="url(#g2-green)" stroke="#092919" strokeWidth="3.5" />
          <line x1="76" y1="65" x2="180" y2="65" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
          <rect x="114" y="60" width="28" height="30" fill="url(#g2-ribbon)" stroke="#5C0D16" strokeWidth="2.5" />
          <g id="pivot-tag">
            <line x1="140" y1="86" x2="152" y2="104" stroke="#F4C44E" strokeWidth="2.5" />
            <path d="M 148 100 L 176 106 L 166 138 L 138 132 Z" fill="#FFF7E2" stroke="#8C6D3F" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="155" cy="108" r="2.8" fill="#D62839" />
            <line x1="149" y1="118" x2="164" y2="121" stroke="#C4A97E" strokeWidth="2" strokeLinecap="round" />
            <line x1="147" y1="125" x2="160" y2="128" stroke="#C4A97E" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function GiftBlueSvg({ className = '', style, lidLift = 0, lidRot = 0 }: GiftProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className={className} style={style}>
      <defs>
        <linearGradient id="g3-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B72D9" />
          <stop offset="65%" stopColor="#224FA3" />
          <stop offset="100%" stopColor="#14326B" />
        </linearGradient>
        <linearGradient id="g3-silver" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#DCE3EE" />
          <stop offset="100%" stopColor="#98A6BD" />
        </linearGradient>
        <linearGradient id="g3-ao" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#091530" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#091530" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="g3-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0E1018" stopOpacity="0.42" />
          <stop offset="70%" stopColor="#0E1018" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0E1018" stopOpacity="0" />
        </radialGradient>
        <clipPath id="g3-body-clip">
          <rect x="38" y="142" width="180" height="80" rx="8" />
        </clipPath>
      </defs>
      <g id="layer-shadow">
        <ellipse cx="128" cy="224" rx="96" ry="13" fill="url(#g3-shadow)" />
      </g>
      <g id="rig-gift-blue">
        <g id="part-box-base">
          <rect x="38" y="142" width="180" height="80" rx="8" fill="url(#g3-blue)" stroke="#0B1E45" strokeWidth="3.5" />
          <g clipPath="url(#g3-body-clip)" stroke="#8AB4FF" strokeOpacity="0.22" strokeWidth="14">
            <line x1="30" y1="230" x2="100" y2="135" />
            <line x1="78" y1="230" x2="148" y2="135" />
            <line x1="126" y1="230" x2="196" y2="135" />
            <line x1="174" y1="230" x2="244" y2="135" />
          </g>
          <rect x="38" y="172" width="180" height="20" fill="url(#g3-silver)" stroke="#526078" strokeWidth="2.2" />
          <rect x="115" y="142" width="26" height="80" fill="url(#g3-silver)" stroke="#526078" strokeWidth="2.5" />
          <rect x="40" y="142" width="176" height="14" fill="url(#g3-ao)" />
        </g>
        <g id="pivot-lid" transform={`translate(0 ${lidLift}) rotate(${lidRot} 128 128)`}>
          <g id="part-bow">
            <path d="M 128 116 C 98 76, 56 84, 64 110 C 70 124, 102 120, 128 118 Z" fill="url(#g3-silver)" stroke="#526078" strokeWidth="3" strokeLinejoin="round" />
            <path d="M 128 116 C 158 76, 200 84, 192 110 C 186 124, 154 120, 128 118 Z" fill="url(#g3-silver)" stroke="#526078" strokeWidth="3" strokeLinejoin="round" />
            <path d="M 128 114 C 110 82, 92 94, 102 112 Z" fill="#FFFFFF" stroke="#526078" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 128 114 C 146 82, 164 94, 154 112 Z" fill="#FFFFFF" stroke="#526078" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="117" y="104" width="22" height="18" rx="6" fill="url(#g3-silver)" stroke="#526078" strokeWidth="2.8" />
          </g>
          <rect x="30" y="114" width="196" height="30" rx="7" fill="url(#g3-blue)" stroke="#0B1E45" strokeWidth="3.5" />
          <line x1="38" y1="119" x2="218" y2="119" stroke="#FFFFFF" strokeOpacity="0.34" strokeWidth="2" strokeLinecap="round" />
          <rect x="113" y="114" width="30" height="30" fill="url(#g3-silver)" stroke="#526078" strokeWidth="2.5" />
        </g>
      </g>
    </svg>
  );
}

export function GiftRoundSvg({ className = '', style, lidLift = 0, lidRot = 0 }: GiftProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className={className} style={style}>
      <defs>
        <linearGradient id="g4-gold-body" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D69422" />
          <stop offset="32%" stopColor="#FFE694" />
          <stop offset="72%" stopColor="#E8A938" />
          <stop offset="100%" stopColor="#9E6510" />
        </linearGradient>
        <linearGradient id="g4-magenta" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F04886" />
          <stop offset="60%" stopColor="#C2185B" />
          <stop offset="100%" stopColor="#7D0B38" />
        </linearGradient>
        <radialGradient id="g4-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0E1018" stopOpacity="0.42" />
          <stop offset="70%" stopColor="#0E1018" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0E1018" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g id="layer-shadow">
        <ellipse cx="128" cy="224" rx="78" ry="14" fill="url(#g4-shadow)" />
      </g>
      <g id="rig-gift-round">
        <g id="part-box-base">
          <path d="M 60 116 L 60 206 C 60 222, 196 222, 196 206 L 196 116 Z" fill="url(#g4-gold-body)" stroke="#5E3B06" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M 114 116 L 114 218 C 122 219, 134 219, 142 218 L 142 116 Z" fill="url(#g4-magenta)" stroke="#4D0723" strokeWidth="2.5" />
          <path d="M 60 192 C 60 206, 196 206, 196 192" fill="none" stroke="#FFF4C2" strokeOpacity="0.55" strokeWidth="3" />
        </g>
        <g id="pivot-lid" transform={`translate(0 ${lidLift}) rotate(${lidRot} 128 108)`}>
          <path d="M 52 94 L 52 122 C 52 138, 204 138, 204 122 L 204 94 Z" fill="url(#g4-gold-body)" stroke="#5E3B06" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="128" cy="94" rx="76" ry="18" fill="#FFE694" stroke="#5E3B06" strokeWidth="3.5" />
          <path d="M 112 76 C 122 75, 134 75, 144 76 L 144 134 C 134 135, 122 135, 112 134 Z" fill="url(#g4-magenta)" stroke="#4D0723" strokeWidth="2.5" />
          <g id="part-bow">
            <path d="M 128 84 C 102 48, 66 56, 74 82 C 80 96, 108 92, 128 88 Z" fill="url(#g4-magenta)" stroke="#4D0723" strokeWidth="3" strokeLinejoin="round" />
            <path d="M 128 84 C 154 48, 190 56, 182 82 C 176 96, 148 92, 128 88 Z" fill="url(#g4-magenta)" stroke="#4D0723" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="128" cy="84" r="10" fill="url(#g4-magenta)" stroke="#4D0723" strokeWidth="3" />
            <circle cx="125" cy="81" r="3" fill="#FFFFFF" fillOpacity="0.4" />
          </g>
        </g>
      </g>
    </svg>
  );
}
