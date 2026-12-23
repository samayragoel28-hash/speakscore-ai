import librosa
from faster_whisper import WhisperModel

model = WhisperModel("base", device="cpu", compute_type="int8")

# Audio hum khud padhte hain (16 kHz mono numpy array), taaki av library use hi na ho
audio, _ = librosa.load("sample2.wav", sr=16000)

segments, info = model.transcribe(audio, language="en")

print("Language:", info.language, round(info.language_probability, 2))
print("Audio length:", round(info.duration, 1), "sec")
print("-" * 40)

parts = []
for seg in segments:
    print(f"[{seg.start:.1f}s -> {seg.end:.1f}s] {seg.text}")
    parts.append(seg.text.strip())

print("-" * 40)
print("FULL TEXT:", " ".join(parts))