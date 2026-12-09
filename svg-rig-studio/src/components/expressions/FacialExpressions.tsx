import type { ExpressionId, VisemeId } from '../../data/rigContracts';

export interface FacialExpressionsProps {
  expression?: ExpressionId;
  viseme?: VisemeId;
  blink?: boolean;
  /** Keep character's right eye ~25% cracked open while blinking (assembly peek) */
  peekRightEye?: boolean;
  view?: 'front' | 'side';
  /** Center X of the face (default 180 in 430x520 rig space) */
  cx?: number;
  /** Eye-line Y coordinate (default 124) */
  eyeY?: number;
  /** Mouth Y coordinate (default 153) */
  mouthY?: number;
  /** Iris gradient/color */
  irisColor?: string;
  /** Ink outline color */
  inkColor?: string;
  /** Eyelash accent for feminine characters */
  eyelashes?: boolean;
  /** Lip/tongue accent color for open mouth shapes */
  lipColor?: string;
  /** 'youth' (Boy/Girl) vs 'mature' (Mom: softer warm lip & gentler brow) */
  ageStyle?: 'youth' | 'mature';
}

/**
 * Shared procedural SVG facial expression & lip-sync viseme renderer.
 * Supports 8 expressions + 5 visemes + blink across Front and Side views.
 */
export function FacialExpressions({
  expression = 'neutral',
  viseme = 'rest',
  blink = false,
  peekRightEye = false,
  view = 'front',
  cx = 180,
  eyeY = 124,
  mouthY = 153,
  irisColor = '#3E2318',
  inkColor = '#1C1514',
  eyelashes = true,
  lipColor = '#F45B8D',
  ageStyle = 'youth',
}: FacialExpressionsProps) {
  if (view === 'side') {
    const sx = cx + 28;
    const smx = cx + 33;
    return (
      <g data-subpart="facial-expressions-side">
        {/* Side Eyebrow */}
        <path
          d={
            expression === 'angry'
              ? `M${sx - 10} ${eyeY - 15} L${sx + 8} ${eyeY - 11}`
              : expression === 'sad' || expression === 'scared'
                ? `M${sx - 10} ${eyeY - 11} Q${sx} ${eyeY - 16} ${sx + 8} ${eyeY - 14}`
                : expression === 'shocked'
                  ? `M${sx - 10} ${eyeY - 19} Q${sx} ${eyeY - 25} ${sx + 8} ${eyeY - 19}`
                  : `M${sx - 10} ${eyeY - 14} Q${sx} ${eyeY - 18} ${sx + 8} ${eyeY - 14}`
          }
          fill="none"
          stroke={inkColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Side Eye */}
        {blink || expression === 'sad' ? (
          <path
            d={`M${sx - 7} ${eyeY + 1} Q${sx} ${eyeY + 6} ${sx + 7} ${eyeY + 1}`}
            fill="none"
            stroke={inkColor}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <g>
            <ellipse
              cx={sx}
              cy={eyeY}
              rx={expression === 'shocked' ? 8 : 7}
              ry={expression === 'shocked' ? 10.5 : expression === 'tired' ? 6 : 9}
              fill="#FFFFFF"
              stroke={inkColor}
              strokeWidth="2.4"
            />
            <ellipse cx={sx + 1.8} cy={eyeY + 0.5} rx="4.4" ry="6.2" fill={irisColor} />
            <circle cx={sx + 2.2} cy={eyeY + 0.8} r="2.2" fill="#0F172A" />
            <circle cx={sx + 0.2} cy={eyeY - 2.6} r="2.1" fill="#FFFFFF" />
            <circle cx={sx + 3.1} cy={eyeY + 2.8} r="1" fill="#FFFFFF" />
            {eyelashes && (
              <path
                d={`M${sx - 6} ${eyeY - 5} L${sx - 10} ${eyeY - 8.5}`}
                stroke={inkColor}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {/* Side Cheek Blush */}
        <ellipse cx={sx - 6} cy={eyeY + 16} rx="7" ry="4" fill="#F9A8A8" opacity="0.65" />

        {/* Side Mouth */}
        <SideMouth
          x={smx}
          y={mouthY}
          expression={expression}
          viseme={viseme}
          inkColor={inkColor}
          lipColor={lipColor}
        />
      </g>
    );
  }

  // Front View
  const leftEyeX = cx - 22;
  const rightEyeX = cx + 22;
  const eyeRy = expression === 'shocked' ? 13 : expression === 'tired' ? 7.5 : 11.2;
  const pupilR = expression === 'shocked' || expression === 'scared' ? 3.2 : 4.2;

  return (
    <g data-subpart="facial-expressions-front">
      {/* Soft Rosy Cheek Blush */}
      <g opacity={expression === 'happy' || expression === 'smirk' ? 0.72 : 0.52}>
        <ellipse cx={cx - 32} cy={eyeY + 17} rx="10" ry="5.5" fill="#FCA5A5" />
        <ellipse cx={cx + 32} cy={eyeY + 17} rx="10" ry="5.5" fill="#FCA5A5" />
      </g>

      {/* Eyebrows */}
      <FrontEyebrows cx={cx} eyeY={eyeY} expression={expression} inkColor={inkColor} />

      {/* Eyes */}
      {blink ? (
        <g>
          {peekRightEye ? (
            <g>
              {/* Character's right eye (viewer's left) cracked ~25% open */}
              <ellipse cx={leftEyeX} cy={eyeY + 1} rx="10.5" ry="2.8" fill="#FFFFFF" stroke={inkColor} strokeWidth="2.1" />
              <ellipse cx={leftEyeX + 1.5} cy={eyeY + 1} rx="3.4" ry="2.4" fill={irisColor} />
              <circle cx={leftEyeX + 1.5} cy={eyeY + 1} r="1.3" fill="#140B07" />
              <path
                d={`M${leftEyeX - 11} ${eyeY - 1} Q${leftEyeX} ${eyeY - 3.2} ${leftEyeX + 11} ${eyeY - 1}`}
                fill="none"
                stroke={inkColor}
                strokeWidth="3.0"
                strokeLinecap="round"
              />
            </g>
          ) : (
            <path
              d={`M${leftEyeX - 10} ${eyeY + 1} Q${leftEyeX} ${eyeY + 7} ${leftEyeX + 10} ${eyeY + 1}`}
              fill="none"
              stroke={inkColor}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
          <path
            d={`M${rightEyeX - 10} ${eyeY + 1} Q${rightEyeX} ${eyeY + 7} ${rightEyeX + 10} ${eyeY + 1}`}
            fill="none"
            stroke={inkColor}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      ) : expression === 'sad' ? (
        /* Cute closed crying eyes from reference sheet */
        <g>
          <path
            d={`M${leftEyeX - 11} ${eyeY + 2} Q${leftEyeX} ${eyeY - 4} ${leftEyeX + 11} ${eyeY + 2}`}
            fill="none"
            stroke={inkColor}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d={`M${rightEyeX - 11} ${eyeY + 2} Q${rightEyeX} ${eyeY - 4} ${rightEyeX + 11} ${eyeY + 2}`}
            fill="none"
            stroke={inkColor}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g>
          {[leftEyeX, rightEyeX].map((ex, idx) => {
            const isLeft = idx === 0;
            // Playful wink on right eye for 'smirk' expression
            if (expression === 'smirk' && !isLeft) {
              return (
                <path
                  key={ex}
                  d={`M${ex - 11} ${eyeY + 3} Q${ex} ${eyeY - 7} ${ex + 11} ${eyeY + 3}`}
                  fill="none"
                  stroke={inkColor}
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              );
            }

            return (
              <g key={ex}>
                <ellipse
                  cx={ex}
                  cy={eyeY}
                  rx="11"
                  ry={eyeRy}
                  fill="#FFFFFF"
                  stroke={inkColor}
                  strokeWidth="2.6"
                />
                <circle cx={ex} cy={eyeY + 0.6} r="7.5" fill={irisColor} />
                <circle cx={ex} cy={eyeY + 1} r={pupilR} fill="#140B07" />
                {/* Signature cute anime catchlights */}
                <circle cx={ex - 2.6} cy={eyeY - 2.8} r="3" fill="#FFFFFF" />
                <circle cx={ex + 2.8} cy={eyeY + 3} r="1.3" fill="#FFFFFF" opacity="0.92" />
                {/* Upper Lid for angry / tired */}
                {expression === 'angry' && (
                  <path
                    d={
                      isLeft
                        ? `M${ex - 11} ${eyeY - 7} L${ex + 11} ${eyeY - 1} L${ex + 11} ${eyeY - 12} L${ex - 11} ${eyeY - 12} Z`
                        : `M${ex - 11} ${eyeY - 1} L${ex + 11} ${eyeY - 7} L${ex + 11} ${eyeY - 12} L${ex - 11} ${eyeY - 12} Z`
                    }
                    fill="#FDE1CE"
                    stroke={inkColor}
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                )}
                {expression === 'tired' && (
                  <path
                    d={`M${ex - 11} ${eyeY - 2} Q${ex} ${eyeY + 1} ${ex + 11} ${eyeY - 2}`}
                    fill="#FDE1CE"
                    stroke={inkColor}
                    strokeWidth="2.2"
                  />
                )}
                {/* Bold Curved Upper Lash + Outer Flick */}
                {eyelashes && (
                  <path
                    d={
                      isLeft
                        ? `M${ex - 13.5} ${eyeY - 6} L${ex - 10} ${eyeY - 4} Q${ex} ${eyeY - eyeRy - 2} ${ex + 10} ${eyeY - 5}`
                        : `M${ex - 10} ${eyeY - 5} Q${ex} ${eyeY - eyeRy - 2} ${ex + 10} ${eyeY - 4} L${ex + 13.5} ${eyeY - 6}`
                    }
                    fill="none"
                    stroke={inkColor}
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}
        </g>
      )}

      {/* Waterfall Tears for sad / scared */}
      {(expression === 'sad' || expression === 'scared') && (
        <g opacity="0.9">
          <path
            d={`M${leftEyeX - 8} ${eyeY + 3} Q${leftEyeX - 13} ${eyeY + 18} ${leftEyeX - 14} ${eyeY + 34} Q${leftEyeX - 8} ${eyeY + 38} ${leftEyeX - 5} ${eyeY + 32} Q${leftEyeX - 4} ${eyeY + 18} ${leftEyeX - 2} ${eyeY + 4} Z`}
            fill="#E0F2FE"
            stroke="#38BDF8"
            strokeWidth="1.6"
          />
          <path
            d={`M${rightEyeX + 8} ${eyeY + 3} Q${rightEyeX + 13} ${eyeY + 18} ${rightEyeX + 14} ${eyeY + 34} Q${rightEyeX + 8} ${eyeY + 38} ${rightEyeX + 5} ${eyeY + 32} Q${rightEyeX + 4} ${eyeY + 18} ${rightEyeX + 2} ${eyeY + 4} Z`}
            fill="#E0F2FE"
            stroke="#38BDF8"
            strokeWidth="1.6"
          />
        </g>
      )}

      {/* Temple Anger Vein */}
      {expression === 'angry' && (
        <g stroke="#BE123C" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d={`M${cx + 27} ${eyeY - 28} Q${cx + 31} ${eyeY - 23} ${cx + 27} ${eyeY - 18}`} />
          <path d={`M${cx + 35} ${eyeY - 28} Q${cx + 31} ${eyeY - 23} ${cx + 35} ${eyeY - 18}`} />
          <path d={`M${cx + 25} ${eyeY - 22} Q${cx + 31} ${eyeY - 20} ${cx + 37} ${eyeY - 22}`} />
        </g>
      )}

      {/* Wink Sparkle Lines */}
      {expression === 'smirk' && (
        <g stroke="#F45B8D" strokeWidth="2.8" strokeLinecap="round">
          <line x1={cx - 63} y1={eyeY - 18} x2={cx - 75} y2={eyeY - 24} />
          <line x1={cx - 64} y1={eyeY - 9} x2={cx - 77} y2={eyeY - 10} />
          <line x1={cx - 62} y1={eyeY} x2={cx - 73} y2={eyeY + 5} />
        </g>
      )}

      {/* Shocked Exclamation */}
      {expression === 'shocked' && (
        <g>
          <path
            d={`M${cx - 60} ${eyeY - 20} L${cx - 56} ${eyeY - 4}`}
            stroke="#F59E0B"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <circle cx={cx - 55} cy={eyeY + 4} r="2.6" fill="#F59E0B" />
        </g>
      )}

      {/* Mouth / Viseme */}
      <FrontMouth
        cx={cx}
        y={mouthY}
        expression={expression}
        viseme={viseme}
        inkColor={inkColor}
        lipColor={lipColor}
        ageStyle={ageStyle}
      />
    </g>
  );
}

function FrontEyebrows({
  cx,
  eyeY,
  expression,
  inkColor,
}: {
  cx: number;
  eyeY: number;
  expression: ExpressionId;
  inkColor: string;
}) {
  const lx = cx - 22;
  const rx = cx + 22;

  if (expression === 'angry') {
    return (
      <g stroke={inkColor} strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d={`M${lx - 11} ${eyeY - 20} L${lx + 10} ${eyeY - 13}`} />
        <path d={`M${rx - 10} ${eyeY - 13} L${rx + 11} ${eyeY - 20}`} />
      </g>
    );
  }
  if (expression === 'sad' || expression === 'scared') {
    return (
      <g stroke={inkColor} strokeWidth="2.8" strokeLinecap="round" fill="none">
        <path d={`M${lx - 11} ${eyeY - 14} Q${lx} ${eyeY - 18} ${lx + 10} ${eyeY - 21}`} />
        <path d={`M${rx - 10} ${eyeY - 21} Q${rx} ${eyeY - 18} ${rx + 11} ${eyeY - 14}`} />
      </g>
    );
  }
  if (expression === 'shocked') {
    return (
      <g stroke={inkColor} strokeWidth="2.8" strokeLinecap="round" fill="none">
        <path d={`M${lx - 11} ${eyeY - 21} Q${lx} ${eyeY - 28} ${lx + 10} ${eyeY - 21}`} />
        <path d={`M${rx - 10} ${eyeY - 21} Q${rx} ${eyeY - 28} ${rx + 11} ${eyeY - 21}`} />
      </g>
    );
  }
  if (expression === 'smirk') {
    return (
      <g stroke={inkColor} strokeWidth="2.8" strokeLinecap="round" fill="none">
        <path d={`M${lx - 11} ${eyeY - 18} Q${lx} ${eyeY - 22} ${lx + 10} ${eyeY - 17}`} />
        <path d={`M${rx - 10} ${eyeY - 16} Q${rx} ${eyeY - 22} ${rx + 11} ${eyeY - 16}`} />
      </g>
    );
  }

  return (
    <g stroke={inkColor} strokeWidth="2.8" strokeLinecap="round" fill="none">
      <path d={`M${lx - 10} ${eyeY - 17} Q${lx} ${eyeY - 22} ${lx + 10} ${eyeY - 17}`} />
      <path d={`M${rx - 10} ${eyeY - 17} Q${rx} ${eyeY - 22} ${rx + 10} ${eyeY - 17}`} />
    </g>
  );
}

function FrontMouth({
  cx,
  y,
  expression,
  viseme,
  inkColor,
  lipColor,
  ageStyle,
}: {
  cx: number;
  y: number;
  expression: ExpressionId;
  viseme: VisemeId;
  inkColor: string;
  lipColor: string;
  ageStyle: 'youth' | 'mature';
}) {
  if (viseme === 'A') {
    return (
      <g>
        <path
          d={`M${cx - 10} ${y - 2} Q${cx} ${y - 5} ${cx + 10} ${y - 2} Q${cx + 9} ${y + 12} ${cx} ${y + 12} Q${cx - 9} ${y + 12} ${cx - 10} ${y - 2} Z`}
          fill="#881337"
          stroke={inkColor}
          strokeWidth="2.3"
        />
        <path d={`M${cx - 6} ${y - 1} L${cx + 6} ${y - 1}`} stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx={cx} cy={y + 7.5} rx="5" ry="2.8" fill={lipColor} />
      </g>
    );
  }
  if (viseme === 'E') {
    return (
      <g>
        <rect
          x={cx - 11}
          y={y - 3}
          width="22"
          height="9"
          rx="4.5"
          fill="#881337"
          stroke={inkColor}
          strokeWidth="2.2"
        />
        <line x1={cx - 7} y1={y - 0.5} x2={cx + 7} y2={y - 0.5} stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    );
  }
  if (viseme === 'O') {
    return (
      <ellipse
        cx={cx}
        cy={y + 3}
        rx="6"
        ry="8"
        fill="#881337"
        stroke={inkColor}
        strokeWidth="2.4"
      />
    );
  }
  if (viseme === 'MBP') {
    return (
      <path
        d={`M${cx - 8} ${y + 1} Q${cx} ${y + 2} ${cx + 8} ${y + 1}`}
        fill="none"
        stroke={inkColor}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    );
  }

  if (expression === 'smirk') {
    return (
      <g>
        <path
          d={`M${cx - 10} ${y - 2} Q${cx} ${y - 3} ${cx + 10} ${y - 2} Q${cx + 8} ${y + 10} ${cx} ${y + 10} Q${cx - 8} ${y + 10} ${cx - 10} ${y - 2} Z`}
          fill="#881337"
          stroke={inkColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <ellipse cx={cx} cy={y + 6.5} rx="5.2" ry="2.6" fill={lipColor} />
      </g>
    );
  }
  if (expression === 'happy') {
    return (
      <path
        d={`M${cx - 9} ${y - 1} Q${cx} ${y + 7} ${cx + 9} ${y - 1}`}
        fill="none"
        stroke={inkColor}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    );
  }
  if (expression === 'angry' || expression === 'sad' || expression === 'scared') {
    return (
      <path
        d={`M${cx - 8} ${y + 5} Q${cx} ${y - 2} ${cx + 8} ${y + 5}`}
        fill="none"
        stroke={inkColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    );
  }
  if (expression === 'shocked') {
    return (
      <ellipse
        cx={cx}
        cy={y + 3}
        rx="5.8"
        ry="7.8"
        fill="#881337"
        stroke={inkColor}
        strokeWidth="2.4"
      />
    );
  }
  if (expression === 'tired') {
    return (
      <path
        d={`M${cx - 7} ${y + 3} L${cx + 7} ${y + 3}`}
        fill="none"
        stroke={inkColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    );
  }

  return (
    <path
      d={`M${cx - 8} ${y} Q${cx} ${y + 6} ${cx + 8} ${y}`}
      fill="none"
      stroke={ageStyle === 'mature' ? '#9F1239' : inkColor}
      strokeWidth={ageStyle === 'mature' ? '3' : '2.6'}
      strokeLinecap="round"
    />
  );
}

function SideMouth({
  x,
  y,
  expression,
  viseme,
  inkColor,
  lipColor,
}: {
  x: number;
  y: number;
  expression: ExpressionId;
  viseme: VisemeId;
  inkColor: string;
  lipColor: string;
}) {
  if (viseme !== 'rest') {
    const h = viseme === 'A' ? 9 : viseme === 'O' ? 7 : viseme === 'E' ? 5 : 1;
    if (h <= 1) {
      return (
        <path
          d={`M${x - 6} ${y + 1} L${x + 4} ${y + 1}`}
          stroke={inkColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      );
    }
    return (
      <ellipse
        cx={x - 1}
        cy={y + 2}
        rx={viseme === 'O' ? 4.5 : 6}
        ry={h / 2 + 1.5}
        fill={lipColor}
        stroke={inkColor}
        strokeWidth="2"
      />
    );
  }

  return (
    <path
      d={
        expression === 'angry' || expression === 'sad'
          ? `M${x - 7} ${y + 3} Q${x - 2} ${y - 1} ${x + 4} ${y + 3}`
          : `M${x - 7} ${y} Q${x - 1} ${y + 5} ${x + 4} ${y}`
      }
      fill="none"
      stroke={inkColor}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  );
}
