def compute_rates(words: list[dict], speech_seconds: float) -> dict:
    """Whisper ke words aur Librosa ke speech time se speaking/articulation rate nikalta hai."""
    if not words:
        return {"speaking_rate_wpm": 0, "articulation_rate_wpm": 0}

    span = words[-1]["end"] - words[0]["start"]
    speaking = len(words) / span * 60 if span > 0 else 0
    articulation = len(words) / speech_seconds * 60 if speech_seconds > 0 else 0

    return {
        "speaking_rate_wpm": round(speaking),
        "articulation_rate_wpm": round(articulation),
    }

