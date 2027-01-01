import librosa
from faster_whisper import WhisperModel

model = WhisperModel("base", device="cpu", compute_type="int8")
audio, _ = librosa.load("sample3.wav", sr=16000)

PROMPT = "Um, uh, so, like, you know, I mean, uh, well, um."

for name, prompt in [("without prompt", None), ("with prompt", PROMPT)]:
    segments, _ = model.transcribe(audio, language="en", initial_prompt=prompt)
    text = " ".join(s.text.strip() for s in segments)
    print(f"--- {name} ---")
    print(text)
    print()

    