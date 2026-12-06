import { useRef } from 'react';
import { MOM_RIG } from '../data/characterRigs';
import type { BaseCharacterRigProps, MomOutfitId } from '../data/rigContracts';
import { useGsapRigMotion } from '../hooks/useGsapRigMotion';
import { useRigStore } from '../store/useRigStore';
import { FacialExpressions } from './expressions/FacialExpressions';
import { DetailedHand } from './parts/DetailedHand';

export interface MomRigSvgProps extends BaseCharacterRigProps {
  outfit?: MomOutfitId;
}

const INK = '#1C1514';

export function MomRigSvg({
  className = '',
  svgId = 'rig-svg-mom',
  viewOverride,
  disableStoreMotion = false,
  expression,
  viseme = 'rest',
  blink = false,
  outfit = 'saree_blue',
  externalRef,
}: MomRigSvgProps) {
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

  useGsapRigMotion(svgRef, motionView, disableStoreMotion ? 'static' : preset, exploded, headOffset);

  const vis = (show: boolean) => (show ? 1 : 0.08);
  const pivots = resolvedView === 'side' ? MOM_RIG.pivotsSide : MOM_RIG.pivotsFront;
  const isSalwar = outfit === 'salwar_kurta';
  const leftHandPose = resolvedExpression === 'angry' ? 'fist' : 'open';
  const rightHandPose = resolvedExpression === 'angry' ? 'point' : 'open';

  return (
    <svg
      ref={svgRef}
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-35 -25 430 520"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Mom Character Rig (${resolvedView} view)`}
    >
      <title>Mom Character Rig</title>
      <defs>
        <radialGradient id="mom-shadow-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.24" />
          <stop offset="65%" stopColor="#0F172A" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mom-skin-grad" x1="18%" y1="6%" x2="86%" y2="94%">
          <stop offset="0%" stopColor="#FFE8D4" />
          <stop offset="52%" stopColor="#F9CFAF" />
          <stop offset="100%" stopColor="#E4A77D" />
        </linearGradient>
        <linearGradient id="mom-hair-grad" x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#3B2621" />
          <stop offset="55%" stopColor="#231512" />
          <stop offset="100%" stopColor="#120907" />
        </linearGradient>
        <linearGradient id="mom-blouse-grad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#3D5291" />
          <stop offset="100%" stopColor="#1E2B58" />
        </linearGradient>
        <linearGradient id="mom-saree-grad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#8BB2FF" />
          <stop offset="48%" stopColor="#5E88EA" />
          <stop offset="100%" stopColor="#3E67CA" />
        </linearGradient>
        <linearGradient id="mom-saree-shade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#466FD1" />
          <stop offset="100%" stopColor="#2F52AD" />
        </linearGradient>
        <linearGradient id="mom-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="mom-kurta-grad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Ground Shadow */}
      <g id="cartoon-layer-shadow">
        <ellipse cx="180" cy="448" rx="76" ry="11" fill="url(#mom-shadow-grad)" />
      </g>

      {resolvedView === 'side' ? (
        <g id="mom-side-rig">
          {/* Far Arm */}
          <g data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path
              d="M174 200 L170 232 L187 232 L186 200 Z"
              fill={isSalwar ? 'url(#mom-kurta-grad)' : 'url(#mom-blouse-grad)'}
              stroke={INK}
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            {!isSalwar && <path d="M170 227 L187 227" stroke="#FACC15" strokeWidth="3.2" />}
            <g data-subpart="forearm-right">
              <path
                d="M172 232 L173 290 L183 290 L184 232 Z"
                fill="url(#mom-skin-grad)"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M172 280 L184 280 M172 285 L184 285" stroke="#FACC15" strokeWidth="2.4" />
              <DetailedHand
                variant="side"
                cx={178}
                cy={291}
                skinFill="url(#mom-skin-grad)"
                inkColor={INK}
                handSubpart="hand-right"
                propSubpart="hand-prop-right"
              />
            </g>
          </g>

          {/* Side Lower Body: Continuous Saree Skirt OR Salwar */}
          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            {/* Feet / Sandals peeking neatly from beneath saree hem */}
            <g data-subpart="leg-right">
              {isSalwar && (
                <path d="M166 286 L162 414 L192 414 L192 286 Z" fill="#FFFBEB" stroke={INK} strokeWidth="3.2" />
              )}
              <path
                d="M164 422 Q184 422 204 431 Q212 436 208 442 L162 442 Q158 434 164 422 Z"
                fill="#92400E"
                stroke={INK}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path d="M178 426 Q192 428 197 435" fill="none" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
            </g>
            <g data-subpart="leg-left">
              {isSalwar && (
                <path d="M164 286 L160 414 L194 414 L194 286 Z" fill="#FFFBEB" stroke={INK} strokeWidth="3.2" />
              )}
              <path
                d="M166 422 Q188 422 210 431 Q218 436 214 442 L164 442 Q160 434 166 422 Z"
                fill="#B45309"
                stroke={INK}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path d="M180 426 Q196 428 202 435" fill="none" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* Continuous Flowing Saree Skirt (Side Profile — never split like pants!) */}
            {!isSalwar && (
              <g id="mom-side-saree-skirt">
                <path
                  d="M155 276 C152 326 149 378 147 424 L214 424 C211 376 208 326 204 276 Z"
                  fill="url(#mom-saree-grad)"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                {/* Vertical Saree Pleats & Highlight */}
                <path d="M166 286 Q164 352 162 410" fill="none" stroke="#2F52AD" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M178 286 Q177 352 176 410" fill="none" stroke="#2F52AD" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M192 288 Q195 352 198 410" fill="none" stroke="#93C5FD" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
                {/* Gold Zari Hem Border */}
                <path d="M148 408 L213 408 L214 424 L147 424 Z" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                <path d="M152 416 L209 416" stroke="#78350F" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.7" />
              </g>
            )}
          </g>

          {/* Side Torso: Fitted Blouse + Flowing Pallu (or Kurta + Dupatta) */}
          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            {isSalwar ? (
              <>
                <path
                  d="M154 196 Q180 190 204 196 L210 342 Q180 348 148 342 Z"
                  fill="url(#mom-kurta-grad)"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M148 330 L210 330 L210 342 L148 342 Z" fill="#FFFBEB" stroke={INK} strokeWidth="2.4" />
                {/* Dupatta over shoulder */}
                <path d="M158 192 Q182 214 206 246 L200 264 Q172 232 146 206 Z" fill="#F43F5E" stroke={INK} strokeWidth="2.6" />
              </>
            ) : (
              <>
                {/* Saree Pallu trailing behind back */}
                <path
                  d="M156 198 Q138 226 134 316 Q142 330 156 322 L162 212 Z"
                  fill="url(#mom-saree-shade)"
                  stroke={INK}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path d="M135 304 L156 314" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />

                {/* Fitted Navy Blouse */}
                <path
                  d="M156 194 Q180 189 202 195 L204 268 Q180 272 156 268 Z"
                  fill="url(#mom-blouse-grad)"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                {/* Bare Midriff Peek (authentic saree look!) */}
                <path
                  d="M156 264 L203 264 L204 278 L155 278 Z"
                  fill="url(#mom-skin-grad)"
                  stroke={INK}
                  strokeWidth="2.6"
                />
                {/* Diagonal Draped Saree Pallu Across Torso */}
                <path
                  d="M160 194 Q188 196 196 206 L205 278 L155 278 Q154 226 160 194 Z"
                  fill="url(#mom-saree-grad)"
                  stroke={INK}
                  strokeWidth="3.1"
                  strokeLinejoin="round"
                />
                {/* Pallu Gold Zari Edge */}
                <path
                  d="M162 195 Q185 218 204 256"
                  fill="none"
                  stroke="url(#mom-gold-grad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M158 214 Q178 236 196 268"
                  fill="none"
                  stroke="#2F52AD"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </>
            )}

            {outfit === 'saree_apron' && (
              <g>
                <path
                  d="M164 216 L206 222 L209 348 L160 348 Z"
                  fill="#FFFDF9"
                  stroke={INK}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path d="M164 264 L207 264" stroke="#F43F5E" strokeWidth="3.2" />
                <rect x="174" y="284" width="24" height="22" rx="3" fill="#FEF2F2" stroke={INK} strokeWidth="2" />
              </g>
            )}
          </g>

          {/* Side Head + Low Bun + Sindoor + Bindi + Jhumka */}
          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="170" width="18" height="24" rx="8" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="3" />
            {/* Neat Low Bun */}
            <circle cx="132" cy="128" r="22" fill="url(#mom-hair-grad)" stroke={INK} strokeWidth="3.2" />
            {/* Gajra / Gold Hair Pin */}
            <path d="M148 112 Q144 128 148 144" fill="none" stroke="#FFFBEB" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 7" />

            {/* Cute Rounded Face */}
            <path
              d="M134 120 Q134 70 182 70 Q228 70 228 120 Q228 164 182 172 Q134 164 134 120 Z"
              fill="url(#mom-skin-grad)"
              stroke={INK}
              strokeWidth="3.4"
            />
            {/* Smooth Parted Hair */}
            <path
              d="M132 126 Q132 68 184 68 Q224 70 226 104 Q198 88 172 96 Q150 104 142 134 Z"
              fill="url(#mom-hair-grad)"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M154 80 Q180 74 206 84" fill="none" stroke="#5C3D34" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
            {/* Sindoor + Red Bindi */}
            <path d="M192 75 L192 90" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
            <circle cx="222" cy="105" r="3.8" fill="#DC2626" />

            {/* Ear & Gold Jhumka */}
            <circle cx="163" cy="130" r="8" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="2.6" />
            <circle cx="163" cy="138" r="3.2" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="1.5" />
            <path d="M157 150 L169 150 L163 140 Z" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />

            <FacialExpressions view="side" expression={resolvedExpression} viseme={viseme} blink={blink} inkColor={INK} />
          </g>

          {/* Near Arm (Short Blouse Sleeve + Bare Forearm + Gold Bangles + DetailedHand) */}
          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path
              d="M170 198 Q180 194 190 198 L191 234 Q180 238 169 234 Z"
              fill={isSalwar ? 'url(#mom-kurta-grad)' : 'url(#mom-blouse-grad)'}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {!isSalwar && <path d="M169 229 Q180 233 191 229" fill="none" stroke="#FACC15" strokeWidth="3.2" />}
            <g data-subpart="forearm-left">
              <path
                d="M172 234 L173 290 L184 290 L185 234 Z"
                fill="url(#mom-skin-grad)"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Gold Bangles */}
              <path d="M172 280 L185 280 M172 285 L185 285" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
              <DetailedHand
                variant="side"
                cx={179}
                cy={291}
                skinFill="url(#mom-skin-grad)"
                inkColor={INK}
                handSubpart="hand-left"
                propSubpart="hand-prop-left"
              />
            </g>
          </g>
        </g>
      ) : resolvedView === 'back' ? (
        <g id="mom-back-rig">
          {/* Continuous Saree Skirt (Back) */}
          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            {isSalwar ? (
              <>
                <path d="M142 286 L138 424 L174 424 L178 286 Z" fill="#FFFBEB" stroke={INK} strokeWidth="3.2" />
                <path d="M182 286 L186 424 L222 424 L218 286 Z" fill="#FFFBEB" stroke={INK} strokeWidth="3.2" />
              </>
            ) : (
              <>
                <path
                  d="M138 276 C135 328 132 378 130 424 L230 424 C228 378 225 328 222 276 Z"
                  fill="url(#mom-saree-grad)"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M160 284 L158 408 M180 284 L180 408 M200 284 L202 408" stroke="#2F52AD" strokeWidth="2" opacity="0.65" />
                <path d="M131 408 L229 408 L230 424 L130 424 Z" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="2.8" />
              </>
            )}
            <ellipse cx="154" cy="436" rx="18" ry="6.5" fill="#92400E" stroke={INK} strokeWidth="2.6" />
            <ellipse cx="206" cy="436" rx="18" ry="6.5" fill="#92400E" stroke={INK} strokeWidth="2.6" />
          </g>

          {/* Back Arms + Detailed Hands */}
          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path d="M136 198 L124 234 L140 238 L148 206 Z" fill={isSalwar ? 'url(#mom-kurta-grad)' : 'url(#mom-blouse-grad)'} stroke={INK} strokeWidth="3" />
            <path d="M125 236 L114 290 L124 292 L136 238 Z" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="3" />
            <DetailedHand variant="back-left" cx={116} cy={291} skinFill="url(#mom-skin-grad)" inkColor={INK} handSubpart="hand-left" propSubpart="hand-prop-left" />
          </g>
          <g data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path d="M224 198 L236 234 L220 238 L212 206 Z" fill={isSalwar ? 'url(#mom-kurta-grad)' : 'url(#mom-blouse-grad)'} stroke={INK} strokeWidth="3" />
            <path d="M235 236 L246 290 L236 292 L224 238 Z" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="3" />
            <DetailedHand variant="back-right" cx={244} cy={291} skinFill="url(#mom-skin-grad)" inkColor={INK} handSubpart="hand-right" propSubpart="hand-prop-right" />
          </g>

          {/* Back Blouse + Pallu Cascade */}
          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            <path
              d="M140 194 Q180 186 220 194 L222 276 Q180 282 138 276 Z"
              fill={isSalwar ? 'url(#mom-kurta-grad)' : 'url(#mom-blouse-grad)'}
              stroke={INK}
              strokeWidth="3.3"
            />
            {!isSalwar && (
              <>
                {/* Blouse back U-neck + dori */}
                <path d="M164 192 Q180 218 196 192 Z" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="2.4" />
                {/* Flowing Pallu hanging down over left shoulder */}
                <path
                  d="M142 194 L172 194 L164 358 L128 348 Z"
                  fill="url(#mom-saree-grad)"
                  stroke={INK}
                  strokeWidth="3.1"
                  strokeLinejoin="round"
                />
                <path d="M129 336 L165 346 L164 358 L128 348 Z" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="2.4" />
              </>
            )}
          </g>

          {/* Back Head + Low Bun + Gajra */}
          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="170" width="18" height="24" rx="8" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="3" />
            <ellipse cx="180" cy="120" rx="50" ry="51" fill="url(#mom-hair-grad)" stroke={INK} strokeWidth="3.4" />
            <circle cx="180" cy="148" r="24" fill="url(#mom-hair-grad)" stroke={INK} strokeWidth="3.2" />
            <path d="M160 136 Q180 124 200 136" fill="none" stroke="#FFFBEB" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 7" />
          </g>
        </g>
      ) : (
        <g id="mom-front-rig">
          {/* FRONT LOWER BODY: ONE Continuous Draped Saree Skirt + Center Pleats (NO Split Pants!) */}
          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            {/* Sandals / Feet peeking cleanly out from UNDER the saree hem */}
            <g data-subpart="leg-left">
              {isSalwar && (
                <path d="M144 276 L140 422 L176 422 L178 276 Z" fill="#FFFBEB" stroke={INK} strokeWidth="3.2" />
              )}
              <g data-subpart="thigh-left" />
              <g data-subpart="shin-left">
                <path
                  d="M138 424 Q152 422 168 424 L170 436 Q168 442 152 442 Q134 442 134 434 Z"
                  fill="#B45309"
                  stroke={INK}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path d="M142 431 Q153 426 164 431" fill="none" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>

            <g data-subpart="leg-right">
              {isSalwar && (
                <path d="M182 276 L184 422 L220 422 L216 276 Z" fill="#FFFBEB" stroke={INK} strokeWidth="3.2" />
              )}
              <g data-subpart="thigh-right" />
              <g data-subpart="shin-right">
                <path
                  d="M192 424 Q208 422 222 424 L226 434 Q226 442 208 442 Q192 442 190 436 Z"
                  fill="#B45309"
                  stroke={INK}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path d="M196 431 Q207 426 218 431" fill="none" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
              </g>
            </g>

            {/* Continuous Flowing Draped Saree Skirt */}
            {!isSalwar && (
              <g id="mom-front-saree-skirt">
                <path
                  d="M140 274 C136 322 132 374 128 424 L232 424 C228 374 224 322 220 274 Z"
                  fill="url(#mom-saree-grad)"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                {/* Soft Side Depth Shading */}
                <path d="M141 278 C137 326 134 372 131 408 L148 408 C149 366 151 322 154 278 Z" fill="#93C5FD" opacity="0.28" />
                <path d="M204 278 C208 322 211 366 212 408 L229 408 C226 372 223 326 219 278 Z" fill="#1E3A8A" opacity="0.24" />

                {/* Center Front Saree Pleats (Patli) */}
                <path d="M168 278 L163 408 M176 278 L174 408 M184 278 L186 408 M192 278 L197 408" fill="none" stroke="#2F52AD" strokeWidth="2.2" strokeLinecap="round" />
                {/* Diagonal Hip Tuck Fold */}
                <path d="M140 282 Q178 296 220 280" fill="none" stroke="#2F52AD" strokeWidth="2.4" strokeLinecap="round" />

                {/* Rich Gold Zari Bottom Border */}
                <path d="M129 408 L231 408 L232 424 L128 424 Z" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                <path d="M133 416 L227 416" stroke="#78350F" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.7" />
              </g>
            )}
          </g>

          {/* Left Arm (Fitted Short Blouse Sleeve + Bare Forearm + Gold Bangles + DetailedHand) */}
          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path
              d="M136 196 A12 12 0 0 1 148 208 L141 234 Q130 238 120 233 L126 204 A12 12 0 0 1 136 196 Z"
              fill={isSalwar ? 'url(#mom-kurta-grad)' : 'url(#mom-blouse-grad)'}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {!isSalwar && <path d="M121 229 Q130 233 141 230" fill="none" stroke="#FACC15" strokeWidth="3.2" />}
            <g data-subpart="forearm-left">
              <path
                d="M124 234 L112 288 L122 291 L136 237 Z"
                fill="url(#mom-skin-grad)"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Gold Bangles */}
              <path d="M113 279 L125 282 M112 284 L124 287" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
              <DetailedHand
                variant="front-left"
                cx={115}
                cy={291}
                skinFill="url(#mom-skin-grad)"
                inkColor={INK}
                pose={leftHandPose}
                handSubpart="hand-left"
                propSubpart="hand-prop-left"
              />
            </g>
          </g>

          {/* Right Arm (Fitted Short Blouse Sleeve + Bare Forearm + Gold Bangles + DetailedHand) */}
          <g data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path
              d="M224 196 A12 12 0 0 0 212 208 L219 234 Q230 238 240 233 L234 204 A12 12 0 0 0 224 196 Z"
              fill={isSalwar ? 'url(#mom-kurta-grad)' : 'url(#mom-blouse-grad)'}
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {!isSalwar && <path d="M239 229 Q230 233 219 230" fill="none" stroke="#FACC15" strokeWidth="3.2" />}
            <g data-subpart="forearm-right">
              <path
                d="M236 234 L248 288 L238 291 L224 237 Z"
                fill="url(#mom-skin-grad)"
                stroke={INK}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Gold Bangles */}
              <path d="M235 282 L247 279 M236 287 L248 284" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round" />
              <DetailedHand
                variant="front-right"
                cx={245}
                cy={291}
                skinFill="url(#mom-skin-grad)"
                inkColor={INK}
                pose={rightHandPose}
                handSubpart="hand-right"
                propSubpart="hand-prop-right"
              />
            </g>
          </g>

          {/* FRONT TORSO: Fitted Blouse + Diagonal Draped Saree Pallu (or Kurti + Dupatta) */}
          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            {isSalwar ? (
              <>
                <path
                  d="M140 194 Q180 187 220 194 L224 344 Q180 350 136 344 Z"
                  fill="url(#mom-kurta-grad)"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                <path d="M164 193 Q180 212 196 193" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="2.6" />
                <path d="M136 332 L224 332 L224 344 L136 344 Z" fill="#FFFBEB" stroke={INK} strokeWidth="2.4" />
                {/* Coral Dupatta Draped Gracefully */}
                <path
                  d="M142 194 Q180 236 218 194 L222 214 Q180 256 138 214 Z"
                  fill="#F43F5E"
                  stroke={INK}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <>
                {/* Trailing Pallu Tail Hanging Behind Left Shoulder */}
                <path
                  d="M138 196 C128 228 124 294 126 344 L148 348 L150 202 Z"
                  fill="url(#mom-saree-shade)"
                  stroke={INK}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path d="M126 332 L148 336 L148 348 L126 344 Z" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="2.2" />

                {/* Fitted Navy Blouse */}
                <path
                  d="M138 194 Q180 187 222 194 L218 262 Q180 266 142 262 Z"
                  fill="url(#mom-blouse-grad)"
                  stroke={INK}
                  strokeWidth="3.3"
                  strokeLinejoin="round"
                />
                {/* Blouse Sweetheart Neckline + Mangalsutra Chain */}
                <path d="M160 192 Q180 214 200 192 Z" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M166 194 Q180 210 194 194" fill="none" stroke="#1C1514" strokeWidth="1.6" strokeDasharray="2 2" />
                <circle cx="180" cy="203" r="2.6" fill="#FACC15" stroke={INK} strokeWidth="1" />

                {/* Subtle Midriff Skin Peek (separates blouse from saree waist wrap!) */}
                <path
                  d="M142 258 L218 258 L220 278 L140 278 Z"
                  fill="url(#mom-skin-grad)"
                  stroke={INK}
                  strokeWidth="2.6"
                />

                {/* Draped Diagonal Saree Pallu (from right waist up over left shoulder!) */}
                <path
                  d="M161 196 C181 224 203 254 218 279 L213 282 C198 258 176 228 156 200 Z"
                  fill="#0F172A"
                  opacity="0.2"
                />
                <path
                  d="M140 194 Q152 190 162 195 C182 222 204 252 220 276 L140 276 Q137 236 140 194 Z"
                  fill="url(#mom-saree-grad)"
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {/* Pallu Pleat Folds */}
                <path d="M149 197 Q166 232 196 272" fill="none" stroke="#2F52AD" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M144 214 Q158 242 178 272" fill="none" stroke="#2F52AD" strokeWidth="2" strokeLinecap="round" />
                {/* Gold Zari Pallu Edge */}
                <path
                  d="M160 194 C180 220 202 250 219 275"
                  fill="none"
                  stroke="url(#mom-gold-grad)"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                <path
                  d="M160 194 C180 220 202 250 219 275"
                  fill="none"
                  stroke={INK}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.35"
                />
                {/* Gold Saree Pin / Brooch at Shoulder */}
                <circle cx="151" cy="201" r="3.4" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="1.4" />
              </>
            )}

            {outfit === 'saree_apron' && (
              <g>
                <path
                  d="M150 218 L210 218 L214 348 L146 348 Z"
                  fill="#FFFDF9"
                  stroke={INK}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path d="M148 264 L212 264" stroke="#F43F5E" strokeWidth="3.5" />
                <rect x="166" y="286" width="28" height="24" rx="4" fill="#FEF2F2" stroke={INK} strokeWidth="2" />
              </g>
            )}
          </g>

          {/* CUTE MOM HEAD: Low Bun + Sindoor + Red Bindi + Gold Jhumkas + Cute Rounded Face */}
          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            {/* Low Bun on right-back side */}
            <circle cx="222" cy="136" r="22" fill="url(#mom-hair-grad)" stroke={INK} strokeWidth="3.2" />
            <path d="M206 120 Q218 136 206 152" fill="none" stroke="#FFFBEB" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="1 7" />

            {/* Neck */}
            <rect x="171" y="168" width="18" height="26" rx="8" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="3" />
            <path d="M172 173 Q180 181 188 173" fill="#D4956A" opacity="0.55" />

            {/* Ears & Gold Jhumkas */}
            <circle cx="129" cy="128" r="8.5" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="2.8" />
            <path d="M127 124 Q124 128 127 132" fill="none" stroke="#C6875E" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="231" cy="128" r="8.5" fill="url(#mom-skin-grad)" stroke={INK} strokeWidth="2.8" />
            <path d="M233 124 Q236 128 233 132" fill="none" stroke="#C6875E" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="129" cy="136" r="3" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="1.5" />
            <path d="M124 148 L134 148 L129 138 Z" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="231" cy="136" r="3" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="1.5" />
            <path d="M226 148 L236 148 L231 138 Z" fill="url(#mom-gold-grad)" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />

            {/* Cute Rounded Face */}
            <path
              d="M130 120 Q130 68 180 68 Q230 68 230 120 Q230 164 180 172 Q130 164 130 120 Z"
              fill="url(#mom-skin-grad)"
              stroke={INK}
              strokeWidth="3.4"
            />
            <path d="M134 106 Q158 96 180 92 Q202 96 226 106 L226 94 L134 94 Z" fill="#D4956A" opacity="0.22" />

            {/* Neat Center-Parted Hair + Framing Strands */}
            <path
              d="M128 132 Q126 64 180 64 Q234 64 232 132 Q216 96 180 88 Q144 96 128 132 Z"
              fill="url(#mom-hair-grad)"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M148 78 Q166 72 178 76 M182 76 Q194 72 212 78" fill="none" stroke="#5C3D34" strokeWidth="3" strokeLinecap="round" opacity="0.58" />

            {/* Sindoor & Red Bindi */}
            <path d="M180 68 L180 86" stroke="#DC2626" strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="180" cy="96" r="4.2" fill="#DC2626" />

            {/* Cute Nose */}
            <path d="M178.5 136 Q181 139 182.5 136" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />

            <FacialExpressions
              view="front"
              expression={resolvedExpression}
              viseme={viseme}
              blink={blink}
              eyeY={122}
              mouthY={151}
              irisColor="#3E2318"
              inkColor={INK}
              ageStyle="mature"
            />
          </g>
        </g>
      )}

      {showPivots && (
        <g id="mom-pivot-overlay" pointerEvents="none">
          {Object.entries(pivots).map(([k, [px, py]]) => (
            <circle key={k} cx={px} cy={py} r="4.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
          ))}
        </g>
      )}
    </svg>
  );
}
