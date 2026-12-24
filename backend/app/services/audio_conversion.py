import subprocess
from pathlib import Path


def convert_to_wav(input_path: Path) -> Path:
    """Kisi bhi audio/video file ko 16 kHz mono WAV me badalta hai."""
    output_path = input_path.with_name(input_path.stem + "_16k.wav")

    result = subprocess.run(
        ["ffmpeg", "-y", "-i", str(input_path), "-ar", "16000", "-ac", "1", str(output_path)],
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        raise RuntimeError("ffmpeg could not read this file: " + result.stderr[-300:])

    return output_path

