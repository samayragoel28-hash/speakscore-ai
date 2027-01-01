import librosa
from faster_whisper import WhisperModel

# Whisper default me um/uh hata deta hai. Ye prompt usse fillers likhne ki taraf jhukata hai.
# Test me: bina prompt 0 fillers, prompt ke saath 6 pakde gaye.
FILLER_PROMPT = "Um, uh, so, like, you know, I mean, uh, well, um."

_model = None


def get_model() -> WhisperModel:
    """Model ek hi baar load hota hai, phir yaad rehta hai (load karna slow hai)."""
    global _model
    if _model is None:
        _model = WhisperModel("base", device="cpu", compute_type="int8")
    return _model


def transcribe_wav(wav_path) -> dict:
    audio, _ = librosa.load(str(wav_path), sr=16000)

    segments, info = get_model().transcribe(
        audio,
        language="en",
        word_timestamps=True,
        initial_prompt=FILLER_PROMPT,
    )

    words = []
    for seg in segments:
        for w in seg.words:
            words.append({
                "word": w.word.strip(),
                "start": round(float(w.start), 2),
                "end": round(float(w.end), 2),
                "prob": round(float(w.probability), 2),
            })

    return {
        "text": " ".join(w["word"] for w in words),
        "duration_seconds": round(float(info.duration), 1),
        "words": words,
    }

