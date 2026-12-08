import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { TRAIN_AUDIO_DURATION, TrainShortsPlayer } from '../components/TrainShortsPlayer';
import '../index.css';

export function TrainShortsComposition() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioFrames = Math.ceil(TRAIN_AUDIO_DURATION * fps);

  return (
    <>
      <Sequence from={0} durationInFrames={audioFrames}>
        <Audio src={staticFile('audio/train_mummy_audio.mp3')} />
      </Sequence>
      <TrainShortsPlayer remotionFrame={frame} remotionFps={fps} />
    </>
  );
}
