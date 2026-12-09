import type { RefObject } from 'react';
import { DetailedHand } from './parts/DetailedHand';

interface BoyBackViewSvgProps {
  externalRef?: RefObject<SVGSVGElement | null>;
  className?: string;
  outfit?: 'varsity' | 'school_uniform';
  namaste?: boolean;
}

const INK = '#1C1514';

/**
 * Back-view of the Cute Cartoon Boy Rig (cobalt varsity jacket, cuffed dark jeans,
 * chunky red sneakers, and bright green backpack) matching BoyRigSvg proportions
 * and preserving `upperBody` / `neck` / 2-bone arm groups for ShortsPlayer.
 */
export function BoyBackViewSvg({
  externalRef,
  className = '',
  outfit = 'varsity',
  namaste = false,
}: BoyBackViewSvgProps) {
  const isUniform = outfit === 'school_uniform';
  const pantsFill = isUniform ? '#1E293B' : '#343A46';
  const shoeFill = isUniform ? '#1E293B' : '#EF4444';
  const soleFill = isUniform ? '#0F172A' : '#F8FAFC';
  const armSleeveFill = isUniform ? '#FFFFFF' : '#F1F5F9';

  return (
    <svg
      ref={externalRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-35 -25 430 520"
      className={`select-none ${className}`}
      role="img"
      aria-label="Boy Character Back View with Green Backpack"
    >
      {/* Ground Shadow */}
      <ellipse cx="180" cy="448" rx="78" ry="12" fill="#0F172A" opacity="0.22" />

      {/* Wide-Leg Cuffed Jeans & Chunky Red Sneakers */}
      <g data-part="legs">
        <g data-subpart="leg-left">
          <path d="M138 286 L132 396 L172 396 L176 286 Z" fill={pantsFill} stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
          {!isUniform && <rect x="128" y="391" width="47" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />}
          {isUniform && <rect x="135" y="396" width="32" height="12" fill="#0F172A" stroke={INK} strokeWidth="2.4" />}
          <rect x="131" y="408" width="41" height="28" rx="8" fill={shoeFill} stroke={INK} strokeWidth="3.1" />
          <rect x="130" y="432" width="43" height="10" rx="4" fill={soleFill} stroke={INK} strokeWidth="2.8" />
        </g>
        <g data-subpart="leg-right">
          <path d="M184 286 L188 396 L228 396 L222 286 Z" fill={pantsFill} stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
          {!isUniform && <rect x="185" y="391" width="47" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />}
          {isUniform && <rect x="189" y="396" width="32" height="12" fill="#0F172A" stroke={INK} strokeWidth="2.4" />}
          <rect x="188" y="408" width="41" height="28" rx="8" fill={shoeFill} stroke={INK} strokeWidth="3.1" />
          <rect x="187" y="432" width="43" height="10" rx="4" fill={soleFill} stroke={INK} strokeWidth="2.8" />
        </g>
      </g>

      {/* Upper Body Group (leans forward/left at hip 180,296 when grabbing door) */}
      <g data-part="upperBody">
        {/* Left Arm (Shoulder 130,206 -> Elbow 109,261) */}
        <g data-part="armLeft" transform={namaste ? 'rotate(18 130 206)' : undefined}>
          <path d="M130 194 C112 204 102 232 98 258 L120 264 C124 242 132 218 140 206 Z" fill={armSleeveFill} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
          <g data-subpart="forearm-left" transform={namaste ? 'rotate(-88 109 261)' : undefined}>
            <path d="M98 258 L120 264 L112 292 L91 286 Z" fill={isUniform ? '#F3BE92' : armSleeveFill} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            {!isUniform && <path d="M91 285 L112 291 L110 301 L89 295 Z" fill="#1E3A8A" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />}
            <DetailedHand
              variant="back-left"
              cx={99}
              cy={298}
              skinFill="#F3BE92"
              inkColor={INK}
              pose="fist"
              handSubpart="hand-left"
              propSubpart="hand-prop-left"
            />
          </g>
        </g>

        {/* Right Arm (Shoulder 230,206 -> Elbow 251,261) */}
        <g data-part="armRight" transform={namaste ? 'rotate(-18 230 206)' : undefined}>
          <path d="M230 194 C248 204 258 232 262 258 L240 264 C236 242 228 218 220 206 Z" fill={armSleeveFill} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
          <g data-subpart="forearm-right" transform={namaste ? 'rotate(88 251 261)' : undefined}>
            <path d="M262 258 L240 264 L248 292 L269 286 Z" fill={isUniform ? '#F3BE92' : armSleeveFill} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            {!isUniform && <path d="M269 285 L248 291 L250 301 L271 295 Z" fill="#1E3A8A" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />}
            <DetailedHand
              variant="back-right"
              cx={261}
              cy={298}
              skinFill="#F3BE92"
              inkColor={INK}
              pose="fist"
              handSubpart="hand-right"
              propSubpart="hand-prop-right"
            />
          </g>
        </g>

        {/* Neck + Collar */}
        <g data-part="neck">
          <rect x="166" y="160" width="28" height="36" rx="10" fill="#F3BE92" stroke={INK} strokeWidth="3.1" />
          <path d="M150 185 Q180 198 210 185 L212 197 Q180 208 148 197 Z" fill={isUniform ? '#FFFFFF' : '#1E3A8A'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        </g>

        {/* Torso (Varsity Jacket + Backpack OR Gulmohar Uniform White Shirt) */}
        <g data-part="body">
          <path d="M134 192 Q180 186 226 192 C231 196 234 224 234 286 C234 295 230 299 222 299 L138 299 C130 299 126 295 126 286 C126 224 129 196 134 192 Z" fill={isUniform ? '#FFFFFF' : '#2563EB'} stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
          <path d="M134 288 L226 288 L225 299 L135 299 Z" fill={isUniform ? '#0F172A' : '#1E3A8A'} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />

          {!isUniform && (
            <g id="boy-backpack">
              <path d="M138 194 C156 184 204 184 222 194 L228 272 C228 290 212 296 180 296 C148 296 132 290 132 272 Z" fill="#4ADE80" stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
              <path d="M136 198 C156 184 204 184 224 198 L220 230 C202 240 158 240 140 230 Z" fill="#86EFAC" stroke={INK} strokeWidth="2.9" strokeLinejoin="round" />
              <rect x="148" y="246" width="64" height="36" rx="10" fill="#22C55E" stroke={INK} strokeWidth="2.8" />
              <path d="M168 186 C168 174 192 174 192 186" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* Cute Rounded Head Back (matching BoyRigSvg dimensions) */}
        <g data-part="head">
          <circle cx="129" cy="128" r="8.5" fill="#F3BE92" stroke={INK} strokeWidth="2.8" />
          <circle cx="231" cy="128" r="8.5" fill="#D69464" stroke={INK} strokeWidth="2.8" />
          <path
            d="M127 124 C121 94 126 64 145 50 C160 38 184 36 208 42 C226 48 236 66 235 96 C235 110 234 120 232 130 C226 155 206 169 180 169 C154 169 133 155 127 124 Z"
            fill="#1E293B"
            stroke={INK}
            strokeWidth="3.3"
            strokeLinejoin="round"
          />
          <path d="M144 68 Q180 50 214 66" fill="none" stroke="#9A5B36" strokeWidth="4.2" strokeLinecap="round" opacity="0.72" />
          <path d="M145 158 L156 148 L168 160 L180 148 L192 160 L204 148 L215 158" fill="none" stroke="#3B1E0F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}
