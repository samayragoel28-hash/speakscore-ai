import librosa
from faster_whisper import WhisperModel

model = WhisperModel("base", device="cpu", compute_type="int8")
audio, _ = librosa.load("sample2.wav", sr=16000)

segments, info = model.transcribe(audio, language="en", word_timestamps=True)

words = []
for seg in segments:
    for w in seg.words:
        words.append({
            "word": w.word.strip(),
            "start": round(w.start, 2),
            "end": round(w.end, 2),
            "prob": round(w.probability, 2),
        })

for w in words[:15]:
    print(w)

print("Total words:", len(words))

# Mini exercise: 0.5 sec se lambe gaps (pauses) dhoondho
pause_count = 0
for i in range(1, len(words)):
    gap = words[i]["start"] - words[i - 1]["end"]
    if gap >= 0.5:
        pause_count += 1
        print(f"Pause of {gap:.1f}s before '{words[i]['word']}'")

print("Total pauses:", pause_count)

speech_start = words[0]["start"]
speech_end = words[-1]["end"]
minutes = (speech_end - speech_start) / 60
print("WPM:", round(len(words) / minutes))

speech_seconds = 18.3  # Librosa se, sample2.wav ke liye
print("Speaking rate:", round(len(words) / minutes))
print("Articulation rate:", round(len(words) / speech_seconds * 60))