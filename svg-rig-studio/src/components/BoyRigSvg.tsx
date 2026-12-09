import { useRef, type RefObject } from 'react';
import { CARTOON_RIG } from '../data/boyRigs';
import type { BoyOutfitId, BoyVariantId, ExpressionId, VisemeId } from '../data/rigContracts';
import { useGsapRigMotion } from '../hooks/useGsapRigMotion';
import { useRigStore, type MotionPreset } from '../store/useRigStore';
import { FacialExpressions } from './expressions/FacialExpressions';
import { DetailedHand } from './parts/DetailedHand';

interface BoyRigSvgProps {
  className?: string;
  svgId?: string;
  viewOverride?: 'front' | 'side';
  pose?: MotionPreset;
  disableStoreMotion?: boolean;
  mood?: 'happy' | 'angry';
  expression?: ExpressionId;
  viseme?: VisemeId;
  blink?: boolean;
  peekRightEye?: boolean;
  outfit?: BoyOutfitId;
  variant?: BoyVariantId;
  missingRightSock?: boolean;
  namaste?: boolean;
  withBackpackStraps?: boolean;
  /** Frame-driven walk cycle phase in radians (used in side view) */
  walkPhase?: number;
  /** Optional near-arm shoulder rotation override in side view (e.g. reaching bedsheet) */
  sideArmRightDeg?: number;
  externalRef?: RefObject<SVGSVGElement | null>;
}

const INK = '#1C1514';

export function BoyRigSvg({
  className = '',
  svgId = 'rig-svg-cartoon',
  viewOverride,
  pose,
  disableStoreMotion = false,
  mood = 'happy',
  expression,
  viseme = 'rest',
  blink = false,
  peekRightEye = false,
  outfit = 'varsity',
  variant = 'aarav',
  missingRightSock = false,
  namaste = false,
  withBackpackStraps = false,
  walkPhase,
  sideArmRightDeg,
  externalRef,
}: BoyRigSvgProps) {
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

  const resolvedView: 'front' | 'side' =
    viewOverride ?? (viewAngle === 'auto' ? (preset === 'walk' ? 'side' : 'front') : viewAngle);
  const resolvedPose: MotionPreset = pose ?? (disableStoreMotion ? 'static' : preset);
  const isSeated = resolvedPose === 'sit' && resolvedView === 'front';
  const resolvedExpression: ExpressionId =
    expression ?? (mood === 'angry' ? 'angry' : storeExpression);
  const handPose = resolvedExpression === 'angry' ? 'fist' : 'open';
  const isUniform = outfit === 'school_uniform';
  const isRohan = variant === 'rohan' || variant === 'aarav';
  const skinGrad = isRohan ? 'url(#crt-rohan-skin)' : 'url(#crt-skin-grad)';
  const hairGrad = isRohan ? 'url(#crt-rohan-hair)' : 'url(#crt-hair-grad)';
  const pantsFill = isUniform ? '#1E293B' : 'url(#crt-jeans-grad)';

  useGsapRigMotion(svgRef, resolvedView, resolvedPose, exploded, headOffset);

  const vis = (show: boolean) => (show ? 1 : 0.08);
  const pivots = resolvedView === 'side' ? CARTOON_RIG.pivotsSide : CARTOON_RIG.pivotsFront;

  return (
    <svg
      ref={svgRef}
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-35 -25 430 520"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Classic Cartoon Reusable Boy Rig (${resolvedView} view)`}
    >
      <title>Classic Cartoon Reusable Boy Rig</title>
      <desc>
        Cute modern 2D cartoon boy character rig matching the unified studio style with Front and
        Side-Profile views, cobalt varsity jacket, sunny yellow tee, cuffed cargo denim, and red sneakers.
      </desc>
      <defs>
        <radialGradient id="crt-shadow-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#0F172A" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="crt-skin-grad" x1="18%" y1="6%" x2="86%" y2="94%">
          <stop offset="0%" stopColor="#FFECE0" />
          <stop offset="52%" stopColor="#FCD9C2" />
          <stop offset="100%" stopColor="#E9B08A" />
        </linearGradient>
        <linearGradient id="crt-rohan-skin" x1="18%" y1="6%" x2="86%" y2="94%">
          <stop offset="0%" stopColor="#FFE1C6" />
          <stop offset="52%" stopColor="#F3BE92" />
          <stop offset="100%" stopColor="#D69464" />
        </linearGradient>
        <linearGradient id="crt-hair-grad" x1="18%" y1="5%" x2="82%" y2="95%">
          <stop offset="0%" stopColor="#8E5434" />
          <stop offset="48%" stopColor="#62361F" />
          <stop offset="100%" stopColor="#3B1E0F" />
        </linearGradient>
        <linearGradient id="crt-rohan-hair" x1="18%" y1="5%" x2="82%" y2="95%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="50%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="crt-jacket-grad" x1="14%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="40%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <linearGradient id="crt-tee-grad" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
        <linearGradient id="crt-trim-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F2357" />
        </linearGradient>
        <linearGradient id="crt-sleeve-grad" x1="15%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="crt-jeans-grad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#464D5B" />
          <stop offset="50%" stopColor="#343A46" />
          <stop offset="100%" stopColor="#222730" />
        </linearGradient>
        <linearGradient id="crt-shoe-grad" x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="40%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#B91C1C" />
        </linearGradient>
        <linearGradient id="crt-shoe-far-grad" x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
      </defs>

      {/* Ground Shadow */}
      <g id="cartoon-layer-shadow">
        {isSeated ? (
          <ellipse cx="188" cy="447" rx="112" ry="13" fill="url(#crt-shadow-grad)" />
        ) : (
          <ellipse cx="180" cy="448" rx="76" ry="11" fill="url(#crt-shadow-grad)" />
        )}
      </g>

      {isSeated ? (
        <g id="boy-front-rig" key="seated">
          {/* Seated Pelvis & Lower Right Leg (Back Layer) */}
          <g id="cartoon-part-legs-back" data-part="legsBack" style={{ opacity: vis(visibleParts.legs) }}>
            {/* Seated Hip/Pelvis Base */}
            <path
              d="M150 360 L218 360 Q222 394 206 406 Q184 414 162 404 Q146 394 150 360 Z"
              fill={pantsFill}
              stroke={INK}
              strokeWidth="3.3"
              strokeLinejoin="round"
            />

            {/* Viewer's Right Leg (Relaxed Seated Outward) */}
            <g data-subpart="leg-right">
              <g data-subpart="thigh-right">
                <path
                  d="M178 360 L236 356 Q246 364 240 384 L214 398 L178 402 Z"
                  fill={pantsFill}
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M190 370 L230 367" fill="none" stroke="#1E222A" strokeWidth="2" opacity="0.45" />

                {/* Right Sneaker (Flat on Ground) */}
                <g data-subpart="shoe-right" transform="translate(35, 4)">
                  <path
                    d="M190 408 L228 408 Q250 414 254 427 Q257 442 246 442 L200 442 Q187 442 187 430 Z"
                    fill={isUniform ? '#1E293B' : 'url(#crt-shoe-far-grad)'}
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M254 432 Q252 419 236 419 Q231 425 231 434 L254 434 Z"
                    fill={isUniform ? '#0F172A' : '#F8FAFC'}
                    stroke={INK}
                    strokeWidth="2.5"
                  />
                  <path
                    d="M218 414 L228 414 M221 420 L231 420 M223 426 L233 426"
                    stroke={isUniform ? '#64748B' : '#FFFFFF'}
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                  {!isUniform && (
                    <>
                      <circle cx="203" cy="422" r="5.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.8" />
                      <circle cx="203" cy="422" r="1.8" fill="#1E3A8A" />
                    </>
                  )}
                  <path
                    d="M188 433 L254 433 Q255 442 249 442 L189 442 Z"
                    fill={isUniform ? '#0F172A' : '#F8FAFC'}
                    stroke={INK}
                    strokeWidth="2.8"
                  />
                </g>

                {/* Right Shin & Cuff (Angled Down-Right into Shoe) */}
                <g data-subpart="shin-right" transform="translate(16, 14) rotate(-18 208 348)">
                  <path
                    d="M189 348 Q208 334 226 348 L229 398 L188 398 Z"
                    fill={pantsFill}
                    stroke={INK}
                    strokeWidth="3.3"
                    strokeLinejoin="round"
                  />
                  {!isUniform && (
                    <>
                      <rect x="185" y="391" width="47" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />
                      <path d="M187 396 L230 396" stroke="#64748B" strokeWidth="1.4" opacity="0.6" />
                    </>
                  )}
                </g>
              </g>
            </g>
          </g>

          {/* Viewer's Right Arm (In front of right thigh, shoulder tucked behind jacket) */}
          <g id="seated-upper-back" transform="translate(4, 68) rotate(3 180 295)">
            <g
              id="cartoon-part-arm-right"
              data-part="armRight"
              data-svg-origin="230 206"
              transform="rotate(-6 230 206)"
              style={{ opacity: vis(visibleParts.armRight) }}
            >
              {isUniform ? (
                <>
                  <path
                    d="M230 194 A13 13 0 0 0 217 206 L226 236 L248 232 L241 200 A13 13 0 0 0 230 194 Z"
                    fill="#FFFFFF"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M249 230 L225 234 L227 242 L251 238 Z"
                    fill="#F8FAFC"
                    stroke={INK}
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <g data-subpart="forearm-right" data-svg-origin="244 248" transform="rotate(28 244 248)">
                    <path
                      d="M245 239 Q236 239 236 248 L245.5 290 L258.5 289 L251 246 Q250 239 245 239 Z"
                      fill={skinGrad}
                      stroke={INK}
                      strokeWidth="3.1"
                      strokeLinejoin="round"
                    />
                    <g transform="rotate(-10 252 290)">
                      <DetailedHand
                        variant="front-right"
                        cx={252}
                        cy={291}
                        skinFill={skinGrad}
                        inkColor={INK}
                        pose={handPose}
                        handSubpart="hand-right"
                        propSubpart="hand-prop-right"
                      />
                    </g>
                  </g>
                </>
              ) : (
                <>
                  <path
                    d="M230 194 A13 13 0 0 0 217 206 L227 238 A12 12 0 0 0 248 235 L241 200 A13 13 0 0 0 230 194 Z"
                    fill="url(#crt-sleeve-grad)"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M248 235 L227 238 L231 248 A12 12 0 0 0 254 245 Z"
                    fill="url(#crt-sleeve-grad)"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <g data-subpart="forearm-right" data-svg-origin="244 248" transform="rotate(28 244 248)">
                    <path
                      d="M244 238 A11.5 11.5 0 0 0 233 248 L240 286 L263 284 L255 247 A11.5 11.5 0 0 0 244 238 Z"
                      fill="url(#crt-sleeve-grad)"
                      stroke={INK}
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M263 279 L240 281 L241 291 L264 289 Z"
                      fill="url(#crt-trim-grad)"
                      stroke={INK}
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    <path d="M262 284 L242 286" stroke="#FFFFFF" strokeWidth="2" />
                    <g transform="rotate(-10 252 290)">
                      <DetailedHand
                        variant="front-right"
                        cx={252}
                        cy={291}
                        skinFill={skinGrad}
                        inkColor={INK}
                        pose={handPose}
                        handSubpart="hand-right"
                        propSubpart="hand-prop-right"
                      />
                    </g>
                  </g>
                </>
              )}
            </g>

            {/* Torso / Body */}
            <g
              id="cartoon-part-body"
              data-part="body"
              data-svg-origin="180 302"
              style={{ opacity: vis(visibleParts.body) }}
            >
              {isUniform ? (
                <>
                  <path
                    d="M134 192 Q180 186 226 192 L224 280 Q180 285 136 280 Z"
                    fill="#FFFFFF"
                    stroke={INK}
                    strokeWidth="3.3"
                    strokeLinejoin="round"
                  />
                  <path d="M210 194 L225 195 L224 278 L210 278 Z" fill="#CBD5E1" opacity="0.45" />
                  <path d="M164 190 L180 206 L172 213 L156 195 Z" fill="#F8FAFC" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M196 190 L180 206 L188 213 L204 195 Z" fill="#F8FAFC" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M174 205 L186 205 L189 258 L180 272 L171 258 Z" fill="#1E3A8A" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M173 218 L187 214 M172 232 L188 228 M172 246 L188 242" stroke="#F8FAFC" strokeWidth="2" />
                  <rect x="193" y="218" width="21" height="22" rx="3" fill="#F8FAFC" stroke={INK} strokeWidth="2.2" />
                  <path d="M135 278 L225 278 L225 294 L135 294 Z" fill="#1E293B" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
                  <rect x="172" y="279" width="16" height="12" rx="2" fill="#94A3B8" stroke={INK} strokeWidth="2.2" />
                </>
              ) : (
                <>
                  <path
                    d="M134 192 Q180 186 226 192 C231 196 234 224 234 286 C234 295 230 299 222 299 L138 299 C130 299 126 295 126 286 C126 224 129 196 134 192 Z"
                    fill="url(#crt-jacket-grad)"
                    stroke={INK}
                    strokeWidth="3.3"
                    strokeLinejoin="round"
                  />
                  <path d="M137 196 L152 196 L149 282 L130 282 Z" fill="#93C5FD" opacity="0.22" />
                  <path d="M210 194 L226 196 L231 282 L212 282 Z" fill="#1E3A8A" opacity="0.48" />
                  <path
                    d="M160 190 L200 190 L194 284 L166 284 Z"
                    fill="url(#crt-tee-grad)"
                    stroke={INK}
                    strokeWidth="2.9"
                    strokeLinejoin="round"
                  />
                  <path d="M164 226 L196 226 L195 238 L165 238 Z" fill="#FFFFFF" opacity="0.92" />
                  <g>
                    <circle cx="153" cy="216" r="3.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.9" />
                    <circle cx="207" cy="216" r="3.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.9" />
                  </g>
                  <g>
                    <circle cx="155" cy="240" r="3.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.9" />
                    <circle cx="205" cy="240" r="3.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.9" />
                  </g>
                  <g>
                    <circle cx="157" cy="264" r="3.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.9" />
                    <circle cx="203" cy="264" r="3.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.9" />
                  </g>
                  <circle cx="215" cy="215" r="9.5" fill="#1E3A8A" stroke="#F8FAFC" strokeWidth="1.8" />
                  <polygon
                    points="215,208 217,212.5 222,213 218.2,216.2 219.4,221 215,218.4 210.6,221 211.8,216.2 208,213 213,212.5"
                    fill="#FACC15"
                    stroke={INK}
                    strokeWidth="1.3"
                  />
                  <path
                    d="M126 284 L234 284 L234 295 C234 298 230 299 222 299 L138 299 C130 299 126 298 126 295 Z"
                    fill="url(#crt-trim-grad)"
                    stroke={INK}
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path d="M129 291 L231 291" stroke="#F8FAFC" strokeWidth="2.3" />
                  <path
                    d="M150 188 Q180 206 210 188 C214 192 211 202 180 205 C149 202 146 192 150 188 Z"
                    fill="url(#crt-trim-grad)"
                    stroke={INK}
                    strokeWidth="2.9"
                    strokeLinejoin="round"
                  />
                  <path d="M155 194 Q180 203 205 194" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </g>
          </g>

          {/* Viewer's Left Leg (Raised Knee in Front of Lower Torso) */}
          <g
            id="cartoon-part-legs"
            data-part="legs"
            data-svg-origin="180 360"
            style={{ opacity: vis(visibleParts.legs) }}
          >
            <g data-subpart="leg-left">
              <g data-subpart="thigh-left">
                <path
                  d="M124 321 Q152 336 178 360 L178 398 Q154 388 138 360 L114 348 Z"
                  fill={pantsFill}
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M132 332 Q152 344 171 364" fill="none" stroke="#64748B" strokeWidth="1.6" opacity="0.45" />

                <g data-subpart="shin-left" transform="translate(-24, 2)">
                  <path
                    d="M134 348 Q134 318 152.5 318 Q171 318 171 348 L172 398 L131 398 Z"
                    fill={pantsFill}
                    stroke={INK}
                    strokeWidth="3.3"
                    strokeLinejoin="round"
                  />
                  <path d="M142 334 L141 388" fill="none" stroke="#64748B" strokeWidth="1.6" opacity="0.45" />
                  {!isUniform && (
                    <>
                      <rect x="128" y="391" width="47" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />
                      <path d="M130 396 L173 396" stroke="#64748B" strokeWidth="1.4" opacity="0.6" />
                    </>
                  )}
                  <path
                    d="M132 408 L170 408 L173 430 Q173 442 160 442 L114 442 Q103 442 106 427 Q110 414 132 411 Z"
                    fill={isUniform ? '#1E293B' : 'url(#crt-shoe-grad)'}
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M106 432 Q108 419 124 419 Q129 425 129 434 L106 434 Z"
                    fill={isUniform ? '#0F172A' : '#FFFFFF'}
                    stroke={INK}
                    strokeWidth="2.5"
                  />
                  <path
                    d="M132 414 L142 414 M129 420 L139 420 M127 426 L137 426"
                    stroke={isUniform ? '#64748B' : '#FFFFFF'}
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                  {!isUniform && (
                    <>
                      <circle cx="157" cy="422" r="5.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                      <circle cx="157" cy="422" r="1.8" fill="#1E3A8A" />
                    </>
                  )}
                  <path
                    d="M106 433 L172 433 L171 442 L111 442 Q105 442 106 433 Z"
                    fill={isUniform ? '#0F172A' : '#FFFFFF'}
                    stroke={INK}
                    strokeWidth="2.8"
                  />
                </g>
              </g>
            </g>
          </g>

          {/* Viewer's Left Arm (Resting Across Raised Knee) + Head (Top Layer) */}
          <g id="seated-upper-front" transform="translate(4, 68) rotate(3 180 295)">
            <g
              id="cartoon-part-arm-left"
              data-part="armLeft"
              data-svg-origin="130 206"
              transform="rotate(12 130 206)"
              style={{ opacity: vis(visibleParts.armLeft) }}
            >
              {isUniform ? (
                <>
                  <path
                    d="M130 194 A13 13 0 0 1 143 206 L134 236 L112 232 L119 200 A13 13 0 0 1 130 194 Z"
                    fill="#FFFFFF"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M111 230 L135 234 L133 242 L109 238 Z"
                    fill="#F8FAFC"
                    stroke={INK}
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <g data-subpart="forearm-left" data-svg-origin="116 248" transform="rotate(-92 116 248)">
                    <path
                      d="M115 239 Q124 239 124 248 L114.5 290 L101.5 289 L109 246 Q110 239 115 239 Z"
                      fill={skinGrad}
                      stroke={INK}
                      strokeWidth="3.1"
                      strokeLinejoin="round"
                    />
                    <g transform="rotate(72 108 290)">
                      <DetailedHand
                        variant="front-left"
                        cx={108}
                        cy={291}
                        skinFill={skinGrad}
                        inkColor={INK}
                        pose={handPose}
                        handSubpart="hand-left"
                        propSubpart="hand-prop-left"
                      />
                    </g>
                  </g>
                </>
              ) : (
                <>
                  <path
                    d="M130 194 A13 13 0 0 1 143 206 L133 238 A12 12 0 0 1 112 235 L119 200 A13 13 0 0 1 130 194 Z"
                    fill="url(#crt-sleeve-grad)"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M112 235 L133 238 L129 248 A12 12 0 0 1 106 245 Z"
                    fill="url(#crt-sleeve-grad)"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <g data-subpart="forearm-left" data-svg-origin="116 248" transform="rotate(-92 116 248)">
                    <path
                      d="M116 238 A11.5 11.5 0 0 1 127 248 L120 286 L97 284 L105 247 A11.5 11.5 0 0 1 116 238 Z"
                      fill="url(#crt-sleeve-grad)"
                      stroke={INK}
                      strokeWidth="3.2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M97 279 L120 281 L119 291 L96 289 Z"
                      fill="url(#crt-trim-grad)"
                      stroke={INK}
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    <path d="M98 284 L118 286" stroke="#FFFFFF" strokeWidth="2" />
                    <g transform="rotate(72 108 290)">
                      <DetailedHand
                        variant="front-left"
                        cx={108}
                        cy={291}
                        skinFill={skinGrad}
                        inkColor={INK}
                        pose={handPose}
                        handSubpart="hand-left"
                        propSubpart="hand-prop-left"
                      />
                    </g>
                  </g>
                </>
              )}
            </g>

            {/* Head (Gently Leveled) */}
            <g
              id="cartoon-part-head"
              data-part="head"
              data-svg-origin="180 192"
              transform="rotate(-2 180 192)"
              style={{ opacity: vis(visibleParts.head) }}
            >
              <rect x="171" y="168" width="18" height="26" rx="8" fill={skinGrad} stroke={INK} strokeWidth="3" />
              <path d="M172 173 Q180 181 188 173" fill="#D49166" opacity="0.55" />

              <circle cx="130" cy="126" r="8" fill={skinGrad} stroke={INK} strokeWidth="2.8" />
              <path d="M128 122 Q125 126 128 130" fill="none" stroke="#C6875E" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="230" cy="126" r="8" fill={skinGrad} stroke={INK} strokeWidth="2.8" />
              <path d="M232 122 Q235 126 232 130" fill="none" stroke="#C6875E" strokeWidth="1.8" strokeLinecap="round" />

              <path
                d="M132 114 Q132 68 180 68 Q228 68 228 114 Q227 146 210 160 Q194 172 180 173 Q166 172 150 160 Q133 146 132 114 Z"
                fill={skinGrad}
                stroke={INK}
                strokeWidth="3.3"
                strokeLinejoin="round"
              />
              <path d="M134 106 Q158 98 182 95 Q206 100 226 107 L226 92 L134 92 Z" fill="#C6865C" opacity="0.24" />
              <ellipse cx="147" cy="138" rx="7" ry="3.5" fill="#E08E6D" opacity="0.22" />
              <ellipse cx="213" cy="138" rx="7" ry="3.5" fill="#E08E6D" opacity="0.22" />

              <path
                d="M127 123 C121 96 126 68 144 53 C158 41 180 37 204 42 C216 44 226 52 232 64 C237 76 238 96 233 123 C229 107 224 96 218 90 C212 98 205 103 197 104 C194 94 188 89 180 88 C170 98 159 103 148 102 C143 96 140 94 136 96 C132 103 129 113 127 123 Z"
                fill={hairGrad}
                stroke={INK}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path d="M150 60 Q176 47 210 56" fill="none" stroke="#64748B" strokeWidth="3.4" strokeLinecap="round" opacity="0.78" />
              <path d="M164 68 Q186 60 206 67" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
              <path d="M158 84 Q174 78 188 84" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" opacity="0.55" />

              <path d="M178 134 Q180 139 183 135" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />

              <FacialExpressions
                view="front"
                expression={resolvedExpression}
                viseme={viseme}
                blink={blink}
                peekRightEye={peekRightEye}
                eyeY={122}
                mouthY={151}
                irisColor="#2D1B12"
                inkColor={INK}
                eyelashes={false}
              />
            </g>
          </g>
        </g>
      ) : resolvedView === 'front' ? (
        <g id="boy-front-rig" key="standing">
          {/* LEGS (Wide-Leg Cuffed Jeans + Chunky Red & White Sneakers) */}
          <g id="cartoon-part-legs" data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            <g data-subpart="leg-left">
              <g data-subpart="thigh-left">
                <path
                  d="M140 284 L134 350 Q152 360 171 350 L178 284 Z"
                  fill={pantsFill}
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M147 294 L145 346" fill="none" stroke="#64748B" strokeWidth="1.6" opacity="0.45" />
                <g data-subpart="shin-left">
                  <path
                    d="M134 348 Q152 342 171 348 L172 398 L131 398 Z"
                    fill={pantsFill}
                    stroke={INK}
                    strokeWidth="3.3"
                    strokeLinejoin="round"
                  />
                  {!isUniform && (
                    <>
                      <rect x="128" y="391" width="47" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />
                      <path d="M130 396 L173 396" stroke="#64748B" strokeWidth="1.4" opacity="0.6" />
                    </>
                  )}
                  {isUniform ? (
                    <>
                      <rect x="135" y="398" width="32" height="12" fill="#0F172A" stroke={INK} strokeWidth="2.4" />
                      <path
                        d="M132 410 L170 410 L173 431 Q173 442 160 442 L114 442 Q103 442 106 428 Q110 416 132 413 Z"
                        fill="#1E293B"
                        stroke={INK}
                        strokeWidth="3.2"
                        strokeLinejoin="round"
                      />
                      <path d="M108 434 L172 434 L171 442 L111 442 Z" fill="#0F172A" stroke={INK} strokeWidth="2.4" />
                      <path d="M130 417 L139 417 M128 423 L137 423" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
                    </>
                  ) : (
                    <>
                      {/* Chunky Red High-Top */}
                      <path
                        d="M132 408 L170 408 L173 430 Q173 442 160 442 L114 442 Q103 442 106 427 Q110 414 132 411 Z"
                        fill="url(#crt-shoe-grad)"
                        stroke={INK}
                        strokeWidth="3.2"
                        strokeLinejoin="round"
                      />
                      <path d="M106 432 Q108 419 124 419 Q129 425 129 434 L106 434 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
                      <path d="M132 414 L142 414 M129 420 L139 420 M127 426 L137 426" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
                      <circle cx="157" cy="422" r="5.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                      <circle cx="157" cy="422" r="1.8" fill="#1E3A8A" />
                      <path d="M106 433 L172 433 L171 442 L111 442 Q105 442 106 433 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                    </>
                  )}
                </g>
              </g>
            </g>

            <g data-subpart="leg-right">
              <g data-subpart="thigh-right">
                <path
                  d="M182 284 L189 350 Q208 360 226 350 L220 284 Z"
                  fill={pantsFill}
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M212 294 L214 346" fill="none" stroke="#1E222A" strokeWidth="2" opacity="0.45" />
                <g data-subpart="shin-right">
                  <path
                    d="M189 348 Q208 342 226 348 L229 398 L188 398 Z"
                    fill={pantsFill}
                    stroke={INK}
                    strokeWidth="3.3"
                    strokeLinejoin="round"
                  />
                  {!isUniform && (
                    <>
                      <rect x="185" y="391" width="47" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />
                      <path d="M187 396 L230 396" stroke="#64748B" strokeWidth="1.4" opacity="0.6" />
                    </>
                  )}
                  {missingRightSock ? (
                    <>
                      <rect x="193" y="398" width="28" height="18" fill={skinGrad} stroke={INK} strokeWidth="2.6" />
                      <path
                        d="M193 414 L222 414 Q238 422 240 434 Q240 442 228 442 L196 442 Q190 442 190 432 Z"
                        fill={skinGrad}
                        stroke={INK}
                        strokeWidth="2.9"
                        strokeLinejoin="round"
                      />
                    </>
                  ) : isUniform ? (
                    <>
                      <rect x="193" y="398" width="32" height="12" fill="#0F172A" stroke={INK} strokeWidth="2.4" />
                      <path
                        d="M190 410 L228 410 Q250 416 254 428 Q257 442 246 442 L200 442 Q187 442 187 431 Z"
                        fill="#1E293B"
                        stroke={INK}
                        strokeWidth="3.2"
                        strokeLinejoin="round"
                      />
                      <path d="M188 434 L252 434 L249 442 L189 442 Z" fill="#0F172A" stroke={INK} strokeWidth="2.4" />
                      <path d="M221 417 L230 417 M223 423 L232 423" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
                    </>
                  ) : (
                    <>
                      <path
                        d="M190 408 L228 408 Q250 414 254 427 Q257 442 246 442 L200 442 Q187 442 187 430 Z"
                        fill="url(#crt-shoe-far-grad)"
                        stroke={INK}
                        strokeWidth="3.2"
                        strokeLinejoin="round"
                      />
                      <path d="M254 432 Q252 419 236 419 Q231 425 231 434 L254 434 Z" fill="#F8FAFC" stroke={INK} strokeWidth="2.5" />
                      <path d="M218 414 L228 414 M221 420 L231 420 M223 426 L233 426" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
                      <circle cx="203" cy="422" r="5.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.8" />
                      <circle cx="203" cy="422" r="1.8" fill="#1E3A8A" />
                      <path d="M188 433 L254 433 Q255 442 249 442 L189 442 Z" fill="#F8FAFC" stroke={INK} strokeWidth="2.8" />
                    </>
                  )}
                </g>
              </g>
            </g>
          </g>

          {/* LEFT ARM */}
          <g id="cartoon-part-arm-left" data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }} transform={namaste ? 'rotate(18 130 206)' : undefined}>
            {isUniform ? (
              <>
                <path
                  d="M130 194 A13 13 0 0 1 143 206 L134 236 L112 232 L119 200 A13 13 0 0 1 130 194 Z"
                  fill="#FFFFFF"
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {/* Crisp folded short-sleeve cuff */}
                <path
                  d="M111 230 L135 234 L133 242 L109 238 Z"
                  fill="#F8FAFC"
                  stroke={INK}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <g data-subpart="forearm-left" transform={namaste ? 'rotate(-108 116 248)' : undefined} style={{ opacity: namaste ? 0 : 1 }}>
                  {/* Natural tapered bare forearm matching wrist ball (cx=108, r=6.8) */}
                  <path
                    d="M115 239 Q124 239 124 248 L114.5 290 L101.5 289 L109 246 Q110 239 115 239 Z"
                    fill={skinGrad}
                    stroke={INK}
                    strokeWidth="3.1"
                    strokeLinejoin="round"
                  />
                  <path d="M112 249 Q116 251 121 249" fill="none" stroke="#C6865C" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
                  <DetailedHand
                    variant="front-left"
                    cx={108}
                    cy={291}
                    skinFill={skinGrad}
                    inkColor={INK}
                    pose={handPose}
                    handSubpart="hand-left"
                    propSubpart="hand-prop-left"
                  />
                </g>
              </>
            ) : (
              <>
                <path
                  d="M130 194 A13 13 0 0 1 143 206 L133 238 A12 12 0 0 1 112 235 L119 200 A13 13 0 0 1 130 194 Z"
                  fill="url(#crt-sleeve-grad)"
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M112 235 L133 238 L129 248 A12 12 0 0 1 106 245 Z"
                  fill="url(#crt-sleeve-grad)"
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <g data-subpart="forearm-left" transform={namaste ? 'rotate(-108 116 248)' : undefined} style={{ opacity: namaste ? 0 : 1 }}>
                  <path
                    d="M116 238 A11.5 11.5 0 0 1 127 248 L120 286 L97 284 L105 247 A11.5 11.5 0 0 1 116 238 Z"
                    fill="url(#crt-sleeve-grad)"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path d="M97 279 L120 281 L119 291 L96 289 Z" fill="url(#crt-trim-grad)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                  <path d="M98 284 L118 286" stroke="#FFFFFF" strokeWidth="2" />
                  <DetailedHand
                    variant="front-left"
                    cx={108}
                    cy={291}
                    skinFill={skinGrad}
                    inkColor={INK}
                    pose={handPose}
                    handSubpart="hand-left"
                    propSubpart="hand-prop-left"
                  />
                </g>
              </>
            )}
          </g>

          {/* RIGHT ARM */}
          <g id="cartoon-part-arm-right" data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }} transform={namaste ? 'rotate(-18 230 206)' : undefined}>
            {isUniform ? (
              <>
                <path
                  d="M230 194 A13 13 0 0 0 217 206 L226 236 L248 232 L241 200 A13 13 0 0 0 230 194 Z"
                  fill="#FFFFFF"
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {/* Crisp folded short-sleeve cuff */}
                <path
                  d="M249 230 L225 234 L227 242 L251 238 Z"
                  fill="#F8FAFC"
                  stroke={INK}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <g data-subpart="forearm-right" transform={namaste ? 'rotate(108 244 248)' : undefined} style={{ opacity: namaste ? 0 : 1 }}>
                  {/* Natural tapered bare forearm matching wrist ball (cx=252, r=6.8) */}
                  <path
                    d="M245 239 Q236 239 236 248 L245.5 290 L258.5 289 L251 246 Q250 239 245 239 Z"
                    fill={skinGrad}
                    stroke={INK}
                    strokeWidth="3.1"
                    strokeLinejoin="round"
                  />
                  <path d="M248 249 Q244 251 239 249" fill="none" stroke="#C6865C" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
                  <DetailedHand
                    variant="front-right"
                    cx={252}
                    cy={291}
                    skinFill={skinGrad}
                    inkColor={INK}
                    pose={handPose}
                    handSubpart="hand-right"
                    propSubpart="hand-prop-right"
                  />
                </g>
              </>
            ) : (
              <>
                <path
                  d="M230 194 A13 13 0 0 0 217 206 L227 238 A12 12 0 0 0 248 235 L241 200 A13 13 0 0 0 230 194 Z"
                  fill="url(#crt-sleeve-grad)"
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M248 235 L227 238 L231 248 A12 12 0 0 0 254 245 Z"
                  fill="url(#crt-sleeve-grad)"
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <g data-subpart="forearm-right" transform={namaste ? 'rotate(108 244 248)' : undefined} style={{ opacity: namaste ? 0 : 1 }}>
                  <path
                    d="M244 238 A11.5 11.5 0 0 0 233 248 L240 286 L263 284 L255 247 A11.5 11.5 0 0 0 244 238 Z"
                    fill="url(#crt-sleeve-grad)"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path d="M263 279 L240 281 L241 291 L264 289 Z" fill="url(#crt-trim-grad)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                  <path d="M262 284 L242 286" stroke="#FFFFFF" strokeWidth="2" />
                  <DetailedHand
                    variant="front-right"
                    cx={252}
                    cy={291}
                    skinFill={skinGrad}
                    inkColor={INK}
                    pose={handPose}
                    handSubpart="hand-right"
                    propSubpart="hand-prop-right"
                  />
                </g>
              </>
            )}
          </g>

          {/* TORSO (VARSITY JACKET OR GULMOHAR SCHOOL UNIFORM) */}
          <g id="cartoon-part-body" data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            {isUniform ? (
              <>
                <path
                  d="M134 192 Q180 186 226 192 L224 280 Q180 285 136 280 Z"
                  fill="#FFFFFF"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M210 194 L225 195 L224 278 L210 278 Z" fill="#CBD5E1" opacity="0.45" />
                {/* Shirt Collar */}
                <path d="M156 190 L180 204 L166 212 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M204 190 L180 204 L194 212 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                {/* Striped Navy-Amber School Tie */}
                <path d="M174 202 L186 202 L189 254 L180 264 L171 254 Z" fill="#1E3A8A" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M173 218 L187 212 M173 232 L188 226 M172 246 L188 240" stroke="#F59E0B" strokeWidth="3" />
                {/* Pocket Crest */}
                <path d="M196 222 L214 222 L214 238 Q205 244 196 238 Z" fill="#F8FAFC" stroke={INK} strokeWidth="2" />
                <circle cx="205" cy="230" r="3" fill="#F59E0B" />
                {/* Navy Trousers Waistband & Belt */}
                <rect x="135" y="274" width="90" height="16" fill="#1E293B" stroke={INK} strokeWidth="3" />
                <rect x="174" y="276" width="12" height="12" rx="2" fill="#FBBF24" stroke={INK} strokeWidth="1.8" />
              </>
            ) : (
              <>
                <path
                  d="M134 192 Q180 186 226 192 C231 196 234 224 234 286 C234 295 230 299 222 299 L138 299 C130 299 126 295 126 286 C126 224 129 196 134 192 Z"
                  fill="url(#crt-jacket-grad)"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M137 196 L152 196 L149 282 L130 282 Z" fill="#93C5FD" opacity="0.22" />
                <path d="M210 194 L226 196 L231 282 L212 282 Z" fill="#1E3A8A" opacity="0.48" />

                {/* Sunny Yellow Tee */}
                <path d="M160 190 L200 190 L194 284 L166 284 Z" fill="url(#crt-tee-grad)" stroke={INK} strokeWidth="2.9" strokeLinejoin="round" />
                <path d="M164 226 L196 226 L195 238 L165 238 Z" fill="#FFFFFF" opacity="0.92" />

                {/* Snap Buttons */}
                {[216, 240, 264].map((y, i) => (
                  <g key={`btns-${i}`}>
                    <circle cx={153 + i * 2} cy={y} r="3.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.9" />
                    <circle cx={207 - i * 2} cy={y} r="3.2" fill="#F8FAFC" stroke={INK} strokeWidth="1.9" />
                  </g>
                ))}

                {/* Varsity Star Crest */}
                <circle cx="215" cy="215" r="9.5" fill="#1E3A8A" stroke="#F8FAFC" strokeWidth="1.8" />
                <polygon
                  points="215,208 217,212.5 222,213 218.2,216.2 219.4,221 215,218.4 210.6,221 211.8,216.2 208,213 213,212.5"
                  fill="#FACC15"
                  stroke={INK}
                  strokeWidth="1.3"
                />

                {/* Ribbed Waistband & Collar */}
                <path d="M126 284 L234 284 L234 295 C234 298 230 299 222 299 L138 299 C130 299 126 298 126 295 Z" fill="url(#crt-trim-grad)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
                <path d="M129 291 L231 291" stroke="#F8FAFC" strokeWidth="2.3" />
                <path d="M150 188 Q180 206 210 188 C214 192 211 202 180 205 C149 202 146 192 150 188 Z" fill="url(#crt-trim-grad)" stroke={INK} strokeWidth="2.9" strokeLinejoin="round" />
                <path d="M155 194 Q180 203 205 194" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              </>
            )}

            {withBackpackStraps && (
              <>
                <path d="M142 192 C137 224 134 256 135 286" fill="none" stroke="#4ADE80" strokeWidth="9" strokeLinecap="round" />
                <path d="M142 192 C137 224 134 256 135 286" fill="none" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
                <path d="M218 192 C223 224 226 256 225 286" fill="none" stroke="#4ADE80" strokeWidth="9" strokeLinecap="round" />
                <path d="M218 192 C223 224 226 256 225 286" fill="none" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
              </>
            )}
          </g>

          {/* Front-of-Chest Namaste Forearms & Folded Hands */}
          {namaste && (
            <g data-subpart="namaste-hands">
              <path d="M118 238 Q138 258 171 246 L173 233 Q146 242 130 228 Z" fill={isUniform ? skinGrad : 'url(#crt-sleeve-grad)'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M242 238 Q222 258 189 246 L187 233 Q214 242 230 228 Z" fill={isUniform ? skinGrad : 'url(#crt-sleeve-grad)'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M170 222 Q180 208 190 222 L187 250 L173 250 Z" fill={skinGrad} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <line x1="180" y1="216" x2="180" y2="248" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
            </g>
          )}

          {/* CUTE ROUNDED HEAD (Matching Girl & Mom Style) */}
          <g id="cartoon-part-head" data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="168" width="18" height="26" rx="8" fill={skinGrad} stroke={INK} strokeWidth="3" />
            <path d="M172 173 Q180 181 188 173" fill="#D49166" opacity="0.55" />

            {/* Ears */}
            <circle cx="130" cy="126" r="8" fill={skinGrad} stroke={INK} strokeWidth="2.8" />
            <path d="M128 122 Q125 126 128 130" fill="none" stroke="#C6875E" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="230" cy="126" r="8" fill={skinGrad} stroke={INK} strokeWidth="2.8" />
            <path d="M232 122 Q235 126 232 130" fill="none" stroke="#C6875E" strokeWidth="1.8" strokeLinecap="round" />

            {/* Clean, Sculpted Handsome Jawline */}
            <path
              d="M132 114 Q132 68 180 68 Q228 68 228 114 Q227 146 210 160 Q194 172 180 173 Q166 172 150 160 Q133 146 132 114 Z"
              fill={skinGrad}
              stroke={INK}
              strokeWidth="3.3"
              strokeLinejoin="round"
            />
            {/* Subtle Forehead Cast Shadow under Bangs */}
            <path d="M134 106 Q158 98 182 95 Q206 100 226 107 L226 92 L134 92 Z" fill="#C6865C" opacity="0.24" />
            {/* Subtle Jaw / Cheekbone Warmth */}
            <ellipse cx="147" cy="138" rx="7" ry="3.5" fill="#E08E6D" opacity="0.22" />
            <ellipse cx="213" cy="138" rx="7" ry="3.5" fill="#E08E6D" opacity="0.22" />

            {/* Stylish Textured Side-Swept Quiff Hairstyle */}
            <path
              d="M127 123 C121 96 126 68 144 53 C158 41 180 37 204 42 C216 44 226 52 232 64 C237 76 238 96 233 123 C229 107 224 96 218 90 C212 98 205 103 197 104 C194 94 188 89 180 88 C170 98 159 103 148 102 C143 96 140 94 136 96 C132 103 129 113 127 123 Z"
              fill={hairGrad}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Layered Bangs & Swept Crown Strands */}
            <path d="M150 60 Q176 47 210 56" fill="none" stroke="#64748B" strokeWidth="3.4" strokeLinecap="round" opacity="0.78" />
            <path d="M164 68 Q186 60 206 67" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
            <path d="M158 84 Q174 78 188 84" fill="none" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" opacity="0.55" />

            {/* Clean Nose */}
            <path d="M178 134 Q180 139 183 135" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />

            <FacialExpressions
              view="front"
              expression={resolvedExpression}
              viseme={viseme}
              blink={blink}
              peekRightEye={peekRightEye}
              eyeY={122}
              mouthY={151}
              irisColor="#2D1B12"
              inkColor={INK}
              eyelashes={false}
            />
          </g>
        </g>
      ) : (
        <g id="boy-side-rig">
          {/* Far Arm */}
          <g
            id="cartoon-part-arm-left"
            data-part="armLeft"
            style={{ opacity: vis(visibleParts.armLeft) }}
            transform={walkPhase !== undefined ? `rotate(${(-Math.sin(walkPhase) * 24).toFixed(2)} 180 206)` : undefined}
          >
            <path
              d={isUniform ? 'M180 196 A12.5 12.5 0 0 1 192.5 208 L191 236 L168 236 L167.5 208 A12.5 12.5 0 0 1 180 196 Z' : 'M180 196 A12.5 12.5 0 0 1 192.5 208 L190.5 250 A11.5 11.5 0 0 1 167.5 250 L167.5 208 A12.5 12.5 0 0 1 180 196 Z'}
              fill={isUniform ? '#F1F5F9' : '#CBD5E1'}
              stroke={INK}
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            {isUniform && <rect x="167" y="232" width="25" height="7" rx="2" fill="#E2E8F0" stroke={INK} strokeWidth="2.4" />}
            <g data-subpart="forearm-left">
              <path
                d={isUniform ? 'M179 239 Q186 239 186 248 L185.5 289 L172.5 289 L172 248 Q172 239 179 239 Z' : 'M179 239 A11.5 11.5 0 0 1 190.5 250 L189 281 L169 281 L167.5 250 A11.5 11.5 0 0 1 179 239 Z'}
                fill={isUniform ? skinGrad : '#CBD5E1'}
                stroke={INK}
                strokeWidth="3.1"
                strokeLinejoin="round"
              />
              {!isUniform && <path d="M168 280 L190 280 L189 291 L169 291 Z" fill="url(#crt-trim-grad)" stroke={INK} strokeWidth="2.7" />}
              <DetailedHand
                variant="side"
                cx={179}
                cy={291}
                skinFill={isUniform ? skinGrad : '#E9B08A'}
                inkColor={INK}
                handSubpart="hand-left"
                propSubpart="hand-prop-left"
              />
            </g>
          </g>

          {/* Side Legs (Uniform Trousers or Wide Cuffed Jeans) */}
          <g id="cartoon-part-legs" data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            <g
              data-subpart="leg-left"
              transform={walkPhase !== undefined ? `rotate(${(Math.sin(walkPhase) * 25).toFixed(2)} 179 286)` : undefined}
            >
              <path d="M164 284 L160 398 L195 398 L194 284 Z" fill={isUniform ? '#0F172A' : '#222730'} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
              {!isUniform && <rect x="157" y="391" width="40" height="17" rx="4.5" fill="#343A46" stroke={INK} strokeWidth="2.8" />}
              {isUniform ? (
                <>
                  <rect x="163" y="398" width="28" height="12" fill="#0F172A" stroke={INK} strokeWidth="2.3" />
                  <path
                    d="M161 410 L195 410 L201 422 Q226 424 228 435 Q228 442 214 442 L160 442 Z"
                    fill="#1E293B"
                    stroke={INK}
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path d="M159 434 L228 434 Q228 442 214 442 L160 442 Z" fill="#0F172A" stroke={INK} strokeWidth="2.4" />
                </>
              ) : (
                <>
                  <path
                    d="M161 408 L195 408 L201 422 Q226 424 228 435 Q228 442 214 442 L160 442 Z"
                    fill="url(#crt-shoe-far-grad)"
                    stroke={INK}
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path d="M212 423 Q227 424 228 434 L210 434 Z" fill="#E2E8F0" stroke={INK} strokeWidth="2.2" />
                  <path d="M159 434 L228 434 Q228 442 214 442 L160 442 Z" fill="#E2E8F0" stroke={INK} strokeWidth="2.6" />
                </>
              )}
            </g>

            <g
              data-subpart="leg-right"
              transform={walkPhase !== undefined ? `rotate(${(-Math.sin(walkPhase) * 25).toFixed(2)} 179 286)` : undefined}
            >
              <path d="M162 284 L157 398 L199 398 L196 284 Z" fill={isUniform ? '#1E293B' : 'url(#crt-jeans-grad)'} stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
              {!isUniform && <rect x="154" y="391" width="46" height="17" rx="4.5" fill="#464D5B" stroke={INK} strokeWidth="3" />}
              {missingRightSock ? (
                <>
                  <rect x="163" y="398" width="28" height="18" fill={skinGrad} stroke={INK} strokeWidth="2.6" />
                  <path
                    d="M160 414 L196 414 Q224 422 228 434 Q228 442 214 442 L159 442 Z"
                    fill={skinGrad}
                    stroke={INK}
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </>
              ) : isUniform ? (
                <>
                  <rect x="163" y="398" width="30" height="12" fill="#0F172A" stroke={INK} strokeWidth="2.4" />
                  <path
                    d="M160 410 L197 410 L203 422 Q231 424 233 435 Q233 442 218 442 L159 442 Z"
                    fill="#1E293B"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path d="M158 434 L232 434 Q232 442 218 442 L159 442 Z" fill="#0F172A" stroke={INK} strokeWidth="2.4" />
                </>
              ) : (
                <>
                  <path
                    d="M160 408 L197 408 L203 422 Q231 424 233 435 Q233 442 218 442 L159 442 Z"
                    fill="url(#crt-shoe-grad)"
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path d="M214 423 Q231 424 233 434 L212 434 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
                  <circle cx="176" cy="422" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                  <circle cx="176" cy="422" r="1.8" fill="#1E3A8A" />
                  <path d="M196 415 L204 417 M198 421 L207 423" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
                  <path d="M158 433 L233 433 Q232 442 218 442 L159 442 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
                </>
              )}
            </g>
          </g>

          {/* Side Body */}
          <g id="cartoon-part-body" data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            {isUniform ? (
              <>
                <path
                  d="M154 194 Q180 188 206 195 L206 286 Q180 292 154 286 Z"
                  fill="#FFFFFF"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M166 190 L190 194 L182 204 L164 196 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M196 202 L205 206 L204 252 L196 248 Z" fill="#1E3A8A" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
                <rect x="154" y="274" width="52" height="11" fill="#0F172A" stroke={INK} strokeWidth="2.6" />
              </>
            ) : (
              <>
                <path
                  d="M156 194 C168 188 198 188 206 195 C211 208 212 248 208 286 C207 295 203 299 195 299 L160 299 C153 299 150 294 151 284 C151 242 153 206 156 194 Z"
                  fill="url(#crt-jacket-grad)"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M202 196 L210 200 L210 284 L202 284 Z" fill="url(#crt-tee-grad)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M151 284 L209 284 L208 296 C207 298 202 299 195 299 L160 299 C153 299 150 295 151 284 Z" fill="url(#crt-trim-grad)" stroke={INK} strokeWidth="2.9" />
                <path d="M153 291 L207 291" stroke="#F8FAFC" strokeWidth="2.3" />
                <path d="M164 188 C174 202 196 202 204 192 C206 196 202 205 180 205 C162 205 158 194 164 188 Z" fill="url(#crt-trim-grad)" stroke={INK} strokeWidth="2.9" />
              </>
            )}
          </g>

          {/* Near Arm */}
          <g
            id="cartoon-part-arm-right"
            data-part="armRight"
            style={{ opacity: vis(visibleParts.armRight) }}
            transform={
              sideArmRightDeg !== undefined
                ? `rotate(${sideArmRightDeg} 180 206)`
                : walkPhase !== undefined
                  ? `rotate(${(Math.sin(walkPhase) * 24).toFixed(2)} 180 206)`
                  : undefined
            }
          >
            <path
              d={isUniform ? 'M180 196 A12.5 12.5 0 0 1 192.5 208 L191 236 L168 236 L167.5 208 A12.5 12.5 0 0 1 180 196 Z' : 'M180 196 A12.5 12.5 0 0 1 192.5 208 L190.5 250 A11.5 11.5 0 0 1 167.5 250 L167.5 208 A12.5 12.5 0 0 1 180 196 Z'}
              fill={isUniform ? '#FFFFFF' : 'url(#crt-sleeve-grad)'}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {isUniform && <rect x="167" y="232" width="25" height="7" rx="2" fill="#F8FAFC" stroke={INK} strokeWidth="2.5" />}
            <g data-subpart="forearm-right">
              <path
                d={isUniform ? 'M179 239 Q186 239 186 248 L185.5 289 L172.5 289 L172 248 Q172 239 179 239 Z' : 'M179 239 A11.5 11.5 0 0 1 190.5 250 L191 281 L168 281 L167.5 250 A11.5 11.5 0 0 1 179 239 Z'}
                fill={isUniform ? skinGrad : 'url(#crt-sleeve-grad)'}
                stroke={INK}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {!isUniform && (
                <>
                  <path d="M167 280 L192 280 L191 291 L168 291 Z" fill="url(#crt-trim-grad)" stroke={INK} strokeWidth="2.8" />
                  <path d="M168 285.5 L191 285.5" stroke="#FFFFFF" strokeWidth="2.1" />
                </>
              )}
              <DetailedHand
                variant="side"
                cx={180}
                cy={291}
                skinFill={skinGrad}
                inkColor={INK}
                handSubpart="hand-right"
                propSubpart="hand-prop-right"
              />
            </g>
          </g>

          {/* Side-Profile Head (Handsome Swept Quiff Style) */}
          <g id="cartoon-part-head" data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="168" width="18" height="26" rx="8" fill={skinGrad} stroke={INK} strokeWidth="3" />
            <path d="M172 172 Q180 180 188 172" fill="#C6865C" opacity="0.5" />
            <path
              d="M134 120 Q134 70 182 70 Q227 70 227 118 Q227 148 212 162 Q196 171 180 172 Q136 164 134 120 Z"
              fill={skinGrad}
              stroke={INK}
              strokeWidth="3.3"
              strokeLinejoin="round"
            />
            <path
              d="M128 126 C122 86 138 50 176 42 C196 38 216 44 228 58 C236 68 238 80 232 90 C220 84 204 83 188 87 C174 91 163 105 153 125 L144 138 C136 139 130 134 128 126 Z"
              fill={hairGrad}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M150 61 Q182 47 216 61" fill="none" stroke="#64748B" strokeWidth="3.4" strokeLinecap="round" opacity="0.75" />
            <path d="M164 72 Q188 63 210 70" fill="none" stroke="#94A3B8" strokeWidth="1.9" strokeLinecap="round" opacity="0.45" />
            <circle cx="163" cy="130" r="8" fill={skinGrad} stroke={INK} strokeWidth="2.6" />
            <path d="M161 126 Q165 128 162 134" fill="none" stroke="#C6875E" strokeWidth="1.7" strokeLinecap="round" />
            <FacialExpressions
              view="side"
              expression={resolvedExpression}
              viseme={viseme}
              blink={blink}
              peekRightEye={peekRightEye}
              eyeY={122}
              mouthY={151}
              irisColor="#2D1B12"
              inkColor={INK}
              eyelashes={false}
            />
          </g>
        </g>
      )}

      {/* Optional Joint Pivot Overlay */}
      {showPivots && (
        <g id="cartoon-pivot-overlay" pointerEvents="none">
          {Object.entries(pivots).map(([name, [cx, cy]]) => (
            <circle key={name} cx={cx} cy={cy} r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          ))}
        </g>
      )}
    </svg>
  );
}
