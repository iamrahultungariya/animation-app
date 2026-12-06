import type { HandPoseId } from '../../data/rigContracts';

interface DetailedHandProps {
  /** 'front-left' | 'front-right' | 'side' | 'back-left' | 'back-right' */
  variant: 'front-left' | 'front-right' | 'side' | 'back-left' | 'back-right';
  /** Wrist center X */
  cx: number;
  /** Wrist center Y */
  cy: number;
  skinFill: string;
  inkColor?: string;
  shadowColor?: string;
  pose?: HandPoseId;
  handSubpart?: 'hand-left' | 'hand-right';
  propSubpart?: 'hand-prop-left' | 'hand-prop-right';
}

/**
 * Articulated 2D cartoon hand with pose variants ('open' | 'fist' | 'point' | 'peace'),
 * wrist ball, articulated fingers, inner thumb, and palm shading.
 * Inner positioning <g> is kept separate from `data-subpart` so GSAP wrist rotations
 * never overwrite the mirror/offset transform.
 */
export function DetailedHand({
  variant,
  cx,
  cy,
  skinFill,
  inkColor = '#1C1514',
  shadowColor = '#D2926F',
  pose = 'open',
  handSubpart,
  propSubpart,
}: DetailedHandProps) {
  if (variant === 'side') {
    return (
      <g data-subpart={handSubpart}>
        <g transform={`translate(${cx - 180}, ${cy - 291})`}>
          <circle cx="180" cy="291" r="6.8" fill={skinFill} stroke={inkColor} strokeWidth="2.5" />
          {pose === 'fist' ? (
            <g>
              <rect
                x="171"
                y="290"
                width="19"
                height="18"
                rx="7"
                fill={skinFill}
                stroke={inkColor}
                strokeWidth="2.8"
              />
              <path d="M174 298 L187 298 M180 298 L180 307" stroke={inkColor} strokeWidth="1.7" strokeLinecap="round" />
            </g>
          ) : pose === 'point' ? (
            <g>
              <path
                d="M172 291 L172 305 Q172 308 178 308 L183 308 L183 319 Q187 321 189 318 L189 298 C192 296 190 291 186 291 Z"
                fill={skinFill}
                stroke={inkColor}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            </g>
          ) : (
            <g>
              <path
                d="M172 291 C170 298 171 308 174 314 C176 317 179 317 181 314 C182 317 185 317 187 314 C189 311 190 304 191 299 C193 296 190 291 186 291 Z"
                fill={skinFill}
                stroke={inkColor}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path d="M185 294 C188 297 188 302 185 305" fill="none" stroke={inkColor} strokeWidth="1.8" strokeLinecap="round" />
              <path d="M177 314 L177 306 M182 314 L182 306" fill="none" stroke={inkColor} strokeWidth="1.6" strokeLinecap="round" />
              <path d="M175 299 Q180 302 184 299" fill="none" stroke={shadowColor} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
            </g>
          )}
          {propSubpart && <g data-subpart={propSubpart} transform="translate(180 304)" />}
        </g>
      </g>
    );
  }

  const isRight = variant === 'front-right' || variant === 'back-right';
  const innerTransform = isRight
    ? `translate(${cx + 108}, ${cy - 291}) scale(-1, 1)`
    : `translate(${cx - 108}, ${cy - 291})`;

  return (
    <g data-subpart={handSubpart}>
      <g transform={innerTransform}>
        <circle cx="108" cy="291" r="6.8" fill={skinFill} stroke={inkColor} strokeWidth="2.5" />
        {pose === 'fist' ? (
          <g>
            <path
              d="M97 291 C94 296 95 307 101 309 L115 309 C121 307 123 300 120 294 L116 291 Z"
              fill={skinFill}
              stroke={inkColor}
              strokeWidth="2.9"
              strokeLinejoin="round"
            />
            <path d="M101 300 L116 300 M103 300 L103 308 M109 300 L109 308 M114 300 L114 308" stroke={inkColor} strokeWidth="1.7" strokeLinecap="round" />
            <path d="M115 294 C118 297 117 302 112 303" fill="none" stroke={inkColor} strokeWidth="1.9" strokeLinecap="round" />
          </g>
        ) : pose === 'point' ? (
          <g>
            <path
              d="M98 291 C95 297 96 307 101 308 L108 308 L109 322 C109 325 114 325 114 321 L115 305 C119 307 123 305 123 300 C123 295 119 293 116 291 Z"
              fill={skinFill}
              stroke={inkColor}
              strokeWidth="2.9"
              strokeLinejoin="round"
            />
            <path d="M102 301 L108 301 M115 294 C118 297 118 302 115 305" fill="none" stroke={inkColor} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        ) : pose === 'peace' ? (
          <g>
            <path
              d="M98 291 C96 297 96 305 99 307 L94 319 C93 322 98 323 100 320 L105 308 L109 321 C110 324 115 323 115 319 L115 305 C119 307 123 305 123 300 C123 295 119 293 116 291 Z"
              fill={skinFill}
              stroke={inkColor}
              strokeWidth="2.9"
              strokeLinejoin="round"
            />
            <path d="M115 294 C118 297 118 302 115 305" fill="none" stroke={inkColor} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path
              d="M99 291 C95 297 93 307 96 313 C98 317 101 317 103 314 C104 318 108 319 110 315 C112 318 116 317 116 312 L116 306 C119 308 123 306 123 301 C123 296 119 293 116 291 Z"
              fill={skinFill}
              stroke={inkColor}
              strokeWidth="2.9"
              strokeLinejoin="round"
            />
            <path d="M115 294 C118 297 118 302 115 305" fill="none" stroke={inkColor} strokeWidth="1.9" strokeLinecap="round" />
            <path d="M103 314 L103 306 M110 315 L110 306 M115 312 L115 306" fill="none" stroke={inkColor} strokeWidth="1.7" strokeLinecap="round" />
            <path d="M103 299 Q109 302 114 299" fill="none" stroke={shadowColor} strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
          </g>
        )}
        {propSubpart && <g data-subpart={propSubpart} transform="translate(108 304)" />}
      </g>
    </g>
  );
}
