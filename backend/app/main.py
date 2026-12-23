from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

from app.services.text_analysis import analyze_text

app = FastAPI(title="SpeakScore AI")


@app.get("/health")
def health_check():
    return {"status": "ok", "app": "SpeakScore AI"}


@app.get("/greet/{name}")
def greet(name: str):
    return {"message": f"Hello {name}, ready to practice speaking?"}


@app.get("/double/{number}")
def double(number: int):
    return {"result": number * 2}


@app.get("/wpm")
def words_per_minute(words: int, seconds: int):
    if seconds <= 0:
        raise HTTPException(status_code=400, detail="seconds must be greater than 0")
    return {"wpm": words / seconds * 60}


class TextRequest(BaseModel):
    text: str


@app.post("/analyze-text")
def analyze_text_endpoint(body: TextRequest):
    if not body.text.strip():
        raise HTTPException(status_code=400, detail="text cannot be empty")
    return analyze_text(body.text)

