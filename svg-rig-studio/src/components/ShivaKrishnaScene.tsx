import { interpolate, spring, useVideoConfig } from 'remotion';
import {
  SHIVA_KRISHNA_SCENE_GRAPH,
  type ShivaKrishnaChunkData,
} from '../data/shivaKrishnaChunks';
import { KRISHNA_RIG_SVG, SHIVA_RIG_SVG } from '../data/shivaKrishnaRigs';
import type { VisemeId } from '../data/rigContracts';
import { resolveWorldTransforms } from '../engine';
import { BoyRigSvg } from './BoyRigSvg';

interface ShivaKrishnaSceneProps {
  chunk: ShivaKrishnaChunkData;
  localFrame: number;
  globalFrameOffset?: number;
}

export function ShivaKrishnaScene({
  chunk,
  localFrame,
  globalFrameOffset = 0,
}: ShivaKrishnaSceneProps) {
  const { fps } = useVideoConfig();
  const clampedFrame = Math.max(0, Math.min(localFrame, chunk.durationFrames - 1));
  const globalFrame = globalFrameOffset + clampedFrame;

  const viseme: VisemeId = chunk.actors.boy.visemes[clampedFrame] ?? 'rest';
  const shivaBlink = chunk.actors.shiva.blinkFrames.includes(clampedFrame);
  const krishnaBlink = chunk.actors.krishna.blinkFrames.includes(clampedFrame);
  const boyBlinkCycle = globalFrame % 115;
  const boyBlink = boyBlinkCycle >= 90 && boyBlinkCycle <= 93;

  const cameraScale =
    globalFrameOffset === 0
      ? interpolate(clampedFrame, [0, chunk.durationFrames], [1.0, 1.035], {
          extrapolateRight: 'clamp',
        })
      : interpolate(clampedFrame, [0, 90], [1.035, 1.0], {
          extrapolateRight: 'clamp',
        });

  const breathY = Math.sin(globalFrame * 0.07) * 1.4;
  const cloudDrift = interpolate(globalFrame, [0, 570], [0, 95]);

  const resolvedEntities = resolveWorldTransforms(SHIVA_KRISHNA_SCENE_GRAPH);
  const shivaResolved = resolvedEntities.shiva;
  const krishnaResolved = resolvedEntities.krishna;
  const boyResolved = resolvedEntities.boy;

  const ctaStart = chunk.ctaStartFrame;
  const inCta = ctaStart !== null && clampedFrame >= ctaStart;
  const ctaProgress = inCta
    ? spring({
        frame: clampedFrame - ctaStart,
        fps,
        config: { damping: 14, stiffness: 120 },
      })
    : 0;
  const whiteBgOpacity = inCta
    ? interpolate(clampedFrame - ctaStart, [0, 12], [0, 1], { extrapolateRight: 'clamp' })
    : 0;

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#93C5FD',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      }}
    >
      <style>{`
        #shiva-rig-host svg, #krishna-rig-host svg {
          width: 100%;
          height: 100%;
          display: block;
          overflow: visible;
        }
        #shiva-rig-host[data-blink="true"] #rig-eye-right,
        #shiva-rig-host[data-blink="true"] #rig-eye-left,
        #krishna-rig-host[data-blink="true"] #rig-eye-right,
        #krishna-rig-host[data-blink="true"] #rig-eye-left {
          transform: scaleY(0.08);
        }
      `}</style>

      {/* Camera Viewport */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraScale})`,
          transformOrigin: '50% 52%',
        }}
      >
        {/* Morning Sky, Twin Mountains (matching sketch), Boulder & Grass */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0 }}
        >
          <defs>
            <linearGradient id="morning-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#93C5FD" />
              <stop offset="82%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
            <radialGradient id="morning-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#FDE68A" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="mount-left-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C8B72" />
              <stop offset="55%" stopColor="#5D6F57" />
              <stop offset="100%" stopColor="#435340" />
            </linearGradient>
            <linearGradient id="mount-right-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#85947B" />
              <stop offset="55%" stopColor="#63755D" />
              <stop offset="100%" stopColor="#465743" />
            </linearGradient>
            <linearGradient id="boulder-grad" x1="25%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#A8A29E" />
              <stop offset="55%" stopColor="#78716C" />
              <stop offset="100%" stopColor="#57534E" />
            </linearGradient>
            <linearGradient id="morning-meadow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#65A33A" />
              <stop offset="45%" stopColor="#4D8A2B" />
              <stop offset="100%" stopColor="#35681D" />
            </linearGradient>
          </defs>

          {/* Morning Sky */}
          <rect width="1080" height="1920" fill="url(#morning-sky)" />

          {/* Soft Morning Sun */}
          <circle cx="540" cy="400" r="240" fill="url(#morning-sun)" />
          <circle cx="540" cy="400" r="62" fill="#FFFBEB" opacity="0.92" />

          {/* Soft White Morning Clouds */}
          <g transform={`translate(${cloudDrift}, 0)`} opacity="0.88">
            <path d="M 70 230 Q 120 185 190 205 Q 245 165 315 200 Q 375 195 405 235 Z" fill="#FFFFFF" />
            <path d="M 650 175 Q 705 130 785 153 Q 845 120 915 155 Q 975 153 1005 187 Z" fill="#FFFFFF" />
          </g>

          {/* Distant Soft Mountain Layer (depth) */}
          <path
            d="M -20 1120 L 210 740 L 440 980 L 660 720 L 900 960 L 1100 790 L 1100 1250 L -20 1250 Z"
            fill="#94A3B8"
            opacity="0.45"
          />

          {/* Twin Rounded Foreground Mountains (matching user's sketch: Shiva on Left, Krishna on Right) */}
          {/* Left Mountain Peak */}
          <path
            d="M -60 1320 Q 95 930 275 860 Q 405 840 535 1175 L 535 1360 L -60 1360 Z"
            fill="url(#mount-left-grad)"
            stroke="#2B3829"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Left Mountain Highlight Ledge */}
          <path
            d="M 85 1045 Q 205 905 335 905 Q 245 935 155 1060 Z"
            fill="#9CAF8E"
            opacity="0.38"
          />

          {/* Right Mountain Peak */}
          <path
            d="M 520 1185 Q 670 845 820 825 Q 975 835 1140 1320 L 1140 1360 L 520 1360 Z"
            fill="url(#mount-right-grad)"
            stroke="#2B3829"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Right Mountain Highlight Ledge */}
          <path
            d="M 660 975 Q 780 865 900 885 Q 815 910 725 995 Z"
            fill="#A6B898"
            opacity="0.38"
          />

          {/* Ground Contact Shadows on the Mountains under Shiva & Krishna */}
          <ellipse cx={shivaResolved.worldX} cy={shivaResolved.worldY} rx="205" ry="30" fill="#1F291E" opacity="0.36" />
          <ellipse cx={krishnaResolved.worldX} cy={krishnaResolved.worldY} rx="175" ry="28" fill="#1F291E" opacity="0.36" />

          {/* Lower Grass Meadow */}
          <path d="M 0 1255 Q 540 1215 1080 1255 L 1080 1920 L 0 1920 Z" fill="url(#morning-meadow)" />
          <path d="M 0 1255 Q 540 1215 1080 1255" fill="none" stroke="#84CC16" strokeWidth="4" opacity="0.4" />
        </svg>

        {/* Lord Shiva (Seated on Left Mountain) */}
        <div
          id="shiva-rig-host"
          data-blink={shivaBlink ? 'true' : 'false'}
          style={{
            position: 'absolute',
            left: shivaResolved.placement.svgX,
            top: shivaResolved.placement.svgY + breathY,
            width: shivaResolved.placement.bounds.width,
            height: shivaResolved.placement.bounds.height,
          }}
          dangerouslySetInnerHTML={{ __html: SHIVA_RIG_SVG }}
        />

        {/* Lord Krishna (Seated on Right Mountain) */}
        <div
          id="krishna-rig-host"
          data-blink={krishnaBlink ? 'true' : 'false'}
          style={{
            position: 'absolute',
            left: krishnaResolved.placement.svgX,
            top: krishnaResolved.placement.svgY + breathY * 0.9,
            width: krishnaResolved.placement.bounds.width,
            height: krishnaResolved.placement.bounds.height,
          }}
          dangerouslySetInnerHTML={{ __html: KRISHNA_RIG_SVG }}
        />

        {/* Large Foreground Stone / Boulder (Boy leans against it, near Gods' feet) */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {/* Boulder & Ground Shadow (shifted closer to Shiva & Krishna) */}
          <g transform="translate(0, -95)">
            <ellipse cx="540" cy="1515" rx="285" ry="42" fill="#1E3A12" opacity="0.36" />
            {/* Main Boulder */}
            <path
              d="M 275 1475 C 250 1345 295 1175 415 1125 C 515 1085 645 1095 735 1165 C 815 1230 835 1370 795 1485 C 675 1515 405 1515 275 1475 Z"
              fill="url(#boulder-grad)"
              stroke="#1C1514"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Boulder Top Highlight & Rock Facets */}
            <path
              d="M 355 1190 C 435 1125 580 1120 680 1170 C 605 1155 470 1165 375 1220 Z"
              fill="#D6D3D1"
              opacity="0.35"
            />
            <path
              d="M 325 1340 Q 375 1315 415 1345"
              fill="none"
              stroke="#44403C"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d="M 695 1280 Q 735 1300 755 1340"
              fill="none"
              stroke="#44403C"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>
          {/* Boy Ground Shadow in front of Boulder */}
          <ellipse cx={boyResolved.worldX} cy={boyResolved.worldY} rx="215" ry="34" fill="#1E3A12" opacity="0.38" />
        </svg>

        {/* Boy (Center Foreground, Seated Comfortably via BoyRigSvg pose="sit") */}
        <div
          id="boy-sitting-host"
          style={{
            position: 'absolute',
            left: boyResolved.placement.svgX,
            top: boyResolved.placement.svgY,
            width: boyResolved.placement.bounds.width,
            height: boyResolved.placement.bounds.height,
          }}
        >
          <BoyRigSvg
            viewOverride="front"
            pose="sit"
            disableStoreMotion
            outfit="varsity"
            variant="aarav"
            expression="worried"
            viseme={viseme}
            blink={boyBlink}
            className="w-full h-full relative"
          />
        </div>
      </div>

      {/* Pure White Background + B&W Like & Subscribe Outro (Last 3s, Zero Cringe Text) */}
      {inCta && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: `rgba(255, 255, 255, ${whiteBgOpacity})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              transform: `scale(${0.82 + ctaProgress * 0.18})`,
              opacity: ctaProgress,
              display: 'flex',
              flexDirection: 'row',
              gap: 32,
              alignItems: 'center',
            }}
          >
            {/* B&W Like Button */}
            <div
              style={{
                backgroundColor: '#111111',
                color: '#FFFFFF',
                border: '3px solid #111111',
                padding: '24px 44px',
                borderRadius: 999,
                fontSize: 40,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                letterSpacing: '0.03em',
              }}
            >
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 10v12" />
                <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
              </svg>
              <span>LIKE</span>
            </div>

            {/* B&W Subscribe Button */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                color: '#111111',
                border: '3px solid #111111',
                padding: '24px 44px',
                borderRadius: 999,
                fontSize: 40,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                letterSpacing: '0.03em',
              }}
            >
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              <span>SUBSCRIBE</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
