import librosa


def analyze_pauses(file_path: str, top_db: int = 30, min_pause: float = 0.5) -> dict:
    """
    Audio me bolne ke hisse aur khamoshi ke hisse dhundta hai.

    top_db: awaaz peak se itne dB neeche ho to use "silence" maano. Bada number = zyada strict.
    min_pause: itne seconds se lambi khamoshi ko hi "pause" gino (chhoti saans ko nahi).
    """
    y, sr = librosa.load(file_path, sr=16000)  # y = waveform numbers, sr = samples per second
    duration = len(y) / sr

    # split() "bolne wale" intervals deta hai: [[start_sample, end_sample], ...]
    intervals = librosa.effects.split(y, top_db=top_db)

    # Do bolne ke hisson ke beech ka gap = pause. Shuru/ant ki khamoshi ignore hoti hai.
    pauses = []
    for i in range(1, len(intervals)):
        gap = (intervals[i][0] - intervals[i - 1][1]) / sr
        if gap >= min_pause:
            pauses.append(gap)

    speech_time = sum(end - start for start, end in intervals) / sr

    return {
        "duration_seconds": round(duration, 1),
        "speech_seconds": round(speech_time, 1),
        "pause_count": len(pauses),
        "total_pause_seconds": round(sum(pauses), 1),
        "longest_pause_seconds": round(max(pauses), 1) if pauses else 0.0,
    }