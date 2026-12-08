import { TrainStationScene } from './scenery/TrainStationScene';
import { LikeSubscribeOutro } from './scenery/LikeSubscribeOutro';

export const TRAIN_AUDIO_DURATION = 10.583333;
export const TRAIN_OUTRO_DURATION = 2.5;
export const TRAIN_SHORTS_DURATION = TRAIN_AUDIO_DURATION + TRAIN_OUTRO_DURATION;

const LOOP_SECONDS = 2.5;

interface TrainShortsPlayerProps {
  remotionFrame?: number;
  remotionFps?: number;
}

export function TrainShortsPlayer({
  remotionFrame = 0,
  remotionFps = 30,
}: TrainShortsPlayerProps) {
  const timeSec = remotionFrame / remotionFps;
  const audioFrames = Math.ceil(TRAIN_AUDIO_DURATION * remotionFps);
  const outroFrames = Math.ceil(TRAIN_OUTRO_DURATION * remotionFps);
  const loopFrames = Math.round(LOOP_SECONDS * remotionFps); // 75 frames = 2.5s

  const isOutro = remotionFrame >= audioFrames;

  if (isOutro) {
    const outroProgress = Math.min(1, (remotionFrame - audioFrames) / outroFrames);
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#FFFDF7]">
        <LikeSubscribeOutro progress={outroProgress} />
      </div>
    );
  }

  const loopT = (remotionFrame % loopFrames) / loopFrames;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#BAE6FD]">
      <TrainStationScene loopT={loopT} timeSec={timeSec} />

      {/* Top Caption: PAPA KAHIN STATION PAR TOH NHI REH GAYE + (Childhood's Biggest Fear) */}
      <div
        className="absolute left-0 right-0 flex justify-center pointer-events-none px-8"
        style={{ top: 115 }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '5px solid #1C1514',
            borderRadius: 34,
            padding: '20px 38px',
            boxShadow: '0 10px 0 rgba(28, 21, 20, 0.16)',
            fontFamily: "'Fredoka', 'Outfit', 'Trebuchet MS', sans-serif",
            textAlign: 'center',
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: '0.4px',
              lineHeight: 1.2,
              color: '#111827',
            }}
          >
            PAPA KAHIN STATION PAR{' '}
            <span style={{ color: '#DC2626' }}>TOH NHI REH GAYE</span>
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: 30,
              fontWeight: 600,
              color: '#475569',
              lineHeight: 1.2,
            }}
          >
            (Childhood&apos;s Biggest Fear)
          </div>
        </div>
      </div>
    </div>
  );
}
