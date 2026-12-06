"""Slice an existing voiceover audio into 10s chunks and extract 30fps visemes + blink cues."""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import numpy as np
import soundfile as sf


VISEMES = ("rest", "A", "E", "O", "MBP")


def _to_mono(audio: np.ndarray) -> np.ndarray:
    """Convert stereo/multi-channel float array to mono."""
    if audio.ndim == 1:
        return audio.astype(np.float32)
    return np.mean(audio, axis=1, dtype=np.float32)


def extract_visemes(samples: np.ndarray, sr: int, fps: int, total_frames: int) -> list[str]:
    """Map per-frame RMS energy and zero-crossing rate to svg-rig-studio VisemeId values."""
    hop = max(1, sr // fps)
    rms_list: list[float] = []
    zcr_list: list[float] = []

    for frame_idx in range(total_frames):
        start = frame_idx * hop
        end = min(len(samples), start + hop)
        chunk = samples[start:end]
        if len(chunk) == 0:
            rms_list.append(0.0)
            zcr_list.append(0.0)
            continue
        rms = float(np.sqrt(np.mean(chunk * chunk)))
        zcr = float(np.mean(np.abs(np.diff(np.signbit(chunk).astype(np.int8))))) if len(chunk) > 1 else 0.0
        rms_list.append(rms)
        zcr_list.append(zcr)

    peak_rms = max(rms_list) if rms_list else 0.0
    if peak_rms < 1e-5:
        return ["rest"] * total_frames

    silence_thresh = peak_rms * 0.08
    visemes: list[str] = []
    for frame_idx, (rms, zcr) in enumerate(zip(rms_list, zcr_list)):
        if rms < silence_thresh:
            visemes.append("rest")
            continue
        norm = rms / peak_rms
        if norm > 0.58:
            visemes.append("A")
        elif norm > 0.34:
            visemes.append("E" if zcr > 0.14 else "O")
        elif norm > 0.16:
            visemes.append("MBP" if frame_idx % 2 == 0 else "E")
        else:
            visemes.append("MBP")

    return visemes


def build_blink_frames(total_frames: int, fps: int, offset_sec: float, interval_sec: float, blink_len: int = 4) -> list[int]:
    """Generate natural, calm blink frame indices within a chunk."""
    blinks: list[int] = []
    t = offset_sec
    while t < (total_frames / fps) - 0.3:
        start_frame = int(round(t * fps))
        for k in range(blink_len):
            f = start_frame + k
            if 0 <= f < total_frames:
                blinks.append(f)
        t += interval_sec
    return blinks


def save_chunk_audio(samples: np.ndarray, sr: int, out_path: Path) -> None:
    """Write mono audio slice to MP3 or WAV."""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    fmt = "MP3" if out_path.suffix.lower() == ".mp3" else None
    sf.write(str(out_path), samples, sr, format=fmt)


def main() -> None:
    repo_root = Path(__file__).resolve().parents[2]
    default_audio = repo_root / "hinglish-tts" / "short02.mp3"
    default_audio_out_dir = repo_root / "svg-rig-studio" / "public" / "audio" / "shiva_krishna_ep01"
    default_manifest_dir = repo_root / "stories" / "shiva-krishna-short"

    parser = argparse.ArgumentParser(description="Split existing audio into 10s chunks and extract viseme manifests.")
    parser.add_argument("--audio", type=Path, default=default_audio, help="Path to existing input audio (.mp3/.wav)")
    parser.add_argument("--audio-out-dir", type=Path, default=default_audio_out_dir, help="Output dir for chunk audio files")
    parser.add_argument("--manifest-dir", type=Path, default=default_manifest_dir, help="Output dir for chunk JSON manifests")
    parser.add_argument("--chunk-sec", type=float, default=10.0, help="Chunk duration in seconds (default: 10.0)")
    parser.add_argument("--cta-pad-sec", type=float, default=3.0, help="Silent CTA outro padding appended to final chunk")
    parser.add_argument("--fps", type=int, default=30, help="Target Remotion FPS (default: 30)")
    args = parser.parse_args()

    if not args.audio.exists():
        raise FileNotFoundError(f"Input audio not found: {args.audio}")

    raw_audio, sr = sf.read(str(args.audio), dtype="float32")
    mono = _to_mono(raw_audio)
    total_sec = len(mono) / sr
    chunk_samples = int(round(args.chunk_sec * sr))

    args.manifest_dir.mkdir(parents=True, exist_ok=True)
    args.audio_out_dir.mkdir(parents=True, exist_ok=True)

    chunks_meta = []
    start_sample = 0
    chunk_idx = 1

    while start_sample < len(mono):
        end_sample = min(len(mono), start_sample + chunk_samples)
        slice_audio = mono[start_sample:end_sample]
        is_last = end_sample >= len(mono)

        if is_last and args.cta_pad_sec > 0:
            pad_samples = int(round(args.cta_pad_sec * sr))
            slice_audio = np.concatenate([slice_audio, np.zeros(pad_samples, dtype=np.float32)])

        duration_sec = len(slice_audio) / sr
        total_frames = int(np.ceil(duration_sec * args.fps))

        audio_filename = f"chunk_{chunk_idx:02d}.mp3"
        audio_out_path = args.audio_out_dir / audio_filename
        save_chunk_audio(slice_audio, sr, audio_out_path)

        visemes = extract_visemes(slice_audio, sr, args.fps, total_frames)
        shiva_blinks = build_blink_frames(total_frames, args.fps, offset_sec=2.1, interval_sec=4.2)
        krishna_blinks = build_blink_frames(total_frames, args.fps, offset_sec=3.7, interval_sec=4.6)

        cta_start_frame = None
        if is_last and args.cta_pad_sec > 0:
            speech_only_sec = (end_sample - start_sample) / sr
            cta_start_frame = int(round(speech_only_sec * args.fps))

        manifest = {
            "chunkId": f"chunk_{chunk_idx:02d}",
            "fps": args.fps,
            "durationSec": round(duration_sec, 3),
            "durationFrames": total_frames,
            "audioFile": f"audio/shiva_krishna_ep01/{audio_filename}",
            "ctaStartFrame": cta_start_frame,
            "respectfulMode": True,
            "actors": {
                "boy": {
                    "pose": "humble_sit",
                    "expression": "worried",
                    "visemes": visemes,
                },
                "shiva": {
                    "pose": "serene_meditate",
                    "expression": "calm",
                    "blinkFrames": shiva_blinks,
                },
                "krishna": {
                    "pose": "serene_sit",
                    "expression": "calm",
                    "blinkFrames": krishna_blinks,
                },
            },
        }

        manifest_path = args.manifest_dir / f"chunk_{chunk_idx:02d}.json"
        manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
        chunks_meta.append((manifest_path, audio_out_path, duration_sec, total_frames))

        start_sample = end_sample
        chunk_idx += 1

    print(f"Source audio: {args.audio} ({total_sec:.2f}s @ {sr}Hz)")
    for manifest_path, audio_out_path, dur, frames in chunks_meta:
        print(f"  -> {manifest_path.name}: {dur:.2f}s ({frames} frames) | audio: {audio_out_path.name}")


if __name__ == "__main__":
    main()
