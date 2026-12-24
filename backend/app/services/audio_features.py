import librosa


def analyze_pauses(file_path: str, top_db: int = 30, min_pause: float = 0.5) -> dict:
    y, sr = librosa.load(file_path, sr=16000)
    duration = len(y) / sr

    intervals = librosa.effects.split(y, top_db=top_db)

    pauses = []
    for i in range(1, len(intervals)):
        gap = float(intervals[i][0] - intervals[i - 1][1]) / sr
        if gap >= min_pause:
            pauses.append(gap)

    speech_time = float(sum(int(end - start) for start, end in intervals)) / sr

    return {
        "duration_seconds": round(duration, 1),
        "speech_seconds": round(speech_time, 1),
        "pause_count": len(pauses),
        "total_pause_seconds": round(sum(pauses), 1),
        "longest_pause_seconds": round(max(pauses), 1) if pauses else 0.0,
    }



