import os
import subprocess
import wave
import numpy as np

SAMPLE_RATE = 44100
DURATION = 15.00
N_SAMPLES = int(SAMPLE_RATE * DURATION)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
VOICE_RAW = os.path.join(AUDIO_DIR, "short04_user_voice.mp3")
BGM_WAV = os.path.join(AUDIO_DIR, "short04_bgm_tmp.wav")
OUT_MP3 = os.path.join(AUDIO_DIR, "short04_santa_chase.mp3")


def synth_subway_surfers_bgm() -> np.ndarray:
    """Synthesize a punchy 144 BPM arcade chase beat inspired by endless-runner themes."""
    t = np.linspace(0, DURATION, N_SAMPLES, endpoint=False)
    bpm = 144.0
    beat_dur = 60.0 / bpm
    sixteenth = beat_dur / 4.0

    mix = np.zeros(N_SAMPLES, dtype=np.float64)

    # 1. Kick drum on every quarter beat (4-on-the-floor energy)
    total_beats = int(DURATION / beat_dur) + 1
    for b in range(total_beats):
        start = int(b * beat_dur * SAMPLE_RATE)
        kick_len = int(0.14 * SAMPLE_RATE)
        if start >= N_SAMPLES:
            break
        end = min(N_SAMPLES, start + kick_len)
        kt = np.linspace(0, (end - start) / SAMPLE_RATE, end - start, endpoint=False)
        freq = 150.0 * np.exp(-kt * 28.0) + 46.0
        phase = 2 * np.pi * np.cumsum(freq) / SAMPLE_RATE
        env = np.exp(-kt * 20.0)
        mix[start:end] += 0.65 * np.sin(phase) * env

    # 2. Snappy snare/clap on beats 2 and 4 (odd beats)
    rng = np.random.default_rng(42)
    for b in range(1, total_beats, 2):
        start = int(b * beat_dur * SAMPLE_RATE)
        snare_len = int(0.12 * SAMPLE_RATE)
        if start >= N_SAMPLES:
            break
        end = min(N_SAMPLES, start + snare_len)
        st = np.linspace(0, (end - start) / SAMPLE_RATE, end - start, endpoint=False)
        noise = rng.normal(0, 1, end - start)
        tone = np.sin(2 * np.pi * 210 * st) * np.exp(-st * 30.0)
        env = np.exp(-st * 26.0)
        mix[start:end] += (0.32 * noise * env) + (0.22 * tone)

    # 3. Crisp 16th-note hi-hats for frantic runner momentum
    total_16ths = int(DURATION / sixteenth) + 1
    for s in range(total_16ths):
        start = int(s * sixteenth * SAMPLE_RATE)
        hat_len = int(0.035 * SAMPLE_RATE)
        if start >= N_SAMPLES:
            break
        end = min(N_SAMPLES, start + hat_len)
        ht = np.linspace(0, (end - start) / SAMPLE_RATE, end - start, endpoint=False)
        noise = rng.normal(0, 1, end - start)
        # Accent off-beats
        amp = 0.14 if s % 2 == 1 else 0.08
        mix[start:end] += amp * noise * np.exp(-ht * 90.0)

    # 4. Bouncy octave bassline (E minor / G major arcade progression)
    # 8th-note bass pattern
    eighth = beat_dur / 2.0
    bass_notes = [
        82.41, 164.81, 82.41, 164.81,  # E2 - E3
        98.00, 196.00, 98.00, 196.00,  # G2 - G3
        110.00, 220.00, 110.00, 220.00,  # A2 - A3
        123.47, 246.94, 116.54, 110.00,  # B2 - B3 - Bb2 - A2
    ]
    total_8ths = int(DURATION / eighth) + 1
    for i in range(total_8ths):
        start = int(i * eighth * SAMPLE_RATE)
        note_len = int(eighth * 0.85 * SAMPLE_RATE)
        if start >= N_SAMPLES:
            break
        end = min(N_SAMPLES, start + note_len)
        nt = np.linspace(0, (end - start) / SAMPLE_RATE, end - start, endpoint=False)
        f = bass_notes[i % len(bass_notes)]
        # Punchy saw-ish bass
        wave_b = 0.65 * np.sin(2 * np.pi * f * nt) + 0.35 * np.sin(4 * np.pi * f * nt)
        env = np.minimum(1.0, nt / 0.008) * np.exp(-nt * 9.0)
        mix[start:end] += 0.34 * wave_b * env

    # 5. Catchy arcade synth lead riff (staccato 16th/8th notes)
    lead_pattern = [
        (0, 659.25, 1.5), (2, 783.99, 1.5), (4, 880.00, 1.0), (5, 987.77, 1.5),
        (7, 880.00, 1.0), (8, 783.99, 1.5), (10, 659.25, 2.0),
        (12, 587.33, 1.5), (14, 659.25, 1.5), (16, 783.99, 2.0),
        (19, 880.00, 1.5), (21, 987.77, 1.5), (23, 1174.66, 2.0),
        (26, 987.77, 1.5), (28, 880.00, 1.5), (30, 783.99, 1.5),
    ]
    bar_16ths = 32
    total_16th_slots = int(DURATION / sixteenth)
    for bar_offset in range(0, total_16th_slots, bar_16ths):
        for slot, freq, dur_16ths in lead_pattern:
            idx = bar_offset + slot
            start = int(idx * sixteenth * SAMPLE_RATE)
            if start >= N_SAMPLES:
                continue
            note_len = int(dur_16ths * sixteenth * 0.9 * SAMPLE_RATE)
            end = min(N_SAMPLES, start + note_len)
            lt = np.linspace(0, (end - start) / SAMPLE_RATE, end - start, endpoint=False)
            # Bright square-ish lead (odd harmonics)
            sig = (
                0.70 * np.sin(2 * np.pi * freq * lt)
                + 0.22 * np.sin(2 * np.pi * freq * 3 * lt)
                + 0.08 * np.sin(2 * np.pi * freq * 5 * lt)
            )
            env = np.minimum(1.0, lt / 0.006) * np.exp(-lt * 7.5)
            mix[start:end] += 0.22 * sig * env

    # Soft limiter & fade out last 0.25s
    fade_samples = int(0.25 * SAMPLE_RATE)
    mix[-fade_samples:] *= np.linspace(1.0, 0.0, fade_samples)
    mix = np.tanh(mix * 1.15) * 0.82
    return mix


def main():
    bgm = synth_subway_surfers_bgm()
    pcm = np.clip(bgm * 32767, -32767, 32767).astype(np.int16)
    with wave.open(BGM_WAV, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())

    if os.path.exists(VOICE_RAW):
        # Censor "lawde" (0.57s - 1.05s) with a classic 1000 Hz news-channel beep,
        # lower BGM to 0.14, and place voice in both halves (0.20s and 7.70s) of the 15s loop.
        cmd = [
            "ffmpeg", "-y",
            "-i", BGM_WAV,
            "-i", VOICE_RAW,
            "-f", "lavfi", "-i", "sine=frequency=1000:sample_rate=44100:duration=0.48",
            "-filter_complex",
            "[0:a]volume=0.14[bgm];"
            "[1:a]volume=0:enable='between(t,0.57,1.05)'[vox_muted];"
            "[2:a]adelay=570|570,volume=0.38[beep];"
            "[vox_muted][beep]amix=inputs=2:duration=first:dropout_transition=0,volume=1.18[vox_beeped];"
            "[vox_beeped]asplit=2[v1raw][v2raw];"
            "[v1raw]adelay=200|200,apad=whole_dur=15.00[v1];"
            "[v2raw]adelay=7700|7700,apad=whole_dur=15.00[v2];"
            "[v1][v2]amix=inputs=2:duration=longest:dropout_transition=0,volume=1.35[vox];"
            "[bgm][vox]amix=inputs=2:duration=first:dropout_transition=0,alimiter=limit=0.95[out]",
            "-map", "[out]",
            "-t", f"{DURATION:.2f}",
            "-c:a", "libmp3lame", "-b:a", "192k",
            OUT_MP3,
        ]
    else:
        cmd = [
            "ffmpeg", "-y",
            "-i", BGM_WAV,
            "-filter:a", "volume=0.18",
            "-t", f"{DURATION:.2f}",
            "-c:a", "libmp3lame", "-b:a", "192k",
            OUT_MP3,
        ]
    subprocess.run(cmd, check=True)
    # Clean temp BGM wav only (keep short04_user_voice.mp3)
    if os.path.exists(BGM_WAV):
        os.remove(BGM_WAV)
    print(f"Generated {OUT_MP3} ({DURATION:.2f}s)")


if __name__ == "__main__":
    main()
