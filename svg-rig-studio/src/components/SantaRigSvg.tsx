import type { CSSProperties } from 'react';

interface SantaRigSvgProps {
  className?: string;
  style?: CSSProperties;
  /** Deterministic timeline seconds for frame-driven run cycle */
  timeSec?: number;
  /** Whether Santa is currently running (drives legs, arms, sack, hat-tail) */
  running?: boolean;
  /** Toggle open mouth for shouting "Ho! Ruk BC ruk!" */
  mouthOpen?: boolean;
  /** Toggle closed eyes for blink */
  blink?: boolean;
}

export function SantaRigSvg({
  className = '',
  style,
  timeSec = 0,
  running = true,
  mouthOpen = false,
  blink = false,
}: SantaRigSvgProps) {
  // Fast chase run cycle (~2.6 strides/sec)
  const w = running ? timeSec * 15.5 : 0;
  const s = Math.sin(w);
  const c = Math.cos(w);
  const absS = Math.abs(s);

  // Pelvis vertical bounce & slight tilt
  const pelvisY = running ? -absS * 22 + 8 : 0;
  const pelvisScaleY = running ? 1 + c * 0.025 : 1;
  const torsoLean = running ? 11 + c * 2.5 : 0;
  const headNod = running ? -6 + Math.sin(w * 2) * 3.5 : 0;
  const hatTailLag = running ? -16 - Math.sin(w - 0.8) * 14 : 0;

  // Legs (opposite phase)
  const legRThigh = running ? s * 34 : 0;
  const legRCalf = running ? Math.max(0, -c * 44) : 0;
  const legRFoot = running ? s * 14 : 0;

  const legLThigh = running ? -s * 34 : 0;
  const legLCalf = running ? Math.max(0, c * 44) : 0;
  const legLFoot = running ? -s * 14 : 0;

  // Arms: Right arm shakes fist forward angrily ("Ruk BC ruk!"), Left arm clutches bouncing sack
  const armRUpper = running ? -48 + Math.sin(w * 1.0) * 18 : 0;
  const armRForearm = running ? -34 + Math.cos(w * 1.0) * 14 : 0;
  const armLUpper = running ? 14 - s * 16 : 0;
  const armLForearm = running ? -18 + c * 10 : 0;

  // Gift sack bounces wildly behind Santa
  const sackRot = running ? -10 + Math.sin(w - 0.5) * 12 : 0;
  const sackY = running ? Math.cos(w - 0.4) * 9 : 0;

  // Ground shadow shrinks slightly when Santa is airborne
  const shadowScaleX = running ? 1 - absS * 0.14 : 1;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 800"
      role="img"
      aria-labelledby="santa-title santa-desc"
      className={`select-none ${className}`}
      style={style}
    >
      <title id="santa-title">Riggable Stylized Santa Claus</title>
      <desc id="santa-desc">
        Articulated 2D Santa Claus character rig with nested joint pivots, facial toggles, and gift sack.
      </desc>

      <defs>
        <linearGradient id="suit-front" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E63946" />
          <stop offset="65%" stopColor="#C81D2B" />
          <stop offset="100%" stopColor="#9B1420" />
        </linearGradient>
        <linearGradient id="suit-rear" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B81D29" />
          <stop offset="100%" stopColor="#7E1019" />
        </linearGradient>

        <linearGradient id="fur-cream" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="75%" stopColor="#F2EFEA" />
          <stop offset="100%" stopColor="#DCD6CC" />
        </linearGradient>
        <linearGradient id="beard-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F1EEE8" />
          <stop offset="100%" stopColor="#D4CEC4" />
        </linearGradient>

        <linearGradient id="skin-tone" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAD0B0" />
          <stop offset="75%" stopColor="#F0B58E" />
          <stop offset="100%" stopColor="#DE9B72" />
        </linearGradient>
        <linearGradient id="leather-dark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#353945" />
          <stop offset="50%" stopColor="#1F222A" />
          <stop offset="100%" stopColor="#12141A" />
        </linearGradient>
        <linearGradient id="gold-metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0A8" />
          <stop offset="40%" stopColor="#F4C44E" />
          <stop offset="100%" stopColor="#B87D18" />
        </linearGradient>
        <linearGradient id="sack-burlap" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C88E55" />
          <stop offset="65%" stopColor="#9B6636" />
          <stop offset="100%" stopColor="#6F441E" />
        </linearGradient>
        <radialGradient id="ground-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#12141D" stopOpacity="0.42" />
          <stop offset="70%" stopColor="#12141D" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#12141D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g id="layer-shadow" transform={`translate(300 742) scale(${shadowScaleX.toFixed(3)} 1) translate(-300 -742)`}>
        <ellipse cx="300" cy="742" rx="128" ry="20" fill="url(#ground-shadow)" />
      </g>

      <g id="rig-santa-root">
        <g
          id="pivot-pelvis"
          transform={`translate(0 ${pelvisY.toFixed(2)}) translate(300 520) scale(1 ${pelvisScaleY.toFixed(3)}) translate(-300 -520)`}
        >
          {/* Left Leg (Rear) */}
          <g id="pivot-leg-l-thigh" transform={`rotate(${legLThigh.toFixed(2)} 262 535)`}>
            <path
              d="M 234 526 C 234 508, 290 508, 290 526 L 285 634 C 285 650, 232 650, 232 634 Z"
              fill="url(#suit-rear)"
              stroke="#3D0B10"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <g id="pivot-leg-l-calf" transform={`rotate(${legLCalf.toFixed(2)} 258 632)`}>
              <path
                d="M 235 628 C 235 612, 282 612, 282 628 L 278 708 C 278 720, 234 720, 234 708 Z"
                fill="url(#suit-rear)"
                stroke="#3D0B10"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect
                x="228"
                y="684"
                width="56"
                height="22"
                rx="11"
                fill="url(#fur-cream)"
                stroke="#6B6258"
                strokeWidth="2.5"
              />
              <g id="pivot-foot-l" transform={`rotate(${legLFoot.toFixed(2)} 256 708)`}>
                <path
                  d="M 234 702 L 278 702 L 280 732 C 280 738, 274 740, 266 740 L 210 740 C 198 740, 194 732, 200 723 C 206 714, 224 714, 234 706 Z"
                  fill="url(#leather-dark)"
                  stroke="#0D0F14"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path d="M 199 734 L 280 734 L 279 740 L 204 740 Z" fill="#0B0D12" />
                <path
                  d="M 208 725 C 214 719, 226 718, 234 719"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.28"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>

          {/* Right Leg (Front) */}
          <g id="pivot-leg-r-thigh" transform={`rotate(${legRThigh.toFixed(2)} 338 535)`}>
            <path
              d="M 310 526 C 310 508, 366 508, 366 526 L 368 634 C 368 650, 315 650, 315 634 Z"
              fill="url(#suit-front)"
              stroke="#3D0B10"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <g id="pivot-leg-r-calf" transform={`rotate(${legRCalf.toFixed(2)} 342 632)`}>
              <path
                d="M 318 628 C 318 612, 365 612, 365 628 L 366 708 C 366 720, 322 720, 322 708 Z"
                fill="url(#suit-front)"
                stroke="#3D0B10"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect
                x="316"
                y="684"
                width="56"
                height="22"
                rx="11"
                fill="url(#fur-cream)"
                stroke="#6B6258"
                strokeWidth="2.5"
              />
              <g id="pivot-foot-r" transform={`rotate(${legRFoot.toFixed(2)} 344 708)`}>
                <path
                  d="M 322 702 L 366 702 C 376 714, 394 714, 400 723 C 406 732, 402 740, 390 740 L 334 740 C 326 740, 320 738, 320 732 Z"
                  fill="url(#leather-dark)"
                  stroke="#0D0F14"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path d="M 320 734 L 401 734 L 396 740 L 321 740 Z" fill="#0B0D12" />
                <path
                  d="M 366 719 C 374 718, 386 719, 392 725"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.32"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>

          {/* Torso */}
          <g id="pivot-torso" transform={`rotate(${torsoLean.toFixed(2)} 300 510)`}>
            {/* Gift Sack */}
            <g
              id="pivot-gift-sack"
              transform={`translate(0 ${sackY.toFixed(2)}) rotate(${sackRot.toFixed(2)} 235 345)`}
            >
              <path
                d="M 228 340 C 170 330, 118 370, 114 435 C 110 495, 148 532, 208 525 C 242 520, 260 480, 252 420 Z"
                fill="url(#sack-burlap)"
                stroke="#4A2A10"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M 222 332 C 216 314, 232 302, 246 312 L 238 344 Z"
                fill="#B57B45"
                stroke="#4A2A10"
                strokeWidth="3"
              />
              <path
                d="M 218 342 Q 235 352 246 336"
                fill="none"
                stroke="#F4C44E"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <rect
                x="142"
                y="420"
                width="38"
                height="32"
                rx="4"
                transform="rotate(-12 161 436)"
                fill="#B37944"
                stroke="#5A3415"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
            </g>

            {/* Left Arm */}
            <g id="pivot-arm-l-upper" transform={`rotate(${armLUpper.toFixed(2)} 218 355)`}>
              <path
                d="M 200 338 C 216 322, 246 336, 238 362 L 198 446 C 188 462, 158 448, 166 430 Z"
                fill="url(#suit-rear)"
                stroke="#3D0B10"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <g id="pivot-arm-l-forearm" transform={`rotate(${armLForearm.toFixed(2)} 182 438)`}>
                <path
                  d="M 164 432 C 172 414, 202 426, 194 446 L 166 516 C 158 532, 130 520, 138 502 Z"
                  fill="url(#suit-rear)"
                  stroke="#3D0B10"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <rect
                  x="128"
                  y="492"
                  width="46"
                  height="20"
                  rx="10"
                  transform="rotate(22 151 502)"
                  fill="url(#fur-cream)"
                  stroke="#6B6258"
                  strokeWidth="2.5"
                />
                <g id="pivot-hand-l">
                  <path
                    d="M 134 508 C 118 522, 118 548, 136 554 C 154 560, 168 544, 164 522 Z"
                    fill="url(#leather-dark)"
                    stroke="#0D0F14"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 156 520 C 172 522, 174 538, 160 540"
                    fill="url(#leather-dark)"
                    stroke="#0D0F14"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            </g>

            {/* Torso Body */}
            <g id="part-torso-body">
              <path
                d="M 218 320 C 244 298, 356 298, 382 320 C 414 358, 426 446, 404 518 C 378 542, 222 542, 196 518 C 174 446, 186 358, 218 320 Z"
                fill="url(#suit-front)"
                stroke="#3D0B10"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <path
                d="M 382 322 C 414 358, 424 446, 402 516 C 378 534, 330 538, 300 538 C 348 520, 382 460, 382 322 Z"
                fill="#8A101B"
                fillOpacity="0.32"
              />
              <rect
                x="284"
                y="318"
                width="32"
                height="206"
                rx="14"
                fill="url(#fur-cream)"
                stroke="#756C62"
                strokeWidth="2"
              />
              <circle
                cx="300"
                cy="378"
                r="6"
                fill="url(#gold-metal)"
                stroke="#6B480C"
                strokeWidth="1.8"
              />
              <circle
                cx="300"
                cy="414"
                r="6"
                fill="url(#gold-metal)"
                stroke="#6B480C"
                strokeWidth="1.8"
              />

              <path
                d="M 189 452 Q 300 474 411 452 L 408 484 Q 300 506 192 484 Z"
                fill="url(#leather-dark)"
                stroke="#0D0F14"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <rect
                x="272"
                y="454"
                width="56"
                height="44"
                rx="8"
                fill="none"
                stroke="url(#gold-metal)"
                strokeWidth="9"
              />
              <rect
                x="272"
                y="454"
                width="56"
                height="44"
                rx="8"
                fill="none"
                stroke="#6B480C"
                strokeWidth="2"
              />
              <line
                x1="274"
                y1="476"
                x2="300"
                y2="476"
                stroke="url(#gold-metal)"
                strokeWidth="6"
                strokeLinecap="round"
              />

              <path
                d="M 186 516 C 186 502, 206 500, 224 506 C 246 514, 274 518, 300 518 C 326 518, 354 514, 376 506 C 394 500, 414 502, 414 516 C 414 534, 396 544, 372 544 C 350 544, 326 548, 300 548 C 274 548, 250 544, 228 544 C 204 544, 186 534, 186 516 Z"
                fill="url(#fur-cream)"
                stroke="#6B6258"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>

            {/* Right Arm */}
            <g id="pivot-arm-r-upper" transform={`rotate(${armRUpper.toFixed(2)} 382 355)`}>
              <path
                d="M 362 362 C 354 336, 384 322, 400 338 L 434 430 C 442 448, 412 462, 402 446 Z"
                fill="url(#suit-front)"
                stroke="#3D0B10"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <g id="pivot-arm-r-forearm" transform={`rotate(${armRForearm.toFixed(2)} 418 438)`}>
                <path
                  d="M 406 446 C 398 426, 428 414, 436 432 L 462 502 C 470 520, 442 532, 434 516 Z"
                  fill="url(#suit-front)"
                  stroke="#3D0B10"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <rect
                  x="426"
                  y="492"
                  width="46"
                  height="20"
                  rx="10"
                  transform="rotate(-22 449 502)"
                  fill="url(#fur-cream)"
                  stroke="#6B6258"
                  strokeWidth="2.5"
                />
                <g id="pivot-hand-r">
                  <path
                    d="M 466 508 C 482 522, 482 548, 464 554 C 446 560, 432 544, 436 522 Z"
                    fill="url(#leather-dark)"
                    stroke="#0D0F14"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 444 520 C 428 522, 426 538, 440 540"
                    fill="url(#leather-dark)"
                    stroke="#0D0F14"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <g id="pivot-prop-hand-r" />
                </g>
              </g>
            </g>

            {/* Head */}
            <g id="pivot-head" transform={`rotate(${headNod.toFixed(2)} 300 290)`}>
              <circle cx="232" cy="242" r="16" fill="url(#skin-tone)" stroke="#8A5236" strokeWidth="2.8" />
              <circle cx="368" cy="242" r="16" fill="url(#skin-tone)" stroke="#8A5236" strokeWidth="2.8" />
              <ellipse cx="300" cy="242" rx="68" ry="64" fill="url(#skin-tone)" stroke="#8A5236" strokeWidth="3" />
              <ellipse cx="256" cy="256" rx="15" ry="9" fill="#E66C6C" fillOpacity="0.45" />
              <ellipse cx="344" cy="256" rx="15" ry="9" fill="#E66C6C" fillOpacity="0.45" />

              <g id="pivot-beard">
                <path
                  d="M 232 246 C 220 294, 234 352, 272 372 C 288 380, 312 380, 328 372 C 366 352, 380 294, 368 246 C 352 262, 336 270, 300 270 C 264 270, 248 262, 232 246 Z"
                  fill="url(#beard-grad)"
                  stroke="#6B6258"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M 262 320 Q 272 346 286 356"
                  fill="none"
                  stroke="#C8C0B4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 338 320 Q 328 346 314 356"
                  fill="none"
                  stroke="#C8C0B4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>

              <g id="part-mouth-smile" display={mouthOpen ? 'none' : undefined}>
                <path
                  d="M 282 282 Q 300 298 318 282 Z"
                  fill="#8C1D24"
                  stroke="#4D0E12"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path d="M 290 288 Q 300 294 310 288" fill="#E66C6C" />
              </g>
              <g id="part-mouth-open" display={mouthOpen ? undefined : 'none'}>
                <ellipse cx="300" cy="288" rx="15" ry="12" fill="#8C1D24" stroke="#4D0E12" strokeWidth="2.5" />
                <ellipse cx="300" cy="294" rx="9" ry="5" fill="#E66C6C" />
              </g>

              <g id="pivot-mustache-l">
                <path
                  d="M 300 264 C 282 256, 250 264, 240 282 C 258 292, 286 284, 300 274 Z"
                  fill="#FFFFFF"
                  stroke="#6B6258"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </g>
              <g id="pivot-mustache-r">
                <path
                  d="M 300 264 C 318 256, 350 264, 360 282 C 342 292, 314 284, 300 274 Z"
                  fill="#FFFFFF"
                  stroke="#6B6258"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </g>

              <g id="part-nose">
                <ellipse cx="300" cy="256" rx="14" ry="11" fill="#E87C6A" stroke="#8A4236" strokeWidth="2.5" />
                <ellipse cx="296" cy="252" rx="4.5" ry="2.8" fill="#FFFFFF" fillOpacity="0.55" />
              </g>

              <g id="part-eyes-open" display={blink ? 'none' : undefined}>
                <circle cx="272" cy="236" r="7.5" fill="#1D212B" />
                <circle cx="274.5" cy="233.5" r="2.5" fill="#FFFFFF" />
                <circle cx="328" cy="236" r="7.5" fill="#1D212B" />
                <circle cx="330.5" cy="233.5" r="2.5" fill="#FFFFFF" />
              </g>
              <g id="part-eyes-closed" display={blink ? undefined : 'none'}>
                <path
                  d="M 262 238 Q 272 229 282 238"
                  fill="none"
                  stroke="#1D212B"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 318 238 Q 328 229 338 238"
                  fill="none"
                  stroke="#1D212B"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </g>

              <g id="part-glasses">
                <circle
                  cx="272"
                  cy="238"
                  r="18"
                  fill="#FFFFFF"
                  fillOpacity="0.16"
                  stroke="url(#gold-metal)"
                  strokeWidth="3"
                />
                <circle
                  cx="328"
                  cy="238"
                  r="18"
                  fill="#FFFFFF"
                  fillOpacity="0.16"
                  stroke="url(#gold-metal)"
                  strokeWidth="3"
                />
                <path d="M 290 238 Q 300 232 310 238" fill="none" stroke="url(#gold-metal)" strokeWidth="3" />
              </g>

              {/* Angry furrow brows when chasing */}
              <g id="pivot-brow-l" transform={running ? 'rotate(14 271 214)' : undefined}>
                <path
                  d="M 254 218 C 262 206, 280 206, 288 216 C 278 220, 264 222, 254 218 Z"
                  fill="#FFFFFF"
                  stroke="#6B6258"
                  strokeWidth="2"
                />
              </g>
              <g id="pivot-brow-r" transform={running ? 'rotate(-14 329 214)' : undefined}>
                <path
                  d="M 346 218 C 338 206, 320 206, 312 216 C 322 220, 336 222, 346 218 Z"
                  fill="#FFFFFF"
                  stroke="#6B6258"
                  strokeWidth="2"
                />
              </g>

              <g id="pivot-hat">
                <g id="pivot-hat-tail" transform={`rotate(${hatTailLag.toFixed(2)} 350 146)`}>
                  <path
                    d="M 332 132 C 378 134, 412 162, 418 206 C 398 206, 384 188, 356 172 Z"
                    fill="url(#suit-front)"
                    stroke="#3D0B10"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <circle cx="420" cy="212" r="21" fill="url(#fur-cream)" stroke="#6B6258" strokeWidth="3" />
                </g>
                <path
                  d="M 226 196 C 232 128, 286 98, 348 124 C 368 132, 376 164, 374 196 Z"
                  fill="url(#suit-front)"
                  stroke="#3D0B10"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M 214 198 C 214 176, 242 174, 300 174 C 358 174, 386 176, 386 198 C 386 218, 356 216, 300 216 C 244 216, 214 218, 214 198 Z"
                  fill="url(#fur-cream)"
                  stroke="#6B6258"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
