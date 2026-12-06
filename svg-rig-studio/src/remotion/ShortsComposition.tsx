import { Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ShortsPlayer } from '../components/ShortsPlayer';
import '../index.css';

export function ShortsComposition() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Audio src={staticFile('audio/short_audio.mp3')} />
      <ShortsPlayer remotionFrame={frame} remotionFps={fps} />
    </>
  );
}
