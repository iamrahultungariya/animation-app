import { Composition } from 'remotion';
import { ShortsComposition } from './ShortsComposition';
import { SantaChaseShortsComposition } from './SantaChaseShortsComposition';
import { TrainShortsComposition } from './TrainShortsComposition';
import { TrailerChunk01Composition } from './TrailerChunk01Composition';
import {
  ShivaKrishnaChunk1Composition,
  ShivaKrishnaChunk2Composition,
} from './ShivaKrishnaComposition';
import { SHORTS_DURATION } from '../components/ShortsPlayer';
import { SANTA_SHORT_DURATION } from '../components/SantaChaseShortsPlayer';
import { TRAIN_SHORTS_DURATION } from '../components/TrainShortsPlayer';
import { CHUNK_01, CHUNK_02 } from '../data/shivaKrishnaChunks';
import {
  CHUNK_DURATION_FRAMES,
  TRAILER_FPS,
  TRAILER_HEIGHT,
  TRAILER_WIDTH,
} from '../trailer/shared/trailer.constants';

export const RemotionRoot: React.FC = () => {
  const fps = 30;
  const durationInFrames = Math.ceil(SHORTS_DURATION * fps);
  const santaShortFrames = Math.ceil(SANTA_SHORT_DURATION * fps);
  const trainDurationInFrames = Math.ceil(TRAIN_SHORTS_DURATION * fps);

  return (
    <>
      <Composition
        id="TrailerChunk01"
        component={TrailerChunk01Composition}
        durationInFrames={CHUNK_DURATION_FRAMES}
        fps={TRAILER_FPS}
        width={TRAILER_WIDTH}
        height={TRAILER_HEIGHT}
      />
      <Composition
        id="TrainShortsVideo"
        component={TrainShortsComposition}
        durationInFrames={trainDurationInFrames}
        fps={fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="Short04SantaChase"
        component={SantaChaseShortsComposition}
        durationInFrames={santaShortFrames}
        fps={fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShortsVideo"
        component={ShortsComposition}
        durationInFrames={durationInFrames}
        fps={fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShivaKrishnaChunk1"
        component={ShivaKrishnaChunk1Composition}
        durationInFrames={CHUNK_01.durationFrames}
        fps={CHUNK_01.fps}
        width={1080}
        height={1920}
      />
      <Composition
        id="ShivaKrishnaChunk2"
        component={ShivaKrishnaChunk2Composition}
        durationInFrames={CHUNK_02.durationFrames}
        fps={CHUNK_02.fps}
        width={1080}
        height={1920}
      />
    </>
  );
};
