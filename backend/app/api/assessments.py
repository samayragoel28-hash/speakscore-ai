import uuid
from app.services.text_analysis import analyze_text
from app.services.audio_features import analyze_pauses
from app.services.fluency_features import compute_rates
from pathlib import Path

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.services.scoring import score_fluency, score_overall, score_vocabulary

from app.services.audio_conversion import convert_to_wav
from app.services.transcription import transcribe_wav

router = APIRouter()

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {".wav", ".mp3", ".m4a", ".webm", ".ogg", ".mp4", ".aac"}


def save_upload(file: UploadFile) -> Path:
    extension = Path(file.filename).suffix.lower()
    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail=f"Unsupported file type: {extension}")

    saved_path = UPLOAD_DIR / f"{uuid.uuid4().hex}{extension}"
    saved_path.write_bytes(file.file.read())
    return saved_path


@router.post("/upload-audio")
def upload_audio(file: UploadFile = File(...)):
    saved_path = save_upload(file)
    return {
        "original_name": file.filename,
        "saved_as": saved_path.name,
        "size_kb": round(saved_path.stat().st_size / 1024, 1),
    }


@router.post("/assessments")
def create_assessment(file: UploadFile = File(...)):
    saved_path = save_upload(file)

    try:
        wav_path = convert_to_wav(saved_path)
    except RuntimeError as e:
        raise HTTPException(status_code=422, detail=str(e))

    result = transcribe_wav(wav_path)
    low_conf = [w["word"] for w in result["words"] if w["prob"] < 0.4]
    pauses = analyze_pauses(str(wav_path))
    rates = compute_rates(result["words"], pauses["speech_seconds"])
    text_stats = analyze_text(result["text"])
    fluency = score_fluency(
        articulation_wpm=rates["articulation_rate_wpm"],
        pause_count=pauses["pause_count"],
        duration_seconds=pauses["duration_seconds"],
        filler_count=text_stats["filler_count"],
        word_count=text_stats["word_count"],
    )
    vocabulary = score_vocabulary(text_stats["mattr"], text_stats["word_count"])
    overall = score_overall(fluency, vocabulary)
    return {
        "original_name": file.filename,
        "transcript": result["text"],
        "duration_seconds": result["duration_seconds"],
        "word_count": len(result["words"]),
        "low_confidence_words": low_conf,
        "pauses": pauses,
        "rates": rates,
         "text_stats": text_stats,
         "scores": {
            "overall": overall,
            "fluency": fluency,
            "vocabulary": vocabulary,
        },
        "words": result["words"],
    }


        

   

   