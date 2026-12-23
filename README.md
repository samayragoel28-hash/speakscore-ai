# SpeakScore AI

An AI-powered English speaking practice platform with **explainable scoring**:
every score comes with the measurable evidence behind it.

> Work in progress. See the status table in `docs/architecture.md`.

## Features (current)

- FastAPI backend with modular routers and services
- Text analysis: word count, filler words, vocabulary variety
- Scoring engine v1 for fluency and vocabulary, with evidence and confidence
- Audio upload endpoint with file type validation
- Pause detection using Librosa
- React frontend (mock data, to be connected to the backend)

## Tech stack

Python, FastAPI, Librosa, (planned: faster-whisper, SQLite, LLM API),
React, TypeScript, Tailwind CSS

## Run the backend

    cd backend
    python -m venv .venv
    .venv\Scripts\activate
    pip install -r requirements.txt
    python -m uvicorn app.main:app --reload

Open http://127.0.0.1:8000/docs

## Run the frontend

    cd frontend
    npm install
    npm run dev

## Disclaimer

Scores are practice scores, not official IELTS bands.
