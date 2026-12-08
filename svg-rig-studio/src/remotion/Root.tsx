import { Composition } from 'remotion';
import { ShortsComposition } from './ShortsComposition';
import { TrainShortsComposition } from './TrainShortsComposition';
import {
  ShivaKrishnaChunk1Composition,
  ShivaKrishnaChunk2Composition,
} from './ShivaKrishnaComposition';
import { SHORTS_DURATION } from '../components/ShortsPlayer';
import { TRAIN_SHORTS_DURATION } from '../components/TrainShortsPlayer';
import { CHUNK_01, CHUNK_02 } from '../data/shivaKrishnaChunks';

export const RemotionRoot: React.FC = () => {
  const fps = 30;
  const durationInFrames = Math.ceil(SHORTS_DURATION * fps);
  const trainDurationInFrames = Math.ceil(TRAIN_SHORTS_DURATION * fps);

  return (
    <>
      <Composition
        id="TrainShortsVideo"
        component={TrainShortsComposition}
        durationInFrames={trainDurationInFrames}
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
