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

| Feature | Status |
|---|---|
| FastAPI server and API routes | Completed |
| Filler word detection | Completed |
| Vocabulary analysis | Completed |
| Initial scoring system | Completed |
| Audio upload | Completed |
| Pause detection | Completed (API integration pending) |
| Whisper speech-to-text | Planned |
| Grammar feedback using AI | Planned |
| Database and speaking history | Planned |
| Frontend and backend connection | Planned |
| Pronunciation analysis | Planned |
| Testing scores against human ratings | Planned |

## ⚠️ Current Limitations

- The scores are for English speaking practice and are not official IELTS scores.
- The scoring system is still being improved.
- Filler word detection may sometimes identify normal words as fillers.
- Vocabulary scores can change depending on how long someone speaks.

## 🚀 Future Improvements

We plan to add better pronunciation analysis, AI-based grammar feedback, speaking history and more accurate scoring so users can understand and improve their English speaking skills.