import { BoyBackViewSvg } from '../../components/BoyBackViewSvg';
import { BoyRigSvg } from '../../components/BoyRigSvg';
import { GirlRigSvg } from '../../components/GirlRigSvg';
import { RoomBedroom } from '../../components/sets/house/RoomBedroom';
import { SchoolAssembly } from '../../components/sets/school/SchoolAssembly';
import type { VisemeId } from '../../data/rigContracts';
import {
  ASSEMBLY_SLOTS,
  CHUNK_DURATION_FRAMES,
  RIG_CENTER_X_OFFSET,
  TRAILER_FPS,
  TRAILER_GROUND_Y,
  clamp01,
  lerp,
  placeRigOnGround,
} from '../shared/trailer.constants';
import type { TrailerSceneProps } from '../shared/TrailerChunkPlayer';
import { TrailerStageChrome } from '../shared/TrailerStageChrome';
import { getChunk01ShotState } from './chunk01.timeline';

const VISEME_CYCLE: VisemeId[] = ['A', 'E', 'O', 'MBP', 'E', 'rest'];

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * First Crush Season 1 Trailer — Chunk 01 (0:00 - 0:10, 300 frames @ 30fps).
 * Order: Home (`Room_Bedroom`) -> School (`SchoolAssembly`).
 * Pure frame-driven composition (Remotion + Vite online preview compatible).
 */
export function Chunk01Scene({
  frame,
  fps = TRAILER_FPS,
}: TrailerSceneProps) {
  const f = Math.max(0, Math.min(frame, CHUNK_DURATION_FRAMES - 1));
  const shot = getChunk01ShotState(f);
  const swayDeg = Math.sin((f / fps) * 1.6) * 1.4;

  // Ground-locked placements inside the assembly lines
  const aaravLineBox = placeRigOnGround(
    ASSEMBLY_SLOTS.AARAV.footX,
    ASSEMBLY_SLOTS.AARAV.groundY,
    ASSEMBLY_SLOTS.AARAV.scale,
  );
  const ananyaLineBox = placeRigOnGround(
    ASSEMBLY_SLOTS.ANANYA.footX,
    ASSEMBLY_SLOTS.ANANYA.groundY,
    ASSEMBLY_SLOTS.ANANYA.scale,
  );

  // Camera framing per shot (focusX/focusY in 1920x1080 space)
  let cameraScale = 1;
  let focusX = 960;
  let focusY = 540;
  let shakeX = 0;
  let shakeY = 0;

  if (shot.shotId === 'shot-1-bedroom-sock') {
    const t = easeInOutCubic(f / 104);
    cameraScale = lerp(1.0, 1.18, t);
    focusX = lerp(820, 920, t);
    focusY = lerp(600, 645, t);
  } else if (shot.shotId === 'shot-2a-assembly-back') {
    const t = easeInOutCubic((f - 105) / 50);
    cameraScale = lerp(1.0, 2.38, t);
    focusX = lerp(960, ASSEMBLY_SLOTS.AARAV.footX, t);
    focusY = lerp(540, 720, t);
  } else if (shot.shotId === 'shot-2b-aarav-peek') {
    const t = easeInOutCubic((f - 156) / 47);
    cameraScale = lerp(2.38, 2.48, t);
    focusX = ASSEMBLY_SLOTS.AARAV.footX;
    focusY = 720;
  } else if (shot.shotId === 'shot-3-ananya-pov') {
    const t = easeInOutCubic((f - 204) / 44);
    cameraScale = lerp(2.45, 2.65, t);
    focusX = ASSEMBLY_SLOTS.ANANYA.footX;
    focusY = 635;
  } else {
    const inWhistleShake = f >= 249 && f < 264;
    cameraScale = inWhistleShake ? 2.55 : 2.42;
    focusX = ASSEMBLY_SLOTS.AARAV.footX;
    focusY = 720;
    shakeX = inWhistleShake ? Math.sin(f * 2.5) * 10 : 0;
    shakeY = inWhistleShake ? Math.cos(f * 3.1) * 6 : 0;
  }

  // Smooth back-to-front camera turn during frames 138..155
  const turnMidFrame = 147;
  const isFrontCameraView = f >= turnMidFrame;
  let aaravTurnScaleX = 1;
  if (f >= 138 && f < turnMidFrame) {
    aaravTurnScaleX = lerp(1, 0.08, (f - 138) / (turnMidFrame - 138));
  } else if (f >= turnMidFrame && f < 156) {
    aaravTurnScaleX = lerp(0.08, 1, (f - turnMidFrame) / (156 - turnMidFrame));
  }

  // Shot 2b & 4 Aarav eye / expression state (25% right eye peek)
  const aaravPeeking = shot.shotId === 'shot-2b-aarav-peek' && f >= 166;
  const aaravWhistleShock = shot.shotId === 'shot-4-whistle' && f < 268;
  const aaravBlink =
    shot.shotId === 'shot-2b-aarav-peek'
      ? true
      : shot.shotId === 'shot-4-whistle'
        ? !aaravWhistleShock
        : shot.shotId === 'shot-2a-assembly-back' && isFrontCameraView;
  const aaravAssemblyExpression = aaravWhistleShock
    ? 'shocked'
    : shot.shotId === 'shot-4-whistle'
      ? 'tired'
      : 'neutral';
  const aaravAssemblyViseme: VisemeId =
    shot.shotId === 'shot-4-whistle' && f >= 270
      ? VISEME_CYCLE[Math.floor((f - 270) / 4) % VISEME_CYCLE.length]
      : 'rest';

  // Shot 3 Ananya adjusting white hair ribbon
  const ribbonT = Math.max(0, f - 204);
  const ananyaArmRightDeg = -132 + Math.sin(ribbonT * 0.22) * 5;
  const ananyaForearmRightDeg = -46 + Math.sin(ribbonT * 0.22) * 8;

  // Shot 1 Bedroom (Frames 0-104):
  // 0..54: Walk from left (390) to bed edge (700)
  // 55..71: Reach arm out (0 -> -75 deg) so hand touches left corner of bedsheet
  // 72..104: Lift arm (-75 -> -105 deg) synced with bedsheet corner lift (0 -> 48px)
  const walkEndF = 55;
  const reachEndF = 72;
  const isWalking = f < walkEndF;
  const walkT = clamp01(f / walkEndF);
  const aaravBedroomX = lerp(390, 700, walkT);
  const walkPhase = isWalking ? f * 0.34 : undefined;
  const walkBobY = isWalking ? -Math.abs(Math.sin(f * 0.34)) * 10 : 0;
  const aaravBedroomBox = placeRigOnGround(
    aaravBedroomX,
    TRAILER_GROUND_Y.BEDROOM_RUG + walkBobY,
    1.15,
  );

  let reachArmDeg: number | undefined;
  let sheetLift = 0;
  if (f >= walkEndF && f < reachEndF) {
    const reachT = easeInOutCubic((f - walkEndF) / (reachEndF - walkEndF));
    reachArmDeg = lerp(0, -75, reachT);
  } else if (f >= reachEndF) {
    const liftT = easeInOutCubic((f - reachEndF) / (104 - reachEndF));
    reachArmDeg = lerp(-75, -105, liftT);
    sheetLift = lerp(0, 48, liftT);
  }

  return (
    <TrailerStageChrome
      cameraScale={cameraScale}
      focusX={focusX}
      focusY={focusY}
      shakeX={shakeX}
      shakeY={shakeY}
    >
      {shot.shotId === 'shot-1-bedroom-sock' ? (
        <RoomBedroom lighting="day" sheetLift={sheetLift} showMissingSock={false}>
          {/* Shot 1: Aarav side-view walking to bed with missing right sock, grabbing & lifting bedsheet */}
          <svg
            x={aaravBedroomBox.x}
            y={aaravBedroomBox.y}
            width={aaravBedroomBox.width}
            height={aaravBedroomBox.height}
            overflow="visible"
          >
            <BoyRigSvg
              svgId="chunk01-aarav-bedroom"
              variant="aarav"
              outfit="school_uniform"
              viewOverride="side"
              pose="static"
              disableStoreMotion
              missingRightSock
              walkPhase={walkPhase}
              sideArmRightDeg={reachArmDeg}
              expression="shocked"
            />
          </svg>
        </RoomBedroom>
      ) : (
        <SchoolAssembly
          lighting="day"
          swayDeg={swayDeg}
          studentView={isFrontCameraView ? 'front' : 'back'}
          hiddenSlots={[ASSEMBLY_SLOTS.AARAV.slotKey, ASSEMBLY_SLOTS.ANANYA.slotKey]}
        >
          {/* Ananya standing in Girls' Line (Row 1 Col 1) — Back facing stage, Front when camera orbits */}
          <svg
            x={ananyaLineBox.x}
            y={ananyaLineBox.y}
            width={ananyaLineBox.width}
            height={ananyaLineBox.height}
            overflow="visible"
          >
            <GirlRigSvg
              svgId="chunk01-ananya-assembly"
              variant="ananya"
              outfit="school_uniform"
              viewOverride={isFrontCameraView ? 'front' : 'back'}
              pose="static"
              disableStoreMotion
              blink
              expression="neutral"
              armRightDeg={shot.shotId === 'shot-3-ananya-pov' ? ananyaArmRightDeg : 0}
              forearmRightDeg={shot.shotId === 'shot-3-ananya-pov' ? ananyaForearmRightDeg : 0}
            />
          </svg>

          {/* Aarav standing in Boys' Line (Row 2 Col 2) — Smooth back-to-front turn */}
          <svg
            x={aaravLineBox.x}
            y={aaravLineBox.y}
            width={aaravLineBox.width}
            height={aaravLineBox.height}
            overflow="visible"
          >
            <g
              transform={`translate(${(RIG_CENTER_X_OFFSET * ASSEMBLY_SLOTS.AARAV.scale * (1 - aaravTurnScaleX)).toFixed(2)} 0) scale(${aaravTurnScaleX.toFixed(3)} 1)`}
            >
              {!isFrontCameraView ? (
                <BoyBackViewSvg outfit="school_uniform" namaste />
              ) : (
                <BoyRigSvg
                  svgId="chunk01-aarav-assembly"
                  variant="aarav"
                  outfit="school_uniform"
                  viewOverride="front"
                  pose="static"
                  disableStoreMotion
                  namaste
                  blink={aaravBlink}
                  peekRightEye={aaravPeeking}
                  expression={aaravAssemblyExpression}
                  viseme={aaravAssemblyViseme}
                />
              )}
            </g>
          </svg>
        </SchoolAssembly>
      )}
    </TrailerStageChrome>
  );
}
