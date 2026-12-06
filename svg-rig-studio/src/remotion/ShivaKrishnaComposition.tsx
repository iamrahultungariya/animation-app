import { Audio, staticFile, useCurrentFrame } from 'remotion';
import { ShivaKrishnaScene } from '../components/ShivaKrishnaScene';
import { CHUNK_01, CHUNK_02 } from '../data/shivaKrishnaChunks';
import '../index.css';

export function ShivaKrishnaChunk1Composition() {
  const frame = useCurrentFrame();
  return (
    <>
      <Audio src={staticFile(CHUNK_01.audioFile)} />
      <ShivaKrishnaScene chunk={CHUNK_01} localFrame={frame} globalFrameOffset={0} />
    </>
  );
}

export function ShivaKrishnaChunk2Composition() {
  const frame = useCurrentFrame();
  return (
    <>
      <Audio src={staticFile(CHUNK_02.audioFile)} />
      <ShivaKrishnaScene
        chunk={CHUNK_02}
        localFrame={frame}
        globalFrameOffset={CHUNK_01.durationFrames}
      />
    </>
  );
}
