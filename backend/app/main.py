import uuid
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile




from pydantic import BaseModel

from app.services.text_analysis import analyze_text
from app.services.scoring import score_vocabulary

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
    result = analyze_text(body.text)
    result["vocabulary"] = score_vocabulary(result["type_token_ratio"], result["word_count"])
    return result

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {".wav", ".mp3", ".m4a", ".webm", ".ogg", ".mp4", ".aac"}


@app.post("/upload-audio")
async def upload_audio(file: UploadFile = File(...)):
    extension = Path(file.filename).suffix.lower()
    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail=f"Unsupported file type: {extension}")

    saved_name = f"{uuid.uuid4().hex}{extension}"
    saved_path = UPLOAD_DIR / saved_name

    content = await file.read()
    saved_path.write_bytes(content)

    return {
        "original_name": file.filename,
        "saved_as": saved_name,
        "size_kb": round(len(content) / 1024, 1),
    }