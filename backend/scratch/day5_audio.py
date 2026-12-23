import librosa
import matplotlib.pyplot as plt

file_path = file_path = "sample1.wav"  

y, sr = librosa.load(file_path, sr=16000)

print("Sample rate:", sr)
print("Total samples:", len(y))
print("Duration (sec):", round(len(y) / sr, 2))
print("First 10 samples:", y[:10])

plt.figure(figsize=(12, 3))
plt.plot(y)
plt.title("Waveform")
plt.xlabel("Sample number")
plt.ylabel("Amplitude")
plt.show()