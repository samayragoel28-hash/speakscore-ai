# SpeakScore AI – Project Architecture

## 🎯 Goal

SpeakScore AI is an AI-powered English speaking practice tool. It helps users improve their English speaking skills by giving scores and explaining why they received those scores.

Our goal is not just to give marks, but also to show users their mistakes and areas where they can improve.

## 🔄 How It Works

1. The user records their voice using the website.
2. The frontend sends the audio to the backend.
3. The backend converts the audio into the required format.
4. Whisper converts the speech into text.
5. Librosa checks pauses and speaking time.
6. The system checks filler words and vocabulary usage.
7. The scoring system calculates scores based on the collected data.
8. The results are saved and sent back to the frontend.
9. The user can see their scores, mistakes, feedback and progress.

## 📁 Backend Folder Structure

- `app/api/` – Handles API requests from the frontend.
- `app/services/` – Contains the main logic for text analysis, audio analysis and scoring.
- `app/main.py` – Starts the FastAPI application and connects all the API routes.

We keep API routes and actual processing logic separate so that the code is easier to manage, understand and test.

## 📊 Current Project Progress
| Component | Status |
|---|---|
| FastAPI server, routers | Done |
| Audio upload and ffmpeg conversion | Done |
| Whisper transcription (prompted for fillers) | Done |
| Pause detection (Librosa) | Done, wired to API |
| Speaking and articulation rate | Done |
| Filler word detection | Done (approximate, "like" is ambiguous) |
| Vocabulary analysis (MATTR, repeated words) | Done |
| Scoring v1 (fluency, vocabulary, overall) | Done, thresholds untuned |
| Unit tests (pytest) | Done |
| Grammar feedback (LLM) | Planned (Day 16-17) |
| Database and speaking history | Planned |
| Frontend connected to backend | Planned |
| Pronunciation | Planned |
| Validation against human ratings | Planned |

## ⚠️ Current Limitations

- The scores are for English speaking practice and are not official IELTS scores.
- The scoring system is still being improved.
- Filler word detection may sometimes identify normal words as fillers.
- Vocabulary scores can change depending on how long someone speaks.

## 🚀 Future Improvements

We plan to add better pronunciation analysis, AI-based grammar feedback, speaking history and more accurate scoring so users can understand and improve their English speaking skills.