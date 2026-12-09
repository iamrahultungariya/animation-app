import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BoyRigSvg } from './BoyRigSvg';
import { SantaRigSvg } from './SantaRigSvg';
import { ChristmasStreetBgSvg } from './scenery/ChristmasStreetBgSvg';
import {
  GiftBlueSvg,
  GiftEmeraldSvg,
  GiftRedSvg,
  GiftRoundSvg,
} from './props/ChristmasGiftsSvg';
import { LikeSubscribePillSvg } from './props/LikeSubscribePillSvg';
import { useCharacterLife } from '../hooks/useCharacterLife';

export const SANTA_SHORT_DURATION = 15.0;
const PASS_DURATION = 5.0;

interface SantaChaseShortsPlayerProps {
  remotionFrame?: number;
  remotionFps?: number;
}

const GIFT_DROPS = [
  { id: 'red', spawnAt: 0.25, spawnX: 175, spawnY: 1235, speedX: 215, spinDir: -1 },
  { id: 'emerald', spawnAt: 1.05, spawnX: 195, spawnY: 1225, speedX: 240, spinDir: 1 },
  { id: 'blue', spawnAt: 1.85, spawnX: 210, spawnY: 1235, speedX: 230, spinDir: -1 },
  { id: 'round', spawnAt: 2.65, spawnX: 225, spawnY: 1230, speedX: 250, spinDir: 1 },
] as const;

export function SantaChaseShortsPlayer({
  remotionFrame,
  remotionFps = 30,
}: SantaChaseShortsPlayerProps = {}) {
  const isRemotion = remotionFrame !== undefined;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastWallRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [studioTime, setStudioTime] = useState(0);

  const timeSec = isRemotion
    ? Math.min(SANTA_SHORT_DURATION, Math.max(0, (remotionFrame ?? 0) / remotionFps))
    : studioTime;

  // Studio playback loop (only active in Vite browser preview, never in Remotion)
  useEffect(() => {
    if (isRemotion || !isPlaying) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastWallRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastWallRef.current === null) {
        lastWallRef.current = now;
      }
      const dt = (now - lastWallRef.current) / 1000;
      lastWallRef.current = now;

      setStudioTime((prev) => {
        const next = prev + dt;
        if (next >= SANTA_SHORT_DURATION) {
          setIsPlaying(false);
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
          return SANTA_SHORT_DURATION;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isRemotion, isPlaying]);

  const handleTogglePlay = () => {
    if (isRemotion) return;
    if (isPlaying) {
      setIsPlaying(false);
      audioRef.current?.pause();
    } else {
      const startAt = studioTime >= SANTA_SHORT_DURATION - 0.05 ? 0 : studioTime;
      setStudioTime(startAt);
      if (audioRef.current) {
        audioRef.current.currentTime = startAt;
        audioRef.current.muted = isMuted;
        void audioRef.current.play().catch(() => {});
      }
      setIsPlaying(true);
    }
  };

  const handleRestart = () => {
    if (isRemotion) return;
    setStudioTime(0);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.muted = isMuted;
      void audioRef.current.play().catch(() => {});
    }
    setIsPlaying(true);
  };

  const handleScrub = (val: number) => {
    if (isRemotion) return;
    setIsPlaying(false);
    setStudioTime(val);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = val;
    }
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (audioRef.current) {
      audioRef.current.muted = next;
    }
  };

  // Character life (deterministic blinks)
  const { blink: boyBlink } = useCharacterLife({ timeSec, speaking: false });
  const { blink: santaBlink } = useCharacterLife({
    timeSec: timeSec + 0.9,
    speaking: false,
    blinkIntervalSec: 2.8,
  });

  // Three 5.0s passes so the full 1920px street loops smoothly for 15.0s
  const passTime = timeSec >= SANTA_SHORT_DURATION ? PASS_DURATION : timeSec % PASS_DURATION;
  const passProgress = passTime / PASS_DURATION;

  // Santa speaks during both voice passes (0.20s..7.40s and 7.70s..14.90s)
  const isSantaShouting =
    (timeSec >= 0.20 && timeSec <= 7.40) || (timeSec >= 7.70 && timeSec <= 14.90);
  const santaMouthOpen = isSantaShouting && Math.floor(timeSec * 11) % 2 === 0;

  // Full-street parallax scroll: 0 -> 1312 covers the entire 1920px street inside 1080x1920
  const parallaxX = passProgress * 1312;
  const cameraShakeY = Math.sin(timeSec * 18) * 3.5;

  // Santa surges slightly forward in the back
  const santaX = 55 + passProgress * 115;
  const santaY = 1005;

  // Aarav sprints ahead in the foreground
  const aaravX = 525 + Math.sin(passProgress * Math.PI) * 55;
  const aaravRunBob = -Math.abs(Math.sin(timeSec * 17)) * 18;
  const aaravY = 1065 + aaravRunBob;

  // Like/Subscribe/Bell pill visible from 0:05 to 0:09
  const showLikeSub = timeSec >= 5.0 && timeSec <= 9.0;
  const likeSubAge = timeSec - 5.0;
  const likeSubPop = showLikeSub ? Math.min(1, likeSubAge / 0.18) : 0;

  const stageContent = (
    <div
      className="relative overflow-hidden bg-[#0B1126]"
      style={{
        width: 1080,
        height: 1920,
        transform: `translate3d(0, ${cameraShakeY.toFixed(1)}px, 0)`,
      }}
    >
      {/* 1. 5-Plane Indian Christmas Night Street (scaled 1.778x to fill 1920px height) */}
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{ width: 3413, height: 1920 }}
      >
        <ChristmasStreetBgSvg
          parallaxX={parallaxX}
          timeSec={timeSec}
          style={{ width: 3413, height: 1920 }}
        />
      </div>

      {/* 2. Falling Gifts spilling from Santa's sack */}
      {GIFT_DROPS.map((drop) => {
        const age = passTime - drop.spawnAt;
        if (age < 0) return null;

        const roadY = 1485;
        const fallDur = 0.44;
        const bounceDur = 0.36;
        let y: number;
        let rot: number;
        let lidLift = 0;
        let lidRot = 0;

        if (age < fallDur) {
          const u = age / fallDur;
          y = drop.spawnY + (roadY - drop.spawnY) * (u * u);
          rot = drop.spinDir * (u * 145);
        } else if (age < fallDur + bounceDur) {
          const b = (age - fallDur) / bounceDur;
          y = roadY - Math.sin(b * Math.PI) * 54;
          rot = drop.spinDir * (145 + b * 45);
          lidLift = -Math.sin(b * Math.PI) * 14;
          lidRot = drop.spinDir * Math.sin(b * Math.PI) * 12;
        } else {
          y = roadY;
          rot = drop.spinDir * 190;
        }

        const x = drop.spawnX - age * drop.speedX;
        if (x < -220) return null;

        return (
          <div
            key={drop.id}
            className="absolute pointer-events-none"
            style={{
              left: x,
              top: y,
              width: 128,
              height: 128,
              transform: `rotate(${rot.toFixed(1)}deg)`,
              transformOrigin: '50% 60%',
            }}
          >
            {drop.id === 'red' && <GiftRedSvg lidLift={lidLift} lidRot={lidRot} />}
            {drop.id === 'emerald' && <GiftEmeraldSvg lidLift={lidLift} lidRot={lidRot} />}
            {drop.id === 'blue' && <GiftBlueSvg lidLift={lidLift} lidRot={lidRot} />}
            {drop.id === 'round' && <GiftRoundSvg lidLift={lidLift} lidRot={lidRot} />}
          </div>
        );
      })}

      {/* 3. Santa Chasing Behind (piche) */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: santaX,
          top: santaY,
          width: 400,
          height: 533,
        }}
      >
        <SantaRigSvg
          timeSec={timeSec}
          running={true}
          mouthOpen={santaMouthOpen}
          blink={santaBlink}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* 4. Aarav Running in Foreground (aage) */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: aaravX,
          top: aaravY,
          width: 510,
          height: 616,
          transform: 'rotate(8deg)',
          transformOrigin: '50% 85%',
        }}
      >
        <BoyRigSvg
          svgId="aarav-chase-rig"
          variant="aarav"
          outfit="varsity"
          viewOverride="side"
          disableStoreMotion={true}
          expression="scared"
          blink={boyBlink}
          walkPhase={timeSec * 17}
          className="w-full h-full"
        />

        {/* Panic sweat drops */}
        <svg
          viewBox="0 0 100 100"
          className="absolute pointer-events-none"
          style={{
            left: 110,
            top: 35,
            width: 75,
            height: 75,
            opacity: 0.9,
            transform: `translate(${(-Math.abs(Math.sin(timeSec * 12)) * 14).toFixed(1)}px, ${(Math.sin(timeSec * 12) * 6).toFixed(1)}px)`,
          }}
        >
          <path
            d="M 45 10 C 32 32, 26 44, 34 54 C 41 62, 54 60, 58 50 C 62 39, 52 24, 45 10 Z"
            fill="#7DD3FC"
            stroke="#0284C7"
            strokeWidth="4"
          />
          <path
            d="M 18 32 C 10 46, 8 54, 14 60 C 20 65, 28 62, 30 55 C 32 48, 24 39, 18 32 Z"
            fill="#BAE6FD"
            stroke="#0284C7"
            strokeWidth="3.5"
          />
        </svg>
      </div>

      {/* 5. Top Caption Card */}
      <div
        className="absolute left-0 right-0 flex justify-center pointer-events-none px-8"
        style={{ top: 105 }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '5px solid #1C1514',
            borderRadius: 34,
            padding: '22px 38px',
            boxShadow: '0 10px 0 rgba(28, 21, 20, 0.28)',
            fontFamily: "'Fredoka', 'Outfit', 'Trebuchet MS', sans-serif",
            textAlign: 'center',
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 42,
              fontWeight: 800,
              letterSpacing: '0.2px',
              lineHeight: 1.24,
              color: '#111827',
            }}
          >
            Kuch Nahi Bas{' '}
            <span style={{ color: '#DC2626' }}>Santa Ki Beti Ka Number</span>{' '}
            Mang Liya Tha Wish Mein 😭
          </div>
        </div>
      </div>

      {/* 6. Like, Subscribe & Bell Overlay right below Title (0:05 -> 0:09) */}
      {showLikeSub && (
        <div
          className="absolute left-0 right-0 flex justify-center pointer-events-none"
          style={{
            top: 295,
          }}
        >
          <div
            style={{
              width: 520,
              height: 146,
              transform: `scale(${likeSubPop.toFixed(3)})`,
              transformOrigin: 'center top',
            }}
          >
            <LikeSubscribePillSvg ageSec={likeSubAge} style={{ width: '100%', height: '100%' }} />
          </div>
        </div>
      )}
    </div>
  );

  if (isRemotion) {
    return stageContent;
  }

  // Interactive Vite Studio Preview Wrapper (scales 1080x1920 cleanly to 360x640)
  const previewScale = 360 / 1080;

  return (
    <div className="flex flex-col items-center gap-4">
      <audio ref={audioRef} src="/audio/short04_santa_chase.mp3" preload="auto" />

      <div
        className="relative overflow-hidden rounded-3xl border-4 border-slate-800 bg-slate-950 shadow-2xl"
        style={{ width: 360, height: 640 }}
      >
        <div
          style={{
            width: 1080,
            height: 1920,
            transform: `scale(${previewScale})`,
            transformOrigin: 'top left',
          }}
        >
          {stageContent}
        </div>
      </div>

      {/* Playback Controls */}
      <div className="flex w-full max-w-[380px] flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleTogglePlay}
              className="flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              onClick={handleRestart}
              className="rounded-full border border-slate-200 bg-slate-100 p-1.5 text-slate-700 hover:bg-slate-200 cursor-pointer"
              title="Restart"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={handleToggleMute}
              className="rounded-full border border-slate-200 bg-slate-100 p-1.5 text-slate-700 hover:bg-slate-200 cursor-pointer"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
          <span className="font-mono text-xs text-slate-600">
            {timeSec.toFixed(2)}s / {SANTA_SHORT_DURATION.toFixed(2)}s
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={SANTA_SHORT_DURATION}
          step={0.01}
          value={timeSec}
          onChange={(e) => handleScrub(parseFloat(e.target.value))}
          className="w-full accent-red-600 cursor-pointer"
        />
      </div>
    </div>
  );
}
