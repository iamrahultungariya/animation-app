import { useEffect, useState } from 'react';
import type { VisemeId } from '../data/rigContracts';

const DEFAULT_VISEME_PATTERN: VisemeId[] = ['A', 'E', 'MBP', 'O', 'A', 'E', 'rest', 'O', 'E', 'MBP'];

export interface CharacterLifeOptions {
  /** Whether the character is currently speaking (drives viseme cycling). */
  speaking?: boolean;
  /** Deterministic timeline time in seconds (for Remotion / timeline playback). */
  timeSec?: number;
  /** Custom viseme sequence while speaking. */
  visemePattern?: VisemeId[];
  /** Natural blink cadence in seconds (default 3.2s). */
  blinkIntervalSec?: number;
}

export interface CharacterLifeState {
  blink: boolean;
  viseme: VisemeId;
}

function computeDeterministicState(
  timeSec: number,
  speaking: boolean,
  pattern: VisemeId[],
  blinkIntervalSec: number
): CharacterLifeState {
  const safeT = Math.max(0, timeSec);
  const phase = safeT % blinkIntervalSec;
  const blink = safeT > 0.25 && phase >= blinkIntervalSec - 0.14;
  const viseme: VisemeId = speaking
    ? pattern[Math.floor(safeT * 9) % pattern.length]
    : 'rest';
  return { blink, viseme };
}

/**
 * Drives natural periodic eye blinks and speech lip-sync visemes.
 * Works deterministically when `timeSec` is provided (Remotion / ShortsPlayer)
 * and via lightweight timers in interactive Studio mode.
 */
export function useCharacterLife({
  speaking = false,
  timeSec,
  visemePattern = DEFAULT_VISEME_PATTERN,
  blinkIntervalSec = 3.2,
}: CharacterLifeOptions = {}): CharacterLifeState {
  const isDeterministic = timeSec !== undefined;
  const [liveBlink, setLiveBlink] = useState<boolean>(false);
  const [visemeIdx, setVisemeIdx] = useState<number>(0);

  useEffect(() => {
    if (isDeterministic) return;

    let closeTimer: ReturnType<typeof setTimeout> | undefined;
    const scheduleBlink = () => {
      const waitMs = Math.max(1200, blinkIntervalSec * 1000 + (Math.random() * 800 - 400));
      return setTimeout(() => {
        setLiveBlink(true);
        closeTimer = setTimeout(() => {
          setLiveBlink(false);
          loopTimer = scheduleBlink();
        }, 130);
      }, waitMs);
    };

    let loopTimer = scheduleBlink();
    return () => {
      clearTimeout(loopTimer);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, [isDeterministic, blinkIntervalSec]);

  useEffect(() => {
    if (isDeterministic || !speaking) {
      setVisemeIdx(0);
      return;
    }

    const id = setInterval(() => {
      setVisemeIdx((i: number) => (i + 1) % visemePattern.length);
    }, 115);
    return () => clearInterval(id);
  }, [isDeterministic, speaking, visemePattern.length]);

  if (isDeterministic) {
    return computeDeterministicState(timeSec, speaking, visemePattern, blinkIntervalSec);
  }

  return {
    blink: liveBlink,
    viseme: speaking ? visemePattern[visemeIdx] : 'rest',
  };
}
