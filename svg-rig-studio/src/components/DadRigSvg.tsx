import { useRef } from 'react';
import { DAD_RIG } from '../data/characterRigs';
import type { BaseCharacterRigProps, DadOutfitId } from '../data/rigContracts';
import { useGsapRigMotion } from '../hooks/useGsapRigMotion';
import { useRigStore } from '../store/useRigStore';
import { FacialExpressions } from './expressions/FacialExpressions';
import { DetailedHand } from './parts/DetailedHand';

export interface DadRigSvgProps extends BaseCharacterRigProps {
  outfit?: DadOutfitId;
  seated?: boolean;
  holdingProps?: boolean;
}

const INK = '#1C1514';

export function DadRigSvg({
  className = '',
  svgId = 'rig-svg-dad',
  viewOverride,
  disableStoreMotion = false,
  expression,
  viseme = 'rest',
  blink = false,
  outfit = 'home_kurta',
  seated = false,
  holdingProps = false,
  externalRef,
}: DadRigSvgProps) {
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
    viewOverride === 'side'
      ? 'side'
      : viewOverride === 'front'
        ? 'front'
        : viewAngle === 'auto'
          ? preset === 'walk'
            ? 'side'
            : 'front'
          : viewAngle;
  const resolvedExpression = expression ?? storeExpression;

  useGsapRigMotion(svgRef, resolvedView, disableStoreMotion ? 'static' : preset, exploded, headOffset);

  const vis = (show: boolean) => (show ? 1 : 0.08);
  const pivots = resolvedView === 'side' ? DAD_RIG.pivotsSide : DAD_RIG.pivotsFront;
  const isKurta = outfit === 'home_kurta';

  return (
    <svg
      ref={svgRef}
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-35 -25 430 520"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Papa Rig Rajesh Verma (${resolvedView} view)`}
    >
      <title>Papa Rig (Rajesh Verma)</title>
      <defs>
        <radialGradient id="dad-shadow-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dad-skin-grad" x1="18%" y1="6%" x2="86%" y2="94%">
          <stop offset="0%" stopColor="#FFE1C8" />
          <stop offset="55%" stopColor="#F1BE98" />
          <stop offset="100%" stopColor="#D4956A" />
        </linearGradient>
        <linearGradient id="dad-hair-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3F3F46" />
          <stop offset="60%" stopColor="#27272A" />
          <stop offset="100%" stopColor="#18181B" />
        </linearGradient>
        <linearGradient id="dad-kurta-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="55%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="dad-shirt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="60%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
        <linearGradient id="dad-pyjama-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="dad-trouser-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="65%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="dad-paper-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="dad-chai-steel" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="35%" stopColor="#F8FAFC" />
          <stop offset="70%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="dad-chai-liquid" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="50%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>

      <g id="cartoon-layer-shadow">
        <ellipse cx="180" cy="448" rx="74" ry="11" fill="url(#dad-shadow-grad)" />
      </g>

      {resolvedView === 'side' ? (
        <g id="dad-side-rig">
          <g data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path d="M174 200 L170 248 L188 248 L186 200 Z" fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-shirt-grad)'} stroke={INK} strokeWidth="3.1" strokeLinejoin="round" />
            <g data-subpart="forearm-right">
              <path d="M172 248 L173 290 L184 290 L184 248 Z" fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-skin-grad)'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M172 282 L184 282" stroke={INK} strokeWidth="2" opacity="0.65" />
              <DetailedHand variant="side" cx={179} cy={291} skinFill="url(#dad-skin-grad)" inkColor={INK} handSubpart="hand-right" propSubpart="hand-prop-right" />
            </g>
          </g>

          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            <g data-subpart="leg-left">
              <path d="M164 286 L160 416 L195 416 L194 286 Z" fill={isKurta ? 'url(#dad-pyjama-grad)' : 'url(#dad-trouser-grad)'} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
              <path d="M162 408 L194 408" stroke={INK} strokeWidth="1.8" opacity="0.5" />
              {isKurta ? (
                <g>
                  <path d="M162 432 Q184 432 204 436 Q207 441 200 443 L162 443 Q158 438 162 432 Z" fill="#451A03" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M172 426 Q186 426 193 434" fill="none" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
                </g>
              ) : (
                <g>
                  <path d="M162 422 Q184 422 204 430 Q210 435 206 442 L162 442 Q158 432 162 422 Z" fill="#451A03" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                  <path d="M161 438 L206 438" stroke="#1C1514" strokeWidth="2.2" />
                </g>
              )}
            </g>
            <g data-subpart="leg-right">
              <path d="M162 286 L158 416 L197 416 L196 286 Z" fill={isKurta ? 'url(#dad-pyjama-grad)' : 'url(#dad-trouser-grad)'} stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
              <path d="M166 348 Q178 352 190 348" fill="none" stroke={INK} strokeWidth="1.8" opacity="0.35" strokeLinecap="round" />
              <path d="M159 408 L196 408" stroke={INK} strokeWidth="1.8" opacity="0.55" />
              {isKurta ? (
                <g>
                  <path d="M163 433 Q186 433 206 437 Q209 442 202 444 L163 444 Q159 439 163 433 Z" fill="#78350F" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
                  <path d="M174 427 Q188 427 195 435" fill="none" stroke="#B45309" strokeWidth="3.2" strokeLinecap="round" />
                </g>
              ) : (
                <g>
                  <path d="M163 423 Q186 423 207 431 Q213 436 209 443 L163 443 Q159 433 163 423 Z" fill="#78350F" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                  <path d="M162 439 L209 439" stroke="#1C1514" strokeWidth="2.2" />
                  <path d="M188 429 Q198 430 203 434" fill="none" stroke="#FDE68A" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
                </g>
              )}
            </g>
          </g>

          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            <path
              d={isKurta ? 'M154 194 Q180 188 206 195 L210 338 Q180 344 150 338 Z' : 'M154 194 Q180 188 206 195 L206 286 Q180 292 154 286 Z'}
              fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-shirt-grad)'}
              stroke={INK}
              strokeWidth="3.3"
              strokeLinejoin="round"
            />
            {isKurta ? (
              <>
                <path d="M168 190 L192 190 L190 198 L170 198 Z" fill="url(#dad-kurta-grad)" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M153 328 L208 328" stroke="#B45309" strokeWidth="1.8" opacity="0.55" />
                <path d="M186 226 L200 226 L200 244 L186 244 Z" fill="none" stroke="#B45309" strokeWidth="1.8" opacity="0.7" />
              </>
            ) : (
              <>
                <path d="M168 189 L190 192 L182 202 L166 195 Z" fill="#E0F2FE" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
                <rect x="154" y="276" width="52" height="10" fill="#1E293B" stroke={INK} strokeWidth="2.4" />
                <rect x="196" y="276" width="8" height="10" rx="1.5" fill="#CBD5E1" stroke={INK} strokeWidth="1.6" />
              </>
            )}
          </g>

          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="168" width="18" height="26" rx="8" fill="url(#dad-skin-grad)" stroke={INK} strokeWidth="3" />
            <path d="M171 169 Q180 179 189 169 L189 178 Q180 184 171 178 Z" fill="#C6865C" opacity="0.55" />
            <path d="M134 120 Q134 70 182 70 Q228 70 228 120 Q228 164 182 172 Q134 164 134 120 Z" fill="url(#dad-skin-grad)" stroke={INK} strokeWidth="3.4" />
            <path d="M132 114 C132 64 174 58 198 62 C218 65 226 80 226 96 C202 84 174 88 156 98 C146 104 146 122 142 132 L132 128 Z" fill="url(#dad-hair-grad)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M148 94 Q172 80 202 82" fill="none" stroke="#52525B" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M150 112 Q154 100 162 96" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="163" cy="130" r="8" fill="url(#dad-skin-grad)" stroke={INK} strokeWidth="2.6" />
            <path d="M161 126 Q165 128 162 134" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
            <FacialExpressions view="side" expression={resolvedExpression} viseme={viseme} blink={blink} eyeY={122} mouthY={152} inkColor={INK} eyelashes={false} ageStyle="mature" />
            {/* Moustache + Specs */}
            <path d="M204 142 Q216 136 226 144 Q216 147 204 144 Z" fill="#18181B" stroke={INK} strokeWidth="1.2" />
            <circle cx="210" cy="122" r="12" fill="#FFFFFF" fillOpacity="0.14" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="204" y1="115" x2="213" y2="128" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.32" strokeLinecap="round" />
            <line x1="168" y1="126" x2="198" y2="122" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path d="M170 198 Q180 194 190 198 L192 248 Q180 252 168 248 Z" fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-shirt-grad)'} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <g data-subpart="forearm-left">
              <path d="M172 248 L173 290 L185 290 L186 248 Z" fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-skin-grad)'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M173 282 L185 282" stroke={INK} strokeWidth="2" opacity="0.65" />
              <rect x="172" y="283" width="14" height="5" rx="1.5" fill="#78350F" stroke={INK} strokeWidth="1.5" />
              <circle cx="183" cy="285.5" r="3" fill="#F8FAFC" stroke={INK} strokeWidth="1.4" />
              <DetailedHand variant="side" cx={179} cy={291} skinFill="url(#dad-skin-grad)" inkColor={INK} handSubpart="hand-left" propSubpart="hand-prop-left" />
            </g>
          </g>
        </g>
      ) : (
        <g id="dad-front-rig">
          {/* Legs (Standing or Tucked Seated) */}
          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            <g data-subpart="leg-left">
              <g data-subpart="thigh-left">
                <path
                  d={seated ? 'M140 282 L134 342 L176 342 L178 282 Z' : 'M140 282 L136 350 L174 350 L178 282 Z'}
                  fill={isKurta ? 'url(#dad-pyjama-grad)' : 'url(#dad-trouser-grad)'}
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {!isKurta && <line x1="156" y1="292" x2="154" y2="344" stroke="#1E293B" strokeWidth="1.6" opacity="0.55" />}
                <g data-subpart="shin-left">
                  <path
                    d={seated ? 'M136 340 L136 382 L174 382 L174 340 Z' : 'M136 348 L136 420 L172 420 L174 348 Z'}
                    fill={isKurta ? 'url(#dad-pyjama-grad)' : 'url(#dad-trouser-grad)'}
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path d={seated ? 'M142 350 Q155 354 168 350' : 'M142 356 Q155 360 168 356'} fill="none" stroke={INK} strokeWidth="1.7" opacity="0.32" strokeLinecap="round" />
                  <path d={seated ? 'M137 375 L173 375' : 'M137 412 L171 412'} stroke={INK} strokeWidth="1.6" opacity="0.45" />
                  {isKurta ? (
                    <g transform={`translate(0, ${seated ? -44 : 0})`}>
                      <path d="M134 432 Q152 426 170 432 L172 440 Q152 443 132 440 Z" fill="#78350F" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
                      <path d="M138 430 Q152 422 166 430" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
                      <path d="M133 438 L171 438" stroke="#451A03" strokeWidth="2" />
                    </g>
                  ) : (
                    <g transform={`translate(0, ${seated ? -44 : 0})`}>
                      <path d="M134 426 Q152 419 170 426 L172 440 Q152 443 132 440 Z" fill="#78350F" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                      <path d="M133 437 L171 437" stroke="#1C1514" strokeWidth="2.2" />
                      <path d="M142 426 Q152 423 162 426" fill="none" stroke="#FDE68A" strokeWidth="1.6" opacity="0.4" strokeLinecap="round" />
                    </g>
                  )}
                </g>
              </g>
            </g>
            <g data-subpart="leg-right">
              <g data-subpart="thigh-right">
                <path
                  d={seated ? 'M182 282 L184 342 L226 342 L220 282 Z' : 'M182 282 L186 350 L224 350 L220 282 Z'}
                  fill={isKurta ? 'url(#dad-pyjama-grad)' : 'url(#dad-trouser-grad)'}
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                {!isKurta && <line x1="204" y1="292" x2="206" y2="344" stroke="#1E293B" strokeWidth="1.6" opacity="0.55" />}
                <g data-subpart="shin-right">
                  <path
                    d={seated ? 'M186 340 L186 382 L224 382 L224 340 Z' : 'M186 348 L188 420 L224 420 L224 348 Z'}
                    fill={isKurta ? 'url(#dad-pyjama-grad)' : 'url(#dad-trouser-grad)'}
                    stroke={INK}
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                  <path d={seated ? 'M192 350 Q205 354 218 350' : 'M192 356 Q205 360 218 356'} fill="none" stroke={INK} strokeWidth="1.7" opacity="0.32" strokeLinecap="round" />
                  <path d={seated ? 'M187 375 L223 375' : 'M189 412 L223 412'} stroke={INK} strokeWidth="1.6" opacity="0.45" />
                  {isKurta ? (
                    <g transform={`translate(0, ${seated ? -44 : 0})`}>
                      <path d="M190 432 Q208 426 226 432 L228 440 Q208 443 188 440 Z" fill="#78350F" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
                      <path d="M194 430 Q208 422 222 430" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
                      <path d="M189 438 L227 438" stroke="#451A03" strokeWidth="2" />
                    </g>
                  ) : (
                    <g transform={`translate(0, ${seated ? -44 : 0})`}>
                      <path d="M190 426 Q208 419 226 426 L228 440 Q208 443 188 440 Z" fill="#78350F" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                      <path d="M189 437 L227 437" stroke="#1C1514" strokeWidth="2.2" />
                      <path d="M198 426 Q208 423 218 426" fill="none" stroke="#FDE68A" strokeWidth="1.6" opacity="0.4" strokeLinecap="round" />
                    </g>
                  )}
                </g>
              </g>
            </g>
          </g>

          {/* Left Arm (+ optional folded Newspaper held naturally in hand) */}
          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path d="M134 196 L118 248 L134 252 L148 208 Z" fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-shirt-grad)'} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M122 243 L133 246" stroke={INK} strokeWidth="1.8" opacity="0.45" strokeLinecap="round" />
            <g data-subpart="forearm-left">
              <path d="M122 248 L112 288 L124 291 L134 250 Z" fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-skin-grad)'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M114 281 L125 284" stroke={INK} strokeWidth="1.8" opacity="0.6" />
              <rect x="113" y="280" width="13" height="5" rx="1.5" transform="rotate(14 119 282)" fill="#78350F" stroke={INK} strokeWidth="1.5" />
              <circle cx="117" cy="283" r="3" fill="#F8FAFC" stroke={INK} strokeWidth="1.4" />
              {holdingProps && (
                <g transform="translate(80, 286) rotate(-14 35 16)">
                  {/* Back folded page depth */}
                  <path d="M4 3 L56 1 L58 38 L6 40 Z" fill="#CBD5E1" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
                  {/* Front broadsheet */}
                  <rect x="0" y="5" width="52" height="36" rx="2" fill="url(#dad-paper-grad)" stroke={INK} strokeWidth="2.4" />
                  {/* Fold crease */}
                  <line x1="2" y1="22" x2="50" y2="22" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 2" />
                  {/* Masthead */}
                  <rect x="5" y="9" width="42" height="6" rx="1" fill="#1E293B" />
                  <line x1="5" y1="17" x2="47" y2="17" stroke="#DC2626" strokeWidth="1.6" />
                  {/* Photo block + 2-column text lines */}
                  <rect x="5" y="25" width="16" height="11" rx="1" fill="#94A3B8" stroke="#475569" strokeWidth="1.1" />
                  <line x1="25" y1="26" x2="46" y2="26" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
                  <line x1="25" y1="31" x2="44" y2="31" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
                  <line x1="25" y1="36" x2="40" y2="36" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
                </g>
              )}
              <DetailedHand
                variant="front-left"
                cx={115}
                cy={291}
                skinFill="url(#dad-skin-grad)"
                inkColor={INK}
                pose={holdingProps ? 'fist' : 'open'}
                handSubpart="hand-left"
                propSubpart="hand-prop-left"
              />
            </g>
          </g>

          {/* Right Arm (+ optional Steel Cutting Chai Glass held naturally in hand) */}
          <g data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path d="M226 196 L242 248 L226 252 L212 208 Z" fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-shirt-grad)'} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M238 243 L227 246" stroke={INK} strokeWidth="1.8" opacity="0.45" strokeLinecap="round" />
            <g data-subpart="forearm-right">
              <path d="M238 248 L248 288 L236 291 L226 250 Z" fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-skin-grad)'} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M246 281 L235 284" stroke={INK} strokeWidth="1.8" opacity="0.6" />
              {holdingProps && (
                <g transform="translate(234, 286)">
                  {/* Subtle rising steam wisps */}
                  <path d="M8 -3 Q5 -9 9 -14" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
                  <path d="M15 -2 Q18 -8 14 -13" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
                  {/* Steel cutting-chai glass body */}
                  <path d="M1 2 L23 2 L19 26 Q12 28 5 26 Z" fill="url(#dad-chai-steel)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
                  {/* Embossed steel rings */}
                  <path d="M3 10 Q12 12 21 10" fill="none" stroke="#64748B" strokeWidth="1.3" opacity="0.75" />
                  <path d="M4 18 Q12 20 20 18" fill="none" stroke="#64748B" strokeWidth="1.3" opacity="0.75" />
                  {/* Flared rim + hot masala chai */}
                  <ellipse cx="12" cy="2" rx="11.5" ry="3.2" fill="#E2E8F0" stroke={INK} strokeWidth="2.1" />
                  <ellipse cx="12" cy="2.6" rx="8.8" ry="2.1" fill="url(#dad-chai-liquid)" />
                  <ellipse cx="10" cy="2.1" rx="3.2" ry="0.8" fill="#FDE68A" opacity="0.65" />
                </g>
              )}
              <DetailedHand
                variant="front-right"
                cx={245}
                cy={291}
                skinFill="url(#dad-skin-grad)"
                inkColor={INK}
                pose={holdingProps ? 'fist' : 'open'}
                handSubpart="hand-right"
                propSubpart="hand-prop-right"
              />
            </g>
          </g>

          {/* Torso */}
          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            <path
              d={isKurta ? 'M134 192 Q180 186 226 192 L228 338 Q180 346 132 338 Z' : 'M134 192 Q180 186 226 192 L222 284 Q180 288 138 284 Z'}
              fill={isKurta ? 'url(#dad-kurta-grad)' : 'url(#dad-shirt-grad)'}
              stroke={INK}
              strokeWidth="3.3"
              strokeLinejoin="round"
            />
            {isKurta ? (
              <>
                {/* Mandarin band collar */}
                <path d="M162 188 Q180 198 198 188 L195 198 Q180 206 165 198 Z" fill="#FDE68A" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                {/* Stitched placket + buttons */}
                <rect x="175" y="199" width="10" height="50" rx="2" fill="#FEF3C7" stroke={INK} strokeWidth="2.1" />
                <circle cx="180" cy="211" r="2.1" fill={INK} />
                <circle cx="180" cy="226" r="2.1" fill={INK} />
                <circle cx="180" cy="241" r="2.1" fill={INK} />
                {/* Chest pocket */}
                <path d="M194 218 L212 218 L212 237 Q203 241 194 237 Z" fill="#FEF3C7" fillOpacity="0.6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
                {/* Fabric fold + hem border */}
                <path d="M148 276 Q158 284 166 280 M212 276 Q202 284 194 280" fill="none" stroke="#B45309" strokeWidth="1.8" opacity="0.45" strokeLinecap="round" />
                <path d="M133 328 L227 328" stroke="#B45309" strokeWidth="1.8" opacity="0.5" />
                <path d="M133 316 L133 336 M227 316 L227 336" stroke={INK} strokeWidth="2.2" />
              </>
            ) : (
              <>
                {/* Shirt collar lapels */}
                <path d="M158 190 L180 207 L166 212 Z" fill="#E0F2FE" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M202 190 L180 207 L194 212 Z" fill="#E0F2FE" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
                {/* Placket + buttons */}
                <line x1="180" y1="207" x2="180" y2="276" stroke="#0284C7" strokeWidth="1.8" opacity="0.5" />
                <circle cx="180" cy="222" r="2" fill={INK} />
                <circle cx="180" cy="242" r="2" fill={INK} />
                <circle cx="180" cy="262" r="2" fill={INK} />
                {/* Chest pocket + pen */}
                <rect x="195" y="218" width="18" height="20" rx="2.5" fill="#E0F2FE" stroke={INK} strokeWidth="1.9" />
                <line x1="201" y1="213" x2="201" y2="223" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
                {/* Belt + loops + buckle */}
                <rect x="137" y="276" width="86" height="12" fill="#1E293B" stroke={INK} strokeWidth="2.8" />
                <rect x="148" y="275" width="5" height="14" rx="1" fill="#334155" stroke={INK} strokeWidth="1.4" />
                <rect x="207" y="275" width="5" height="14" rx="1" fill="#334155" stroke={INK} strokeWidth="1.4" />
                <rect x="173" y="275" width="14" height="14" rx="2.5" fill="#CBD5E1" stroke={INK} strokeWidth="2" />
              </>
            )}
          </g>

          {/* Head: Salt-and-Pepper Hair + Glasses + Moustache */}
          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="168" width="18" height="26" rx="8" fill="url(#dad-skin-grad)" stroke={INK} strokeWidth="3" />
            <path d="M171 169 Q180 180 189 169 L189 178 Q180 185 171 178 Z" fill="#C6865C" opacity="0.55" />
            <circle cx="129" cy="128" r="8.5" fill="url(#dad-skin-grad)" stroke={INK} strokeWidth="2.8" />
            <path d="M126 125 Q130 127 128 132" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="231" cy="128" r="8.5" fill="url(#dad-skin-grad)" stroke={INK} strokeWidth="2.8" />
            <path d="M234 125 Q230 127 232 132" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
            <path
              d="M130 120 Q130 68 180 68 Q230 68 230 120 Q230 164 180 172 Q130 164 130 120 Z"
              fill="url(#dad-skin-grad)"
              stroke={INK}
              strokeWidth="3.4"
            />
            {/* Hair + Grey Temples + Parting Highlight */}
            <path
              d="M126 122 C122 80 144 52 180 52 C216 52 238 80 234 122 C226 102 212 90 192 88 C184 96 172 86 154 90 C138 94 130 106 126 122 Z"
              fill="url(#dad-hair-grad)"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M150 68 Q180 60 210 68" fill="none" stroke="#52525B" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M128 112 L134 98 M232 112 L226 98" stroke="#94A3B8" strokeWidth="3.2" strokeLinecap="round" />

            <FacialExpressions
              view="front"
              expression={resolvedExpression}
              viseme={viseme}
              blink={blink}
              eyeY={122}
              mouthY={154}
              inkColor={INK}
              eyelashes={false}
              ageStyle="mature"
            />

            {/* Moustache */}
            <path d="M163 146 Q180 135 197 146 Q188 151 180 147 Q172 151 163 146 Z" fill="#18181B" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M170 144 Q180 140 190 144" fill="none" stroke="#52525B" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />

            {/* Spectacles with bridge, temple arms & subtle glare */}
            <g stroke="#1E293B" strokeWidth="2.6" fill="none">
              <rect x="143" y="109" width="30" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.14" />
              <rect x="187" y="109" width="30" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.14" />
              <path d="M173 118 Q180 115 187 118" strokeLinecap="round" />
              <line x1="133" y1="117" x2="143" y2="117" strokeWidth="2.2" />
              <line x1="217" y1="117" x2="227" y2="117" strokeWidth="2.2" />
              <line x1="149" y1="113" x2="157" y2="127" stroke="#FFFFFF" strokeWidth="1.7" opacity="0.32" strokeLinecap="round" />
              <line x1="193" y1="113" x2="201" y2="127" stroke="#FFFFFF" strokeWidth="1.7" opacity="0.32" strokeLinecap="round" />
            </g>
          </g>
        </g>
      )}

      {showPivots && (
        <g id="dad-pivot-overlay" pointerEvents="none">
          {Object.entries(pivots).map(([k, [px, py]]) => (
            <circle key={k} cx={px} cy={py} r="4.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
          ))}
        </g>
      )}
    </svg>
  );
}
