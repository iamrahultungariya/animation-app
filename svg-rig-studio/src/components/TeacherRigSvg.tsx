import { useRef } from 'react';
import { TEACHER_RIG } from '../data/characterRigs';
import type { BaseCharacterRigProps } from '../data/rigContracts';
import { useGsapRigMotion } from '../hooks/useGsapRigMotion';
import { useRigStore } from '../store/useRigStore';
import { FacialExpressions } from './expressions/FacialExpressions';
import { DetailedHand } from './parts/DetailedHand';

const INK = '#1C1514';

/**
 * Mishra Sir (Maths / Class 10-B Teacher):
 * Crisp white tucked shirt, grey trousers, rectangular specs, receding hair, and chalk hand.
 */
export function TeacherRigSvg({
  className = '',
  svgId = 'rig-svg-teacher',
  viewOverride,
  disableStoreMotion = false,
  expression,
  viseme = 'rest',
  blink = false,
  externalRef,
}: BaseCharacterRigProps) {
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
  const pivots = resolvedView === 'side' ? TEACHER_RIG.pivotsSide : TEACHER_RIG.pivotsFront;

  return (
    <svg
      ref={svgRef}
      id={svgId}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-35 -25 430 520"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Mishra Sir Maths Teacher Rig (${resolvedView} view)`}
    >
      <title>Mishra Sir (Maths Teacher)</title>
      <defs>
        <radialGradient id="tch-shadow-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tch-skin-grad" x1="18%" y1="6%" x2="86%" y2="94%">
          <stop offset="0%" stopColor="#FFE4CD" />
          <stop offset="55%" stopColor="#F4C29E" />
          <stop offset="100%" stopColor="#D79970" />
        </linearGradient>
        <linearGradient id="tch-hair-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="60%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="tch-shirt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id="tch-trouser-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="65%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
      </defs>

      <g id="cartoon-layer-shadow">
        <ellipse cx="180" cy="448" rx="74" ry="11" fill="url(#tch-shadow-grad)" />
      </g>

      {resolvedView === 'side' ? (
        <g id="teacher-side-rig">
          <g data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path d="M174 200 L170 248 L188 248 L186 200 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3.1" strokeLinejoin="round" />
            <g data-subpart="forearm-right">
              <path d="M172 248 L173 290 L184 290 L184 248 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M172 281 L184 281" stroke={INK} strokeWidth="2" opacity="0.65" />
              <DetailedHand variant="side" cx={179} cy={291} skinFill="url(#tch-skin-grad)" inkColor={INK} handSubpart="hand-right" propSubpart="hand-prop-right" />
            </g>
          </g>
          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            <g data-subpart="leg-left">
              <path d="M164 282 L160 416 L195 416 L194 282 Z" fill="url(#tch-trouser-grad)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
              <path d="M161 408 L194 408" stroke={INK} strokeWidth="1.8" opacity="0.5" />
              <path d="M162 422 Q184 422 204 430 Q210 435 206 442 L162 442 Q158 432 162 422 Z" fill="#1E293B" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M161 438 L206 438" stroke="#0F172A" strokeWidth="2.2" />
            </g>
            <g data-subpart="leg-right">
              <path d="M162 282 L158 416 L197 416 L196 282 Z" fill="url(#tch-trouser-grad)" stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
              <path d="M166 348 Q178 352 190 348" fill="none" stroke={INK} strokeWidth="1.8" opacity="0.35" strokeLinecap="round" />
              <path d="M159 408 L196 408" stroke={INK} strokeWidth="1.8" opacity="0.55" />
              <path d="M163 423 Q186 423 207 431 Q213 436 209 443 L163 443 Q159 433 163 423 Z" fill="#0F172A" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M162 439 L209 439" stroke="#020617" strokeWidth="2.2" />
              <path d="M188 429 Q198 430 203 434" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
            </g>
          </g>
          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            <path d="M154 194 Q180 188 206 195 L206 284 Q180 290 154 284 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
            <path d="M168 189 L190 192 L182 203 L166 195 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="186" y="218" width="14" height="18" rx="2" fill="#F8FAFC" stroke={INK} strokeWidth="1.8" />
            <line x1="192" y1="213" x2="192" y2="222" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="154" y="274" width="52" height="10" fill="#1E293B" stroke={INK} strokeWidth="2.4" />
            <rect x="196" y="274" width="8" height="10" rx="1.5" fill="#FBBF24" stroke={INK} strokeWidth="1.6" />
          </g>
          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="168" width="18" height="26" rx="8" fill="url(#tch-skin-grad)" stroke={INK} strokeWidth="3" />
            <path d="M171 169 Q180 179 189 169 L189 178 Q180 184 171 178 Z" fill="#C6865C" opacity="0.55" />
            <path d="M134 120 Q134 70 182 70 Q228 70 228 120 Q228 164 182 172 Q134 164 134 120 Z" fill="url(#tch-skin-grad)" stroke={INK} strokeWidth="3.4" />
            {/* Smooth continuous receding side-view hair wrapping neatly around the ear */}
            <path
              d="M132 126 C130 82 152 62 184 64 C198 65 206 72 208 82 C192 80 178 86 168 96 C158 104 156 122 152 132 L134 132 Z"
              fill="url(#tch-hair-grad)"
              stroke={INK}
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            <path d="M148 92 Q168 78 192 78" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            <path d="M146 114 Q150 102 156 98" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="163" cy="130" r="8" fill="url(#tch-skin-grad)" stroke={INK} strokeWidth="2.6" />
            <path d="M161 126 Q165 128 162 134" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
            <FacialExpressions view="side" expression={resolvedExpression} viseme={viseme} blink={blink} eyeY={122} mouthY={152} inkColor={INK} eyelashes={false} ageStyle="mature" />
            <path d="M204 142 Q216 136 225 144 Q216 147 204 144 Z" fill="#334155" stroke={INK} strokeWidth="1.2" />
            <rect x="198" y="110" width="24" height="18" rx="4" fill="#FFFFFF" fillOpacity="0.14" stroke="#1E293B" strokeWidth="2.4" />
            <line x1="203" y1="114" x2="211" y2="125" stroke="#FFFFFF" strokeWidth="1.7" opacity="0.32" strokeLinecap="round" />
            <line x1="168" y1="125" x2="198" y2="120" stroke="#1E293B" strokeWidth="2.3" strokeLinecap="round" />
          </g>
          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path d="M170 198 Q180 194 190 198 L192 248 Q180 252 168 248 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <g data-subpart="forearm-left">
              <path d="M172 248 L173 290 L185 290 L186 248 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M173 281 L185 281" stroke={INK} strokeWidth="2" opacity="0.65" />
              <rect x="172" y="283" width="14" height="5" rx="1.5" fill="#1E293B" stroke={INK} strokeWidth="1.5" />
              <circle cx="183" cy="285.5" r="3" fill="#F8FAFC" stroke={INK} strokeWidth="1.4" />
              <DetailedHand variant="side" cx={179} cy={291} skinFill="url(#tch-skin-grad)" inkColor={INK} handSubpart="hand-left" propSubpart="hand-prop-left" />
            </g>
          </g>
        </g>
      ) : (
        <g id="teacher-front-rig">
          <g data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            <g data-subpart="leg-left">
              <g data-subpart="thigh-left">
                <path d="M140 282 L136 350 L174 350 L178 282 Z" fill="url(#tch-trouser-grad)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                <line x1="156" y1="290" x2="154" y2="346" stroke="#1E293B" strokeWidth="1.6" opacity="0.55" />
                <g data-subpart="shin-left">
                  <path d="M136 348 L136 420 L172 420 L174 348 Z" fill="url(#tch-trouser-grad)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                  <path d="M142 356 Q155 360 168 356" fill="none" stroke={INK} strokeWidth="1.7" opacity="0.32" strokeLinecap="round" />
                  <path d="M137 412 L171 412" stroke={INK} strokeWidth="1.6" opacity="0.45" />
                  {/* Formal Oxford Shoe */}
                  <path d="M134 426 Q152 419 170 426 L172 440 Q152 443 132 440 Z" fill="#1E293B" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                  <path d="M133 437 L171 437" stroke="#020617" strokeWidth="2.2" />
                  <path d="M142 426 Q152 423 162 426" fill="none" stroke="#94A3B8" strokeWidth="1.6" opacity="0.45" strokeLinecap="round" />
                </g>
              </g>
            </g>
            <g data-subpart="leg-right">
              <g data-subpart="thigh-right">
                <path d="M182 282 L186 350 L224 350 L220 282 Z" fill="url(#tch-trouser-grad)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                <line x1="204" y1="290" x2="206" y2="346" stroke="#1E293B" strokeWidth="1.6" opacity="0.55" />
                <g data-subpart="shin-right">
                  <path d="M186 348 L188 420 L224 420 L224 348 Z" fill="url(#tch-trouser-grad)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
                  <path d="M192 356 Q205 360 218 356" fill="none" stroke={INK} strokeWidth="1.7" opacity="0.32" strokeLinecap="round" />
                  <path d="M189 412 L223 412" stroke={INK} strokeWidth="1.6" opacity="0.45" />
                  {/* Formal Oxford Shoe */}
                  <path d="M190 426 Q208 419 226 426 L228 440 Q208 443 188 440 Z" fill="#1E293B" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                  <path d="M189 437 L227 437" stroke="#020617" strokeWidth="2.2" />
                  <path d="M198 426 Q208 423 218 426" fill="none" stroke="#94A3B8" strokeWidth="1.6" opacity="0.45" strokeLinecap="round" />
                </g>
              </g>
            </g>
          </g>

          <g data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path d="M134 196 L118 248 L134 252 L148 208 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M122 243 L133 246" stroke={INK} strokeWidth="1.8" opacity="0.45" strokeLinecap="round" />
            <g data-subpart="forearm-left">
              <path d="M122 248 L112 288 L124 291 L134 250 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M114 278 L126 281" stroke={INK} strokeWidth="2" opacity="0.65" />
              <rect x="113" y="281" width="13" height="5" rx="1.5" transform="rotate(14 119 283)" fill="#1E293B" stroke={INK} strokeWidth="1.5" />
              <circle cx="117" cy="284" r="3" fill="#F8FAFC" stroke={INK} strokeWidth="1.4" />
              <DetailedHand variant="front-left" cx={115} cy={291} skinFill="url(#tch-skin-grad)" inkColor={INK} handSubpart="hand-left" propSubpart="hand-prop-left" />
            </g>
          </g>

          <g data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path d="M226 196 L242 248 L226 252 L212 208 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M238 243 L227 246" stroke={INK} strokeWidth="1.8" opacity="0.45" strokeLinecap="round" />
            <g data-subpart="forearm-right">
              <path d="M238 248 L248 288 L236 291 L226 250 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              <path d="M246 278 L234 281" stroke={INK} strokeWidth="2" opacity="0.65" />
              {/* Chalk Stick gripped cleanly at fingertips */}
              <g transform="translate(242, 311) rotate(14)">
                <rect x="0" y="0" width="5.5" height="16" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                <line x1="2.8" y1="13" x2="2.8" y2="15.5" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
              </g>
              <DetailedHand
                variant="front-right"
                cx={245}
                cy={291}
                skinFill="url(#tch-skin-grad)"
                inkColor={INK}
                pose="point"
                handSubpart="hand-right"
                propSubpart="hand-prop-right"
              />
            </g>
          </g>

          <g data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            <path d="M134 192 Q180 186 226 192 L222 284 Q180 288 138 284 Z" fill="url(#tch-shirt-grad)" stroke={INK} strokeWidth="3.3" strokeLinejoin="round" />
            {/* Pointed collar lapels */}
            <path d="M158 190 L180 207 L166 213 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M202 190 L180 207 L194 213 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            {/* Shirt placket + buttons */}
            <line x1="180" y1="207" x2="180" y2="274" stroke="#CBD5E1" strokeWidth="2.2" />
            <circle cx="180" cy="221" r="2" fill="#475569" stroke={INK} strokeWidth="0.9" />
            <circle cx="180" cy="239" r="2" fill="#475569" stroke={INK} strokeWidth="0.9" />
            <circle cx="180" cy="257" r="2" fill="#475569" stroke={INK} strokeWidth="0.9" />
            {/* Shirt Pocket + Two Pens */}
            <path d="M195 218 L215 218 L215 238 Q205 242 195 238 Z" fill="#F8FAFC" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <line x1="201" y1="211" x2="201" y2="223" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="207" y1="211" x2="207" y2="223" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
            {/* Subtle tucked-in creases */}
            <path d="M152 264 Q162 270 170 267 M208 264 Q198 270 190 267" fill="none" stroke="#94A3B8" strokeWidth="1.6" opacity="0.65" strokeLinecap="round" />
            {/* Belt + loops + brass buckle */}
            <rect x="137" y="274" width="86" height="12" fill="#1E293B" stroke={INK} strokeWidth="2.8" />
            <rect x="148" y="273" width="5" height="14" rx="1" fill="#334155" stroke={INK} strokeWidth="1.4" />
            <rect x="207" y="273" width="5" height="14" rx="1" fill="#334155" stroke={INK} strokeWidth="1.4" />
            <rect x="173" y="273" width="14" height="14" rx="2.5" fill="#FBBF24" stroke={INK} strokeWidth="2" />
          </g>

          <g data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <rect x="171" y="168" width="18" height="26" rx="8" fill="url(#tch-skin-grad)" stroke={INK} strokeWidth="3" />
            <path d="M171 169 Q180 180 189 169 L189 178 Q180 185 171 178 Z" fill="#C6865C" opacity="0.55" />
            <circle cx="129" cy="128" r="8.5" fill="url(#tch-skin-grad)" stroke={INK} strokeWidth="2.8" />
            <path d="M126 125 Q130 127 128 132" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="231" cy="128" r="8.5" fill="url(#tch-skin-grad)" stroke={INK} strokeWidth="2.8" />
            <path d="M234 125 Q230 127 232 132" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
            <path
              d="M130 120 Q130 68 180 68 Q230 68 230 120 Q230 164 180 172 Q130 164 130 120 Z"
              fill="url(#tch-skin-grad)"
              stroke={INK}
              strokeWidth="3.4"
            />
            {/* Continuous Side-Parted Receding Salt-and-Pepper Hair (no broken wedges) */}
            <path
              d="M127 122 C124 84 144 58 180 58 C216 58 236 84 233 122 C228 106 222 94 214 88 C206 82 198 92 184 88 C170 84 164 76 158 76 C150 82 142 94 132 122 Z"
              fill="url(#tch-hair-grad)"
              stroke={INK}
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            {/* Parting line & silver temple streaks */}
            <path d="M158 76 Q174 66 196 68" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
            <path d="M129 112 L134 99 M231 112 L226 99" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />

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

            <path d="M165 146 Q180 137 195 146 Q187 150 180 147 Q173 150 165 146 Z" fill="#334155" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
            {/* Rectangular Specs with bridge, temple arms & lens glare */}
            <g stroke="#1E293B" strokeWidth="2.6" fill="none">
              <rect x="142" y="110" width="32" height="21" rx="4" fill="#FFFFFF" fillOpacity="0.16" />
              <rect x="186" y="110" width="32" height="21" rx="4" fill="#FFFFFF" fillOpacity="0.16" />
              <path d="M174 119 Q180 116 186 119" strokeLinecap="round" />
              <line x1="133" y1="118" x2="142" y2="118" strokeWidth="2.2" />
              <line x1="218" y1="118" x2="227" y2="118" strokeWidth="2.2" />
              <line x1="148" y1="114" x2="155" y2="127" stroke="#FFFFFF" strokeWidth="1.7" opacity="0.32" strokeLinecap="round" />
              <line x1="192" y1="114" x2="199" y2="127" stroke="#FFFFFF" strokeWidth="1.7" opacity="0.32" strokeLinecap="round" />
            </g>
          </g>
        </g>
      )}

      {showPivots && (
        <g id="teacher-pivot-overlay" pointerEvents="none">
          {Object.entries(pivots).map(([k, [px, py]]) => (
            <circle key={k} cx={px} cy={py} r="4.5" fill="#64748B" stroke="#FFFFFF" strokeWidth="1.5" />
          ))}
        </g>
      )}
    </svg>
  );
}
