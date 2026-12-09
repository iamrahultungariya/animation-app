import { useCurrentFrame, useVideoConfig } from 'remotion';
import { Chunk01Scene } from '../trailer/chunk-01/Chunk01Scene';

export const TrailerChunk01Composition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <Chunk01Scene frame={frame} fps={fps} />;
};
