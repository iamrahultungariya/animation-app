import { useRef } from 'react';
import { GIRL_RIG } from '../data/characterRigs';
import type { BaseCharacterRigProps, GirlOutfitId, GirlVariantId } from '../data/rigContracts';
import { useGsapRigMotion } from '../hooks/useGsapRigMotion';
import { useRigStore } from '../store/useRigStore';
import { FacialExpressions } from './expressions/FacialExpressions';
import { DetailedHand } from './parts/DetailedHand';

export interface GirlRigSvgProps extends BaseCharacterRigProps {
  outfit?: GirlOutfitId;
  variant?: GirlVariantId;
  /** Optional right-arm shoulder angle (front view, e.g. -125 to adjust hair ribbon) */
  armRightDeg?: number;
  /** Optional right forearm elbow angle (front view) */
  forearmRightDeg?: number;
}

const INK = '#1C1514';

export function GirlRigSvg({
  className = '',
  svgId = 'rig-svg-girl',
  viewOverride,
  disableStoreMotion = false,
  expression,
  viseme = 'rest',
  blink = false,
  outfit = 'casual',
  variant = 'ananya',
  armRightDeg = 0,
  forearmRightDeg = 0,
  externalRef,
}: GirlRigSvgProps) {
  const internalRef = useRef<SVGSVGElement | null>(null);
  const svgRef = externalRef ?? internalRef;
  const {
    viewAngle,
    preset,
    exploded,
    showPivots,
    headOffset,
    visibleParts,
    expression: storeExpression,
  } = useRigStore();

  const resolvedView: 'front' | 'side' | 'back' =
    viewOverride ?? (viewAngle === 'auto' ? (preset === 'walk' ? 'side' : 'front') : viewAngle);
  const resolvedExpression = expression ?? storeExpression;
  const motionView: 'front' | 'side' = resolvedView === 'side' ? 'side' : 'front';
  const leftHandPose = resolvedExpression === 'angry' ? 'fist' : 'open';
  const rightHandPose = resolvedExpression === 'angry' ? 'fist' : preset === 'wave' ? 'peace' : 'open';

  useGsapRigMotion(svgRef, motionView, disableStoreMotion ? 'static' : preset, exploded, headOffset);

  const vis = (show: boolean) => (show ? 1 : 0.08);
  const pivots = resolvedView === 'side' ? GIRL_RIG.pivotsSide : GIRL_RIG.pivotsFront;

  const topFill =
    outfit === 'school_uniform'
      ? '#FFFFFF'
      : outfit === 'home'
        ? 'url(#girl-home-top)'
        : outfit === 'college'
          ? 'url(#girl-college-top)'
          : 'url(#girl-pink-top)';
  const isUniform = outfit === 'school_uniform';
  const isRiya = variant === 'riya';
  const accentPink = isUniform ? '#FFFFFF' : outfit === 'home' ? '#C084FC' : outfit === 'college' ? '#38BDF8' : '#F45B8D';
  const pantsFill = isUniform ? '#1E293B' : outfit === 'home' ? 'url(#girl-home-pants)' : 'url(#girl-cargo-grad)';

  return (
    <svg
      ref={svgRef}
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-35 -25 430 520"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Girl Character Rig (${resolvedView} view)`}
    >
      <title>Girl Character Rig (Maya)</title>
      <defs>
        <radialGradient id="girl-shadow-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#0F172A" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="girl-skin-grad" x1="18%" y1="6%" x2="86%" y2="94%">
          <stop offset="0%" stopColor="#FFECE0" />
          <stop offset="55%" stopColor="#FDE1CE" />
          <stop offset="100%" stopColor="#F3BE9E" />
        </linearGradient>
        <linearGradient id="girl-hair-grad" x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#523123" />
          <stop offset="50%" stopColor="#3E2318" />
          <stop offset="100%" stopColor="#26130C" />
        </linearGradient>
        <linearGradient id="girl-pink-top" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FF86B0" />
          <stop offset="52%" stopColor="#FF6B9E" />
          <stop offset="100%" stopColor="#E6497E" />
        </linearGradient>
        <linearGradient id="girl-home-top" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="50%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>
        <linearGradient id="girl-college-top" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="girl-cargo-grad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#464D5B" />
          <stop offset="50%" stopColor="#343A46" />
          <stop offset="100%" stopColor="#222730" />
        </linearGradient>
        <linearGradient id="girl-home-pants" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="girl-shoe-grad" x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FF86B0" />
          <stop offset="48%" stopColor="#F45B8D" />
          <stop offset="100%" stopColor="#D63B6F" />
        </linearGradient>
      </defs>

      {/* Ground Shadow */}
      <g id="cartoon-layer-shadow">
        <ellipse cx="180" cy="448" rx="74" ry="11" fill="url(#girl-shadow-grad)" />
      </g>

      {resolvedView === 'side' ? (
        <g id="girl-side-rig">
          {/* Far Arm */}
          <g data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path
              d="M174 202 L169 246 Q178 250 187 246 L186 202 Z"
              fill={topFill}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <g data-subpart="forearm-right">
              <path
                d="M172 246 L173 290 L183 290 L183 246 Z"
                fill="url(#girl-skin-grad)"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <DetailedHand
                variant="side"
                cx={178}
                cy={291}
                skinFill="url(#girl-skin-grad)"
                inkColor={INK}
                handSubpart="hand-right"
                propSubpart="hand-prop-right"
              />
            </g>
          </g>

          {/* Side Wide-Leg Cargo Pants & Chunky Sneakers */}
          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            <g data-subpart="leg-right">
              <path
                d="M164 276 L160 398 L195 398 L194 276 Z"
                fill="#222730"
                stroke={INK}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <rect x="157" y="392" width="40" height="16" rx="4" fill="#343A46" stroke={INK} strokeWidth="2.8" />
              <path
                d="M161 408 L195 408 L201 422 Q226 424 228 435 Q228 442 214 442 L160 442 Z"
                fill="#D63B6F"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M212 423 Q227 424 228 434 L210 434 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
              <path d="M159 434 L228 434 Q228 442 214 442 L160 442 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            </g>

            <g data-subpart="leg-left">
              {isUniform ? (
                <>
                  <path d="M158 278 L152 356 L204 356 L196 278 Z" fill="#1E293B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                  <rect x="170" y="356" width="20" height="24" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="2.8" />
                  <rect x="169" y="378" width="22" height="30" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
                  <path
                    d="M162 408 L195 408 L201 422 Q226 424 228 435 Q228 442 214 442 L160 442 Z"
                    fill="#1E293B"
                    stroke={INK}
                    strokeWidth="3.1"
                    strokeLinejoin="round"
                  />
                </>
              ) : (
                <>
                  <path
                    d="M162 276 L157 398 L199 398 L196 276 Z"
                    fill={pantsFill}
                    stroke={INK}
                    strokeWidth="3.3"
                    strokeLinejoin="round"
                  />
                  {/* Side Cargo Pocket */}
                  <rect x="169" y="314" width="22" height="28" rx="3.5" fill="#2A303B" stroke={INK} strokeWidth="2.4" />
                  <path d="M169 322 L191 322" stroke={INK} strokeWidth="2.2" />
                  {/* Wide Folded Cuff */}
                  <rect x="154" y="391" width="46" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />
                  {/* Chunky Pink Sneaker + White Heart + White Sole */}
                  <path
                    d="M160 408 L197 408 L203 422 Q231 424 233 435 Q233 442 218 442 L159 442 Z"
                    fill="url(#girl-shoe-grad)"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path d="M214 423 Q231 424 233 434 L212 434 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
                  <path d="M196 415 L204 417 M198 421 L207 423" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
                  {/* Small White Heart on Sneaker */}
                  <path
                    d="M176 420 C176 417 171 417 171 420 C171 423.5 176 427 176 427 C176 427 181 423.5 181 420 C181 417 176 417 176 420 Z"
                    fill="#FFFFFF"
                    stroke={INK}
                    strokeWidth="1.4"
                  />
                  <path d="M158 433 L233 433 Q232 442 218 442 L159 442 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                </>
              )}
            </g>
          </g>

          {/* Side Torso (Tucked Pink Sweatshirt + Collar) */}
          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            <path
              d="M156 194 Q180 189 202 195 L205 278 Q180 282 155 278 Z"
              fill={topFill}
              stroke={INK}
              strokeWidth="3.3"
              strokeLinejoin="round"
            />
            <path d="M158 265 Q180 272 203 265" fill="none" stroke="#BE185D" strokeWidth="2" opacity="0.45" />
            {/* White Peter-Pan Collar */}
            <path d="M174 192 Q188 205 198 193 L180 189 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            {/* White Heart Patch */}
            <path
              d="M196 218 C196 215 191 215 191 218 C191 221 196 225 196 225 C196 225 201 221 201 218 C201 215 196 215 196 218 Z"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="1.5"
            />
            {outfit === 'college' && (
              <path
                d="M148 200 Q138 232 142 268 L158 268 L158 200 Z"
                fill="#1E293B"
                stroke={INK}
                strokeWidth="2.8"
              />
            )}
          </g>

          {/* Side Head + High Fluffy Ponytail + Pink Scrunchy + Oval Clip */}
          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="170" width="18" height="24" rx="8" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="3" />
            <g data-subpart="ponytail">
              {/* Lush Ponytail out back */}
              <path
                d="M140 82 Q96 74 96 126 Q98 164 124 170 Q138 172 134 152 Q122 140 130 112 Q138 96 146 92 Z"
                fill="url(#girl-hair-grad)"
                stroke={INK}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path d="M118 96 Q104 120 112 154" fill="none" stroke="#6B4433" strokeWidth="2.8" strokeLinecap="round" opacity="0.65" />
              {/* Ribbed Pink Scrunchy */}
              <g>
                <circle cx="137" cy="84" r="6" fill={accentPink} stroke={INK} strokeWidth="2.2" />
                <circle cx="143" cy="91" r="6" fill={accentPink} stroke={INK} strokeWidth="2.2" />
                <circle cx="146" cy="82" r="5.5" fill="#FF86B0" stroke={INK} strokeWidth="2.2" />
              </g>
            </g>

            {/* Cute Rounded Face */}
            <path
              d="M134 120 Q134 70 182 70 Q228 70 228 120 Q228 165 182 172 Q134 165 134 120 Z"
              fill="url(#girl-skin-grad)"
              stroke={INK}
              strokeWidth="3.4"
            />
            {/* Bangs + Cheek-Framing Strand */}
            <path
              d="M132 128 Q132 66 184 66 Q226 68 228 104 Q208 86 184 94 Q166 104 154 134 Q146 164 152 174 Q138 158 132 128 Z"
              fill="url(#girl-hair-grad)"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Oval Pink Hollow Hair Clip */}
            <ellipse
              cx="196"
              cy="88"
              rx="10"
              ry="4.8"
              fill="none"
              stroke={accentPink}
              strokeWidth="4.4"
              transform="rotate(-10 196 88)"
            />
            <ellipse
              cx="196"
              cy="88"
              rx="10"
              ry="4.8"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
              transform="rotate(-10 196 88)"
            />
            {/* Ear + Pink Stud */}
            <circle cx="163" cy="130" r="8" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="2.6" />
            <circle cx="163" cy="136" r="2.6" fill="#FBCFE8" stroke={INK} strokeWidth="1.4" />
            <FacialExpressions view="side" expression={resolvedExpression} viseme={viseme} blink={blink} inkColor={INK} />
          </g>

          {/* Near Arm + 3/4 Sleeve + Pink Wristwatch */}
          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path
              d="M170 198 Q180 194 190 198 L192 246 Q180 251 168 246 Z"
              fill={topFill}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M168 242 Q180 247 192 242" fill="none" stroke={INK} strokeWidth="2.2" />
            <g data-subpart="forearm-left">
              <path
                d="M173 247 L174 290 L185 290 L185 247 Z"
                fill="url(#girl-skin-grad)"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Pink Wristwatch */}
              <rect x="172" y="278" width="14" height="6" rx="2" fill={accentPink} stroke={INK} strokeWidth="1.8" />
              <circle cx="179" cy="281" r="4.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
              <DetailedHand
                variant="side"
                cx={180}
                cy={291}
                skinFill="url(#girl-skin-grad)"
                inkColor={INK}
                handSubpart="hand-left"
                propSubpart="hand-prop-left"
              />
            </g>
          </g>
        </g>
      ) : resolvedView === 'back' ? (
        <g id="girl-back-rig">
          {/* Back Legs / Uniform Pinafore Skirt */}
          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            {isUniform ? (
              <>
                <rect x="143" y="346" width="22" height="62" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="2.8" />
                <rect x="195" y="346" width="22" height="62" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="2.8" />
                <rect x="143" y="388" width="22" height="20" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
                <rect x="195" y="388" width="22" height="20" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
                <path d="M138 276 L222 276 L235 352 Q180 362 125 352 Z" fill="#1E3A8A" stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
                <rect x="132" y="408" width="40" height="32" rx="9" fill="#1E293B" stroke={INK} strokeWidth="3" />
                <rect x="132" y="432" width="40" height="10" rx="4" fill="#0F172A" stroke={INK} strokeWidth="2.6" />
                <rect x="188" y="408" width="40" height="32" rx="9" fill="#1E293B" stroke={INK} strokeWidth="3" />
                <rect x="188" y="432" width="40" height="10" rx="4" fill="#0F172A" stroke={INK} strokeWidth="2.6" />
              </>
            ) : (
              <>
                <path d="M140 276 L131 398 L173 398 L178 276 Z" fill={pantsFill} stroke={INK} strokeWidth="3.3" />
                <path d="M182 276 L187 398 L229 398 L220 276 Z" fill={pantsFill} stroke={INK} strokeWidth="3.3" />
                {/* Back Pockets */}
                <path d="M147 290 L170 290 L168 312 L158 316 L149 312 Z" fill="#2A303B" stroke={INK} strokeWidth="2.4" />
                <path d="M190 290 L213 290 L211 312 L202 316 L192 312 Z" fill="#2A303B" stroke={INK} strokeWidth="2.4" />
                {/* Folded Cuffs */}
                <rect x="128" y="391" width="48" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />
                <rect x="184" y="391" width="48" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />
                {/* Pink Sneakers */}
                <rect x="132" y="408" width="40" height="32" rx="9" fill="url(#girl-shoe-grad)" stroke={INK} strokeWidth="3" />
                <rect x="132" y="432" width="40" height="10" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
                <rect x="188" y="408" width="40" height="32" rx="9" fill="url(#girl-shoe-grad)" stroke={INK} strokeWidth="3" />
                <rect x="188" y="432" width="40" height="10" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
              </>
            )}
          </g>

          {/* Back Arms */}
          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path d="M136 198 L120 244 L134 248 L148 206 Z" fill={topFill} stroke={INK} strokeWidth="3" />
            <path d="M121 246 L112 290 L122 292 L132 248 Z" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="3" />
            <DetailedHand
              variant="back-left"
              cx={116}
              cy={291}
              skinFill="url(#girl-skin-grad)"
              inkColor={INK}
              handSubpart="hand-left"
              propSubpart="hand-prop-left"
            />
          </g>
          <g data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path d="M224 198 L240 244 L226 248 L212 206 Z" fill={topFill} stroke={INK} strokeWidth="3" />
            <path d="M239 246 L248 290 L238 292 L228 248 Z" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="3" />
            <rect x="237" y="276" width="13" height="6" rx="2" fill={accentPink} stroke={INK} strokeWidth="1.8" />
            <DetailedHand
              variant="back-right"
              cx={244}
              cy={291}
              skinFill="url(#girl-skin-grad)"
              inkColor={INK}
              handSubpart="hand-right"
              propSubpart="hand-prop-right"
            />
          </g>

          {/* Back Torso */}
          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            <path
              d="M140 194 Q180 186 220 194 L220 278 Q180 282 140 278 Z"
              fill={topFill}
              stroke={INK}
              strokeWidth="3.3"
            />
          </g>

          {/* Back Head + Full Ponytail */}
          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="170" width="18" height="24" rx="8" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="3" />
            <ellipse cx="180" cy="120" rx="52" ry="52" fill="url(#girl-hair-grad)" stroke={INK} strokeWidth="3.4" />
            {/* Ribbed Pink Scrunchy */}
            <circle cx="174" cy="84" r="6.5" fill={accentPink} stroke={INK} strokeWidth="2.2" />
            <circle cx="186" cy="84" r="6.5" fill={accentPink} stroke={INK} strokeWidth="2.2" />
            <circle cx="180" cy="80" r="6.5" fill="#FF86B0" stroke={INK} strokeWidth="2.2" />
            {/* Flowing Ponytail */}
            <path
              d="M180 86 Q152 104 156 154 Q162 184 180 188 Q198 184 204 154 Q208 104 180 86 Z"
              fill="url(#girl-hair-grad)"
              stroke={INK}
              strokeWidth="3.2"
            />
            <path d="M174 102 Q168 136 174 172" fill="none" stroke="#6B4433" strokeWidth="2.6" strokeLinecap="round" opacity="0.55" />
          </g>
        </g>
      ) : (
        <g id="girl-front-rig">
          {/* FRONT LEGS: Wide-Leg Charcoal Cargo Jeans + Folded Cuffs + Pink Heart Sneakers */}
          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            <g data-subpart="leg-left">
              <g data-subpart="thigh-left">
                <path
                  d="M139 276 L133 350 Q152 360 171 350 L178 276 Z"
                  fill={pantsFill}
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                {/* Left Cargo Flap Pocket (hidden in school_uniform) */}
                {!isUniform && (
                  <>
                    <path d="M133 310 L145 310 L143 342 L131 342 Z" fill="#2A303B" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                    <path d="M132 320 L144 320" stroke={INK} strokeWidth="2" />
                    <path d="M150 288 L148 346" fill="none" stroke="#5B6475" strokeWidth="1.6" opacity="0.45" />
                  </>
                )}
                <g data-subpart="shin-left">
                  {isUniform ? (
                    <>
                      <path
                        d="M134 282 L124 358 L178 358 L176 282 Z"
                        fill="#1E293B"
                        stroke={INK}
                        strokeWidth="3.2"
                        strokeLinejoin="round"
                      />
                      <path d="M148 292 L144 356 M164 292 L162 356" stroke="#0F172A" strokeWidth="2" />
                      <rect x="142" y="358" width="20" height="24" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="2.8" />
                      <rect x="141" y="380" width="22" height="28" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
                      <path
                        d="M135 408 L168 408 L170 432 Q170 442 158 442 L118 442 Q110 442 113 428 Q116 416 135 413 Z"
                        fill="#1E293B"
                        stroke={INK}
                        strokeWidth="3.1"
                        strokeLinejoin="round"
                      />
                      <path d="M140 415 L164 415" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
                    </>
                  ) : (
                    <>
                      <path
                        d="M133 348 Q152 342 171 348 L173 396 L130 396 Z"
                        fill={pantsFill}
                        stroke={INK}
                        strokeWidth="3.3"
                        strokeLinejoin="round"
                      />
                      {/* Wide Folded Cuff */}
                      <rect x="126" y="391" width="49" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />
                      <path d="M128 396 L173 396" stroke="#64748B" strokeWidth="1.4" opacity="0.6" />
                      {/* Chunky Pink Sneaker with White Toe, Laces, Heart & Platform Sole */}
                      <path
                        d="M132 408 L170 408 L173 430 Q173 442 160 442 L114 442 Q103 442 106 427 Q110 414 132 411 Z"
                        fill="url(#girl-shoe-grad)"
                        stroke={INK}
                        strokeWidth="3.2"
                        strokeLinejoin="round"
                      />
                      {/* White Rubber Toe Cap */}
                      <path d="M106 432 Q108 419 124 419 Q129 425 129 434 L106 434 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
                      {/* White Laces */}
                      <path d="M132 414 L142 414 M129 420 L139 420 M127 426 L137 426" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
                      {/* White Heart Emblem */}
                      <path
                        d="M156 419 C156 416 151 416 151 419 C151 422.5 156 426 156 426 C156 426 161 422.5 161 419 C161 416 156 416 156 419 Z"
                        fill="#FFFFFF"
                        stroke={INK}
                        strokeWidth="1.5"
                      />
                      {/* Thick White Sole */}
                      <path d="M106 433 L172 433 L171 442 L111 442 Q105 442 106 433 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                    </>
                  )}
                </g>
              </g>
            </g>

            <g data-subpart="leg-right">
              <g data-subpart="thigh-right">
                <path
                  d="M182 276 L189 350 Q208 360 227 350 L221 276 Z"
                  fill={pantsFill}
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                {/* Right Cargo Flap Pocket (hidden in school_uniform) */}
                {!isUniform && (
                  <>
                    <path d="M215 310 L227 310 L229 342 L217 342 Z" fill="#2A303B" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                    <path d="M216 320 L228 320" stroke={INK} strokeWidth="2" />
                    <path d="M210 288 L212 346" fill="none" stroke="#1E222A" strokeWidth="2" opacity="0.45" />
                  </>
                )}
                <g data-subpart="shin-right">
                  {isUniform ? (
                    <>
                      <path
                        d="M184 282 L182 358 L236 358 L226 282 Z"
                        fill="#1E293B"
                        stroke={INK}
                        strokeWidth="3.2"
                        strokeLinejoin="round"
                      />
                      <path d="M196 292 L198 356 M212 292 L216 356" stroke="#0F172A" strokeWidth="2" />
                      <rect x="198" y="358" width="20" height="24" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="2.8" />
                      <rect x="197" y="380" width="22" height="28" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
                      <path
                        d="M192 408 L225 408 Q244 416 247 428 Q250 442 242 442 L202 442 Q190 442 190 432 Z"
                        fill="#1E293B"
                        stroke={INK}
                        strokeWidth="3.1"
                        strokeLinejoin="round"
                      />
                      <path d="M196 415 L220 415" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
                    </>
                  ) : (
                    <>
                      <path
                        d="M189 348 Q208 342 227 348 L230 396 L187 396 Z"
                        fill={pantsFill}
                        stroke={INK}
                        strokeWidth="3.3"
                        strokeLinejoin="round"
                      />
                      {/* Wide Folded Cuff */}
                      <rect x="185" y="391" width="49" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />
                      <path d="M187 396 L232 396" stroke="#64748B" strokeWidth="1.4" opacity="0.6" />
                      {/* Chunky Pink Sneaker */}
                      <path
                        d="M190 408 L228 408 Q250 414 254 427 Q257 442 246 442 L200 442 Q187 442 187 430 Z"
                        fill="url(#girl-shoe-grad)"
                        stroke={INK}
                        strokeWidth="3.2"
                        strokeLinejoin="round"
                      />
                      <path d="M254 432 Q252 419 236 419 Q231 425 231 434 L254 434 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
                      <path d="M218 414 L228 414 M221 420 L231 420 M223 426 L233 426" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
                      <path
                        d="M204 419 C204 416 199 416 199 419 C199 422.5 204 426 204 426 C204 426 209 422.5 209 419 C209 416 204 416 204 419 Z"
                        fill="#FFFFFF"
                        stroke={INK}
                        strokeWidth="1.5"
                      />
                      <path d="M188 433 L254 433 Q255 442 249 442 L189 442 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                    </>
                  )}
                </g>
              </g>
            </g>
          </g>

          {/* Waistband Overlay (High-Waisted Cargo Top Edge) */}
          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            {/* Pink Sweatshirt Upper Torso */}
            <path
              d="M138 196 Q180 188 222 196 L221 275 Q180 280 139 275 Z"
              fill={topFill}
              stroke={INK}
              strokeWidth="3.3"
              strokeLinejoin="round"
            />
            {/* Soft Sweatshirt Folds near Tuck */}
            {!isUniform && (
              <>
                <path d="M150 266 Q162 272 170 264" fill="none" stroke="#BE185D" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
                <path d="M192 264 Q202 272 212 265" fill="none" stroke="#BE185D" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
                <path d="M142 200 L152 200 L150 268 L141 268 Z" fill="#FFFFFF" opacity="0.18" />
              </>
            )}

            {/* White Peter-Pan Collar */}
            <path
              d="M158 193 Q169 211 180 200 Q191 211 202 193 Q180 189 158 193 Z"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />

            {isUniform ? (
              <>
                {/* Striped Navy-Amber School Tie */}
                <path d="M174 200 L186 200 L189 248 L180 258 L171 248 Z" fill="#1E3A8A" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M173 215 L187 210 M173 229 L188 224 M172 243 L188 238" stroke="#F59E0B" strokeWidth="2.8" />
                {/* Navy Pinafore Bib Straps */}
                <path d="M148 196 L158 272 M212 196 L202 272" stroke="#1E293B" strokeWidth="11" strokeLinecap="round" />
                <path d="M138 270 L222 270 L222 288 L138 288 Z" fill="#1E293B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
              </>
            ) : (
              <>
                {/* White Heart Patch on Left Chest */}
                <path
                  d="M202 223 C202 218.5 195 218.5 195 223 C195 227.5 202 232 202 232 C202 232 209 227.5 209 223 C209 218.5 202 218.5 202 223 Z"
                  fill="#FFFFFF"
                  stroke={INK}
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                {outfit === 'college' && (
                  <g>
                    <path d="M148 196 L154 274" stroke="#1E293B" strokeWidth="6.5" strokeLinecap="round" />
                    <path d="M212 196 L206 274" stroke="#1E293B" strokeWidth="6.5" strokeLinecap="round" />
                  </g>
                )}
                {/* High-Waisted Cargo Waistband */}
                <path
                  d="M138 271 L222 271 L222 288 L138 288 Z"
                  fill={pantsFill}
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <line x1="180" y1="279" x2="180" y2="294" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="180" cy="279" r="3.2" fill="#94A3B8" stroke={INK} strokeWidth="1.8" />
                <rect x="151" y="271" width="5" height="16" rx="1.5" fill="#464D5B" stroke={INK} strokeWidth="1.6" />
                <rect x="204" y="271" width="5" height="16" rx="1.5" fill="#464D5B" stroke={INK} strokeWidth="1.6" />
              </>
            )}
          </g>

          {/* Left Arm (3/4 Puffed Pink Sleeve + Bare Forearm + Detailed Hand) */}
          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path
              d="M136 196 A12 12 0 0 1 148 208 L137 248 Q125 253 114 246 L124 204 A12 12 0 0 1 136 196 Z"
              fill={topFill}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M115 242 Q125 249 136 244" fill="none" stroke={INK} strokeWidth="2.2" />
            <g data-subpart="forearm-left">
              <path
                d="M124 247 L113 288 L123 291 L134 249 Z"
                fill="url(#girl-skin-grad)"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <DetailedHand
                variant="front-left"
                cx={115}
                cy={291}
                skinFill="url(#girl-skin-grad)"
                inkColor={INK}
                pose={leftHandPose}
                handSubpart="hand-left"
                propSubpart="hand-prop-left"
              />
            </g>
          </g>

          {/* Right Arm (3/4 Puffed Pink Sleeve + Bare Forearm + Pink Wristwatch + Detailed Hand) */}
          <g
            data-part="armRight"
            style={{ opacity: vis(visibleParts.armRight) }}
            transform={armRightDeg ? `rotate(${armRightDeg} 224 204)` : undefined}
          >
            <path
              d="M224 196 A12 12 0 0 0 212 208 L223 248 Q235 253 246 246 L236 204 A12 12 0 0 0 224 196 Z"
              fill={topFill}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M245 242 Q235 249 224 244" fill="none" stroke={INK} strokeWidth="2.2" />
            <g
              data-subpart="forearm-right"
              transform={forearmRightDeg ? `rotate(${forearmRightDeg} 233 248)` : undefined}
            >
              <path
                d="M236 247 L247 288 L237 291 L226 249 Z"
                fill="url(#girl-skin-grad)"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Signature Pink Wristwatch */}
              <g transform="rotate(-14 242 280)">
                <rect x="235" y="277" width="14" height="6" rx="2.2" fill={accentPink} stroke={INK} strokeWidth="1.9" />
                <circle cx="242" cy="280" r="4.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.9" />
                <path d="M242 278 L242 280 L244 281" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
              </g>
              <DetailedHand
                variant="front-right"
                cx={245}
                cy={291}
                skinFill="url(#girl-skin-grad)"
                inkColor={INK}
                pose={rightHandPose}
                handSubpart="hand-right"
                propSubpart="hand-prop-right"
              />
            </g>
          </g>

          {/* CUTE HEAD: Ponytail (Ananya) or Short Bob + Glasses (Riya) */}
          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            {!isRiya ? (
              <g data-subpart="ponytail">
                <path
                  d="M214 74 Q258 64 268 118 Q276 164 252 178 Q236 184 226 168 Q234 148 228 118 Q222 96 212 90 Z"
                  fill="url(#girl-hair-grad)"
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path d="M240 86 Q262 114 254 162" fill="none" stroke="#6B4433" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
                <path d="M250 100 Q266 130 262 158" fill="none" stroke="#26130C" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
                <g>
                  <circle cx="218" cy="77" r="6.2" fill={isUniform ? '#FFFFFF' : accentPink} stroke={INK} strokeWidth="2.3" />
                  <circle cx="225" cy="83" r="6.2" fill={isUniform ? '#F8FAFC' : '#FF86B0'} stroke={INK} strokeWidth="2.3" />
                  <circle cx="228" cy="91" r="5.8" fill={isUniform ? '#FFFFFF' : accentPink} stroke={INK} strokeWidth="2.3" />
                </g>
              </g>
            ) : (
              <path
                d="M126 118 Q124 164 138 176 L222 176 Q236 164 234 118 Z"
                fill="url(#girl-hair-grad)"
                stroke={INK}
                strokeWidth="3.2"
              />
            )}

            {/* Neck + Collar Shadow */}
            <rect x="171" y="168" width="18" height="26" rx="8" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="3" />
            <path d="M172 173 Q180 181 188 173" fill="#DF9E7A" opacity="0.55" />

            {/* Ears + Cute Pink Studs */}
            <circle cx="129" cy="128" r="8.5" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="2.8" />
            <path d="M127 124 Q124 128 127 132" fill="none" stroke="#C6875E" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="231" cy="128" r="8.5" fill="url(#girl-skin-grad)" stroke={INK} strokeWidth="2.8" />
            <path d="M233 124 Q236 128 233 132" fill="none" stroke="#C6875E" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="129" cy="135" r="2.8" fill="#FBCFE8" stroke={INK} strokeWidth="1.5" />
            <circle cx="231" cy="135" r="2.8" fill="#FBCFE8" stroke={INK} strokeWidth="1.5" />

            {/* Cute Soft Chubby-Cheek Face */}
            <path
              d="M130 120 Q130 68 180 68 Q230 68 230 120 Q230 164 180 172 Q130 164 130 120 Z"
              fill="url(#girl-skin-grad)"
              stroke={INK}
              strokeWidth="3.4"
            />
            {/* Forehead Cast Shadow under Bangs */}
            <path d="M134 108 Q158 100 184 96 Q204 102 226 108 L226 96 L134 96 Z" fill="#E9B08C" opacity="0.26" />

            {/* Parted Bangs + Wispy Framing Cheek Strands */}
            <path
              d="M128 134 Q124 62 180 62 Q236 62 232 134 Q226 112 216 96 Q198 104 184 90 Q174 108 156 96 Q138 110 128 134 Z"
              fill="url(#girl-hair-grad)"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Cheek-Framing Hair Locks */}
            <path
              d="M129 128 Q122 152 127 174 Q133 158 134 136 Z"
              fill="url(#girl-hair-grad)"
              stroke={INK}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M231 128 Q238 152 233 174 Q227 158 226 136 Z"
              fill="url(#girl-hair-grad)"
              stroke={INK}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />

            {/* Hair Shine Highlight */}
            <path d="M148 76 Q178 68 210 78" fill="none" stroke="#6B4433" strokeWidth="3.4" strokeLinecap="round" opacity="0.65" />

            {/* Signature Pink Hollow Oval Hair Clip */}
            <g transform="rotate(-14 202 88)">
              <ellipse cx="202" cy="88" rx="10.5" ry="5" fill="none" stroke={accentPink} strokeWidth="4.5" />
              <ellipse cx="202" cy="88" rx="10.5" ry="5" fill="none" stroke={INK} strokeWidth="1.6" />
            </g>

            {/* Cute Tiny Nose */}
            <path d="M178.5 136 Q180.5 138.5 182.5 136" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />

            <FacialExpressions
              view="front"
              expression={resolvedExpression}
              viseme={viseme}
              blink={blink}
              eyeY={122}
              mouthY={151}
              irisColor="#3E2318"
              inkColor={INK}
            />
            {isRiya && (
              <g stroke="#1E293B" strokeWidth="2.6" fill="none">
                <circle cx="158" cy="122" r="14" fill="#FFFFFF" fillOpacity="0.14" />
                <circle cx="202" cy="122" r="14" fill="#FFFFFF" fillOpacity="0.14" />
                <line x1="172" y1="122" x2="188" y2="122" />
              </g>
            )}
          </g>
        </g>
      )}

      {showPivots && (
        <g id="girl-pivot-overlay" pointerEvents="none">
          {Object.entries(pivots).map(([k, [px, py]]) => (
            <circle key={k} cx={px} cy={py} r="4.5" fill="#F45B8D" stroke="#FFFFFF" strokeWidth="1.5" />
          ))}
        </g>
      )}
    </svg>
  );
}
