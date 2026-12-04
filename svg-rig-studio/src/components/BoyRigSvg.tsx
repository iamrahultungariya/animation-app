import { useRef } from 'react';
import { CARTOON_RIG } from '../data/boyRigs';
import { useGsapRigMotion } from '../hooks/useGsapRigMotion';
import { useRigStore } from '../store/useRigStore';

interface BoyRigSvgProps {
  className?: string;
  svgId?: string;
}

export function BoyRigSvg({ className = '', svgId = 'rig-svg-cartoon' }: BoyRigSvgProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const { viewAngle, preset, exploded, showPivots, headOffset, visibleParts } = useRigStore();

  const resolvedView: 'front' | 'side' =
    viewAngle === 'auto' ? (preset === 'walk' ? 'side' : 'front') : viewAngle;

  useGsapRigMotion(svgRef, resolvedView, preset, exploded, headOffset);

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
        High-detail modern 2D cartoon boy character rig with Front and Side-Profile views in a
        cobalt varsity jacket, sunny yellow tee, cuffed denim jeans, and red high-top sneakers.
      </desc>
      <defs>
        <radialGradient id="crt-shadow-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.26" />
          <stop offset="68%" stopColor="#0F172A" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="crt-skin-grad" x1="18%" y1="8%" x2="86%" y2="92%">
          <stop offset="0%" stopColor="#FFE8D4" />
          <stop offset="52%" stopColor="#FCD3B1" />
          <stop offset="100%" stopColor="#EBB489" />
        </linearGradient>
        <linearGradient id="crt-hair-grad" x1="20%" y1="5%" x2="80%" y2="95%">
          <stop offset="0%" stopColor="#8A5232" />
          <stop offset="50%" stopColor="#683B22" />
          <stop offset="100%" stopColor="#482614" />
        </linearGradient>
        <linearGradient id="crt-jacket-grad" x1="15%" y1="10%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="48%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="crt-sleeve-grad" x1="15%" y1="10%" x2="88%" y2="90%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="crt-jeans-grad" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="52%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="crt-shoe-grad" x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="45%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
        <linearGradient id="crt-iris-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#451A03" />
          <stop offset="55%" stopColor="#78350F" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
      </defs>

      {/* Ground Contact Shadow */}
      <g id="cartoon-layer-shadow">
        <ellipse
          cx="180"
          cy="445"
          rx={resolvedView === 'side' ? 68 : 78}
          ry="13"
          fill="url(#crt-shadow-grad)"
        />
        {resolvedView === 'front' && (
          <>
            <ellipse cx="143" cy="443" rx="29" ry="4.5" fill="#0F172A" opacity="0.15" />
            <ellipse cx="217" cy="443" rx="29" ry="4.5" fill="#0F172A" opacity="0.15" />
          </>
        )}
      </g>

      {/* ============================================================
          FRONT VIEW
         ============================================================ */}
      {resolvedView === 'front' && (
        <>
          <g
            id="cartoon-part-legs"
            data-part="legs"
            style={{ opacity: vis(visibleParts.legs) }}
          >
            <g data-subpart="leg-left">
              <path
                d="M142 286 L136 350 L136 400 L167 400 L169 350 L175 286 Z"
                fill="url(#crt-jeans-grad)"
                stroke="#1C1926"
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path d="M145 294 L141 350 L141 395 L149 395 L149 350 L152 294 Z" fill="#64748B" opacity="0.32" />
              <path d="M164 290 L173 290 L167 350 L165 398 L156 398 L159 350 Z" fill="#0F172A" opacity="0.4" />
              <path d="M141 348 Q152 353 163 349" fill="none" stroke="#1C1926" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />
              <rect x="133" y="395" width="36" height="14" rx="4.5" fill="#94A3B8" stroke="#1C1926" strokeWidth="3" />
              <path d="M136 402 L166 402" stroke="#CBD5E1" strokeWidth="1.6" strokeDasharray="4 3" strokeLinecap="round" />
              <path
                d="M135 408 L167 408 L170 429 Q170 442 157 442 L117 442 Q106 442 108 429 Q111 417 135 412 Z"
                fill="url(#crt-shoe-grad)"
                stroke="#1C1926"
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path d="M108 432 Q110 420 124 419 Q129 425 129 434 L108 434 Z" fill="#FFFFFF" stroke="#1C1926" strokeWidth="2.6" strokeLinejoin="round" />
              <circle cx="155" cy="420" r="5" fill="#FFFFFF" stroke="#1C1926" strokeWidth="1.8" />
              <path d="M108 433 L169 433 L168 442 L114 442 Q107 442 108 433 Z" fill="#FFFFFF" stroke="#1C1926" strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M111 438 L166 438" stroke="#1E3A8A" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M134 415 L143 415 M131 421 L140 421 M129 427 L138 427" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            <g data-subpart="leg-right">
              <path
                d="M185 286 L191 350 L193 400 L224 400 L224 350 L218 286 Z"
                fill="url(#crt-jeans-grad)"
                stroke="#1C1926"
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path d="M187 290 L196 290 L201 350 L204 398 L195 398 L193 350 Z" fill="#0F172A" opacity="0.4" />
              <path d="M210 290 L217 290 L222 350 L222 398 L215 398 L215 350 Z" fill="#0F172A" opacity="0.28" />
              <path d="M197 349 Q208 353 219 348" fill="none" stroke="#1C1926" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />
              <rect x="191" y="395" width="36" height="14" rx="4.5" fill="#94A3B8" stroke="#1C1926" strokeWidth="3" />
              <path d="M194 402 L224 402" stroke="#CBD5E1" strokeWidth="1.6" strokeDasharray="4 3" strokeLinecap="round" />
              <path
                d="M193 408 L225 408 L225 412 Q249 417 252 429 Q254 442 243 442 L203 442 Q190 442 190 429 Z"
                fill="#DC2626"
                stroke="#1C1926"
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path d="M252 432 Q250 420 236 419 Q231 425 231 434 L252 434 Z" fill="#F8FAFC" stroke="#1C1926" strokeWidth="2.6" strokeLinejoin="round" />
              <circle cx="205" cy="420" r="5" fill="#F8FAFC" stroke="#1C1926" strokeWidth="1.8" />
              <path d="M191 433 L252 433 Q253 442 246 442 L192 442 Z" fill="#F8FAFC" stroke="#1C1926" strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M194 438 L249 438" stroke="#1E3A8A" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M217 415 L226 415 M220 421 L229 421 M222 427 L231 427" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>

          <g id="cartoon-part-arm-left" data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path
              d="M140 196 C115 201 104 224 102 252 L97 284 L121 286 L127 253 C129 235 136 220 146 212 C148 205 145 196 140 196 Z"
              fill="url(#crt-sleeve-grad)"
              stroke="#1C1926"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <path d="M123 226 C119 246 116 264 114 283 L120 284 L126 253 C128 238 133 226 140 218 Z" fill="#94A3B8" opacity="0.48" />
            <path d="M105 248 Q113 253 123 249" fill="none" stroke="#1C1926" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
            <path d="M96 281 L122 283 L121 295 L95 293 Z" fill="#1E3A8A" stroke="#1C1926" strokeWidth="2.9" strokeLinejoin="round" />
            <path d="M97 287 L120 289" stroke="#FFFFFF" strokeWidth="2.2" />
            <path
              d="M97 294 C91 303 92 315 100 320 C105 322 110 320 113 318 C117 320 123 315 122 307 C125 303 125 297 120 295 Z"
              fill="url(#crt-skin-grad)"
              stroke="#1C1926"
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            <path d="M114 297 C118 302 117 310 112 315" fill="none" stroke="#1C1926" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M104 311 Q105 317 102 319" fill="none" stroke="#1C1926" strokeWidth="1.9" strokeLinecap="round" />
          </g>

          <g id="cartoon-part-body" data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            <path
              d="M132 192 C142 187 218 187 228 192 C233 195 235 222 236 288 C236 298 232 302 224 302 L136 302 C128 302 124 298 124 288 C125 222 127 195 132 192 Z"
              fill="url(#crt-jacket-grad)"
              stroke="#1C1926"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <path d="M135 196 C144 193 152 194 156 196 L151 285 L128 285 C129 224 131 199 135 196 Z" fill="#60A5FA" opacity="0.28" />
            <path d="M210 192 L228 194 C232 198 234 228 235 286 L214 286 C215 246 214 214 210 192 Z" fill="#1E40AF" opacity="0.6" />
            <path d="M158 190 L202 190 L194 288 L166 288 Z" fill="#FACC15" stroke="#1C1926" strokeWidth="3" strokeLinejoin="round" />
            <path d="M163 230 L197 230 L196 242 L164 242 Z" fill="#FFFFFF" opacity="0.9" />
            <path d="M164 242 L196 242 L195 247 L165 247 Z" fill="#F59E0B" />
            <path d="M188 192 L200 192 L193 286 L184 286 Z" fill="#EAB308" opacity="0.5" />
            <path d="M158 190 L166 288 M202 190 L194 288" stroke="#1C1926" strokeWidth="3" strokeLinecap="round" />
            <circle cx="152" cy="218" r="3.2" fill="#F8FAFC" stroke="#1C1926" strokeWidth="2" />
            <circle cx="154" cy="244" r="3.2" fill="#F8FAFC" stroke="#1C1926" strokeWidth="2" />
            <circle cx="156" cy="268" r="3.2" fill="#F8FAFC" stroke="#1C1926" strokeWidth="2" />
            <circle cx="208" cy="218" r="3.2" fill="#F8FAFC" stroke="#1C1926" strokeWidth="2" />
            <circle cx="206" cy="244" r="3.2" fill="#F8FAFC" stroke="#1C1926" strokeWidth="2" />
            <circle cx="204" cy="268" r="3.2" fill="#F8FAFC" stroke="#1C1926" strokeWidth="2" />
            <polygon
              points="216,204 218.5,210 225,210.5 220,214.5 221.5,221 216,217.5 210.5,221 212,214.5 207,210.5 213.5,210"
              fill="#FACC15"
              stroke="#1C1926"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M135 258 L149 272" stroke="#F8FAFC" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M135 258 L149 272" stroke="#1C1926" strokeWidth="2" strokeLinecap="round" />
            <path d="M225 258 L211 272" stroke="#F8FAFC" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M225 258 L211 272" stroke="#1C1926" strokeWidth="2" strokeLinecap="round" />
            <path d="M124 286 L236 286 L236 297 C236 301 232 302 224 302 L136 302 C128 302 124 301 124 297 Z" fill="#1E3A8A" stroke="#1C1926" strokeWidth="3.1" strokeLinejoin="round" />
            <path d="M127 293 L233 293" stroke="#F8FAFC" strokeWidth="2.6" />
            <path d="M148 188 C158 205 202 205 212 188 C217 192 214 202 180 206 C146 202 143 192 148 188 Z" fill="#1E3A8A" stroke="#1C1926" strokeWidth="3" strokeLinejoin="round" />
            <path d="M153 194 Q180 204 207 194" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
          </g>

          <g id="cartoon-part-arm-right" data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path
              d="M220 196 C245 201 256 224 258 252 L263 284 L239 286 L233 253 C231 235 224 220 214 212 C212 205 215 196 220 196 Z"
              fill="url(#crt-sleeve-grad)"
              stroke="#1C1926"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <path d="M238 204 C250 215 256 238 258 264 L262 283 L250 284 L246 254 C244 234 239 216 232 206 Z" fill="#94A3B8" opacity="0.52" />
            <path d="M237 249 Q247 253 255 248" fill="none" stroke="#1C1926" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
            <path d="M264 281 L238 283 L239 295 L265 293 Z" fill="#1E3A8A" stroke="#1C1926" strokeWidth="2.9" strokeLinejoin="round" />
            <path d="M263 287 L240 289" stroke="#FFFFFF" strokeWidth="2.2" />
            <path
              d="M263 294 C269 303 268 315 260 320 C255 322 250 320 247 318 C243 320 237 315 238 307 C235 303 235 297 240 295 Z"
              fill="url(#crt-skin-grad)"
              stroke="#1C1926"
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            <path d="M246 297 C242 302 243 310 248 315" fill="none" stroke="#1C1926" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M256 311 Q255 317 258 319" fill="none" stroke="#1C1926" strokeWidth="1.9" strokeLinecap="round" />
          </g>

          <g id="cartoon-part-head" data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            <path d="M118 108 C112 124 115 140 124 147 L236 147 C245 140 248 124 242 108 Z" fill="#482614" stroke="#1C1926" strokeWidth="3.2" strokeLinejoin="round" />
            <path d="M167 166 L193 166 L194 195 Q180 202 166 195 Z" fill="url(#crt-skin-grad)" stroke="#1C1926" strokeWidth="3.3" strokeLinejoin="round" />
            <path d="M168 168 L192 168 L192 181 Q180 188 168 180 Z" fill="#D99B72" />
            <path d="M123 115 C110 113 107 128 112 139 C116 144 122 144 126 140" fill="#FCD3B1" stroke="#1C1926" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M120 123 Q115 128 120 134" fill="none" stroke="#C6875E" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M237 115 C250 113 253 128 248 139 C244 144 238 144 234 140" fill="#EBB489" stroke="#1C1926" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M240 123 Q245 128 240 134" fill="none" stroke="#C6875E" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M122 106 C120 62 240 62 238 106 C240 136 231 158 212 168 C199 175 190 176 180 176 C170 176 161 175 148 168 C129 158 120 136 122 106 Z"
              fill="url(#crt-skin-grad)"
              stroke="#1C1926"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <path d="M224 92 C231 118 225 149 200 169 C220 164 237 142 237 107 C237 100 232 94 224 92 Z" fill="#E4A67C" opacity="0.52" />
            <ellipse cx="141" cy="137" rx="11" ry="6" fill="#F48C7C" opacity="0.24" />
            <ellipse cx="219" cy="137" rx="11" ry="6" fill="#F48C7C" opacity="0.24" />
            <g>
              <ellipse cx="156" cy="117" rx="13" ry="16" fill="#FFFFFF" stroke="#1C1926" strokeWidth="3" />
              <ellipse cx="204" cy="117" rx="13" ry="16" fill="#FFFFFF" stroke="#1C1926" strokeWidth="3" />
              <path d="M143 111 Q156 98 169 111" fill="none" stroke="#1C1926" strokeWidth="4" strokeLinecap="round" />
              <path d="M191 111 Q204 98 217 111" fill="none" stroke="#1C1926" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="159" cy="119" rx="6.8" ry="8.2" fill="url(#crt-iris-grad)" />
              <ellipse cx="207" cy="119" rx="6.8" ry="8.2" fill="url(#crt-iris-grad)" />
              <circle cx="159.5" cy="119" r="3.6" fill="#1C1926" />
              <circle cx="207.5" cy="119" r="3.6" fill="#1C1926" />
              <circle cx="162" cy="114.5" r="2.7" fill="#FFFFFF" />
              <circle cx="210" cy="114.5" r="2.7" fill="#FFFFFF" />
              <circle cx="156.5" cy="123" r="1.3" fill="#FFFFFF" opacity="0.9" />
              <circle cx="204.5" cy="123" r="1.3" fill="#FFFFFF" opacity="0.9" />
            </g>
            <path d="M141 94 Q155 85 169 92" fill="none" stroke="#482614" strokeWidth="4.6" strokeLinecap="round" />
            <path d="M191 92 Q205 85 219 94" fill="none" stroke="#482614" strokeWidth="4.6" strokeLinecap="round" />
            <path d="M179 124 C187 129 187 134 178 136" fill="none" stroke="#1C1926" strokeWidth="2.7" strokeLinecap="round" />
            <ellipse cx="180" cy="131" rx="3.2" ry="2" fill="#FFFFFF" opacity="0.35" />
            <path d="M160 147 Q180 153 200 146 C198 160 189 165 180 165 C171 165 162 160 160 147 Z" fill="#991B1B" stroke="#1C1926" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M162 148 Q180 153 198 147 L196 153 Q180 157 164 153 Z" fill="#FFFFFF" />
            <path d="M170 161 Q180 157 190 161 Q180 165 170 161 Z" fill="#F87171" />
            <path d="M160 147 Q180 153 200 146 C198 160 189 165 180 165 C171 165 162 160 160 147 Z" fill="none" stroke="#1C1926" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M126 98 C134 86 150 82 164 89 C179 78 201 79 216 90 C226 88 234 96 236 108 L236 102 C228 84 202 72 176 74 C150 75 130 85 126 98 Z" fill="#D99B72" opacity="0.45" />
            <path
              d="M118 115 C112 78 128 45 165 37 C170 28 184 26 190 35 C202 32 218 37 228 48 C245 64 250 90 242 115 L235 112 C234 98 228 86 216 83 C202 90 186 78 175 74 C166 86 152 89 140 84 C132 90 126 100 125 112 Z"
              fill="url(#crt-hair-grad)"
              stroke="#1C1926"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <path d="M142 58 Q174 43 212 56 Q220 60 223 64 Q198 54 174 54 Q156 54 142 58 Z" fill="#B57348" opacity="0.72" />
            <path d="M158 66 Q182 59 206 67" fill="none" stroke="#C98A5D" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
          </g>
        </>
      )}

      {/* ============================================================
          SIDE-PROFILE VIEW (Right-Facing Classic Cartoon Boy)
         ============================================================ */}
      {resolvedView === 'side' && (
        <>
          {/* Far Arm (Behind Torso) */}
          <g id="cartoon-part-arm-left" data-part="armLeft" style={{ opacity: vis(visibleParts.armLeft) }}>
            <path
              d="M174 202 C164 218 164 250 166 284 L188 284 C190 250 190 218 186 202 Z"
              fill="#CBD5E1"
              stroke="#1C1926"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M165 280 L189 280 L188 292 L166 292 Z" fill="#1E3A8A" stroke="#1C1926" strokeWidth="2.8" strokeLinejoin="round" />
            <path
              d="M168 292 C164 303 166 315 176 318 C185 320 191 312 189 301 L186 292 Z"
              fill="#EBB489"
              stroke="#1C1926"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </g>

          {/* Legs (Side Profile: Far Leg darker + Near Leg) */}
          <g id="cartoon-part-legs" data-part="legs" style={{ opacity: vis(visibleParts.legs) }}>
            {/* Far Leg */}
            <g data-subpart="leg-left">
              <path
                d="M164 288 L162 350 L164 398 L192 398 L194 350 L194 288 Z"
                fill="#1E293B"
                stroke="#1C1926"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <rect x="162" y="394" width="32" height="12" rx="4" fill="#64748B" stroke="#1C1926" strokeWidth="2.8" />
              <path
                d="M162 406 L193 406 L198 424 Q224 426 226 436 Q226 442 214 442 L162 442 Q158 442 158 432 Z"
                fill="#B91C1C"
                stroke="#1C1926"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <path d="M159 434 L225 434 Q225 442 214 442 L161 442 Z" fill="#E2E8F0" stroke="#1C1926" strokeWidth="2.6" strokeLinejoin="round" />
            </g>

            {/* Near Leg */}
            <g data-subpart="leg-right">
              <path
                d="M162 288 L160 350 L162 400 L196 400 L198 350 L196 288 Z"
                fill="url(#crt-jeans-grad)"
                stroke="#1C1926"
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path d="M166 294 L164 350 L166 394 L174 394 L173 350 L174 294 Z" fill="#64748B" opacity="0.3" />
              <path d="M165 348 Q178 353 192 348" fill="none" stroke="#1C1926" strokeWidth="2.1" strokeLinecap="round" opacity="0.7" />
              <rect x="160" y="395" width="38" height="14" rx="4.5" fill="#94A3B8" stroke="#1C1926" strokeWidth="3" />
              <path d="M163 402 L195 402" stroke="#CBD5E1" strokeWidth="1.6" strokeDasharray="4 3" strokeLinecap="round" />
              <path
                d="M161 408 L196 408 L201 422 Q231 424 233 435 Q233 442 220 442 L161 442 Q156 442 156 432 Z"
                fill="url(#crt-shoe-grad)"
                stroke="#1C1926"
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path d="M214 423 Q231 424 233 434 L212 434 Z" fill="#FFFFFF" stroke="#1C1926" strokeWidth="2.4" strokeLinejoin="round" />
              <circle cx="176" cy="421" r="5" fill="#FFFFFF" stroke="#1C1926" strokeWidth="1.8" />
              <path d="M157 433 L232 433 Q232 442 220 442 L160 442 Z" fill="#FFFFFF" stroke="#1C1926" strokeWidth="2.8" strokeLinejoin="round" />
              <path d="M161 438 L228 438" stroke="#1E3A8A" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M196 414 L204 416 M198 420 L207 422" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>

          {/* Side-Profile Body (Varsity Jacket + Yellow Collar Peek) */}
          <g id="cartoon-part-body" data-part="body" style={{ opacity: vis(visibleParts.body) }}>
            <path
              d="M156 194 C168 188 198 188 206 195 C212 208 214 248 210 288 C209 298 205 302 196 302 L160 302 C152 302 149 296 150 286 C150 242 152 206 156 194 Z"
              fill="url(#crt-jacket-grad)"
              stroke="#1C1926"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            {/* Yellow Tee Peek at Front Edge */}
            <path d="M204 196 L212 200 L212 286 L204 286 Z" fill="#FACC15" stroke="#1C1926" strokeWidth="2.6" strokeLinejoin="round" />
            {/* Ribbed Waistband Hem */}
            <path d="M150 286 L212 286 L211 298 C210 301 205 302 196 302 L160 302 C152 302 149 298 150 286 Z" fill="#1E3A8A" stroke="#1C1926" strokeWidth="3" strokeLinejoin="round" />
            <path d="M152 293 L210 293" stroke="#F8FAFC" strokeWidth="2.5" />
            {/* Side Welt Pocket */}
            <path d="M190 256 L202 272" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
            <path d="M190 256 L202 272" stroke="#1C1926" strokeWidth="2" strokeLinecap="round" />
            {/* Collar */}
            <path d="M164 188 C174 202 196 202 204 192 C206 196 202 205 180 205 C162 205 158 194 164 188 Z" fill="#1E3A8A" stroke="#1C1926" strokeWidth="3" strokeLinejoin="round" />
            <path d="M167 195 Q186 202 202 195" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Near Arm (In Front of Torso) */}
          <g id="cartoon-part-arm-right" data-part="armRight" style={{ opacity: vis(visibleParts.armRight) }}>
            <path
              d="M178 198 C166 204 164 228 166 254 L168 284 L192 284 L192 252 C192 228 192 206 184 198 Z"
              fill="url(#crt-sleeve-grad)"
              stroke="#1C1926"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <path d="M167 248 Q178 252 190 248" fill="none" stroke="#1C1926" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
            <path d="M167 281 L193 281 L192 293 L168 293 Z" fill="#1E3A8A" stroke="#1C1926" strokeWidth="2.9" strokeLinejoin="round" />
            <path d="M168 287 L192 287" stroke="#FFFFFF" strokeWidth="2.2" />
            <path
              d="M170 293 C166 303 168 316 178 319 C187 321 195 314 193 302 L190 293 Z"
              fill="url(#crt-skin-grad)"
              stroke="#1C1926"
              strokeWidth="3.1"
              strokeLinejoin="round"
            />
            <path d="M184 297 C188 302 187 310 182 314" fill="none" stroke="#1C1926" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Side-Profile Head (Facing Right) */}
          <g id="cartoon-part-head" data-part="head" style={{ opacity: vis(visibleParts.head) }}>
            {/* Neck + Jaw Shadow */}
            <path d="M167 166 L191 166 L192 195 Q180 202 167 195 Z" fill="url(#crt-skin-grad)" stroke="#1C1926" strokeWidth="3.3" strokeLinejoin="round" />
            <path d="M168 168 L190 168 L190 181 Q180 187 168 180 Z" fill="#D99B72" />

            {/* Side-Profile Face Silhouette */}
            <path
              d="M132 106 C132 62 222 62 226 102 L228 118 L241 130 Q242 136 229 138 L227 152 C226 168 204 176 180 176 C148 176 132 150 132 106 Z"
              fill="url(#crt-skin-grad)"
              stroke="#1C1926"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            {/* Warm Cheek Blush */}
            <ellipse cx="204" cy="138" rx="10" ry="5.5" fill="#F48C7C" opacity="0.24" />

            {/* Soulful Profile Eye */}
            <ellipse cx="212" cy="116" rx="10.5" ry="15" fill="#FFFFFF" stroke="#1C1926" strokeWidth="3" />
            <path d="M201 110 Q212 98 222 110" fill="none" stroke="#1C1926" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="216" cy="118" rx="5.5" ry="7.6" fill="url(#crt-iris-grad)" />
            <circle cx="217" cy="118" r="3" fill="#1C1926" />
            <circle cx="219" cy="114" r="2.3" fill="#FFFFFF" />

            {/* Eyebrow */}
            <path d="M201 92 Q213 84 224 91" fill="none" stroke="#482614" strokeWidth="4.4" strokeLinecap="round" />

            {/* Upbeat Side Grin */}
            <path
              d="M206 147 Q218 152 227 146 C225 159 216 163 209 161 C204 159 203 153 206 147 Z"
              fill="#991B1B"
              stroke="#1C1926"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path d="M207 148 Q217 152 226 147 L224 153 Q216 156 208 153 Z" fill="#FFFFFF" />

            {/* Sculpted Swept Chestnut Hair (Side Profile) */}
            <path
              d="M126 120 C120 76 142 40 182 36 C188 27 202 27 206 37 C222 36 238 50 242 74 C244 82 238 88 228 88 C216 86 204 76 190 78 C176 80 164 94 156 112 L148 134 C138 144 129 138 126 120 Z"
              fill="url(#crt-hair-grad)"
              stroke="#1C1926"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            <path d="M148 60 Q180 44 216 56" fill="none" stroke="#B57348" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

            {/* Ear */}
            <path d="M158 118 C144 115 142 132 148 141 C152 146 159 145 162 139" fill="#FCD3B1" stroke="#1C1926" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M155 125 Q150 130 155 136" fill="none" stroke="#C6875E" strokeWidth="2.1" strokeLinecap="round" />
          </g>
        </>
      )}

      {/* Optional Joint Pivot Overlay */}
      {showPivots && (
        <g id="cartoon-pivot-overlay" pointerEvents="none">
          {Object.entries(pivots).map(([name, [cx, cy]]) => (
            <g key={name}>
              <circle cx={cx} cy={cy} r="5" fill="#2563EB" opacity="0.88" />
              <circle
                cx={cx}
                cy={cy}
                r="10"
                fill="none"
                stroke="#2563EB"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
