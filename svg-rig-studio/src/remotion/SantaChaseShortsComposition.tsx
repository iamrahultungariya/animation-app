import { Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { SANTA_SHORT_DURATION, SantaChaseShortsPlayer } from '../components/SantaChaseShortsPlayer';
import '../index.css';

export function SantaChaseShortsComposition() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = Math.ceil(SANTA_SHORT_DURATION * fps);

  return (
    <>
      <Sequence from={0} durationInFrames={totalFrames}>
        <Audio src={staticFile('audio/short04_santa_chase.mp3')} />
      </Sequence>
      <SantaChaseShortsPlayer remotionFrame={frame} remotionFps={fps} />
    </>
  );
}
