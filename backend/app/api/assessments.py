import uuid
import time
import json

from fastapi import Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import Assessment, Mistake

from app.services.text_analysis import analyze_text
from app.services.audio_features import analyze_pauses
from app.services.fluency_features import compute_rates
from pathlib import Path

from fastapi import APIRouter, File, HTTPException, UploadFile

from collections import Counter

from app.services.grammar import check_grammar
from app.services.scoring import score_fluency, score_grammar, score_overall, score_vocabulary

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
def create_assessment(file: UploadFile = File(...), db: Session = Depends(get_db)):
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

    t0 = time.perf_counter()
    result = transcribe_wav(wav_path)
    print(f"Whisper: {time.perf_counter() - t0:.1f}s")

    t0 = time.perf_counter()
    g = check_grammar(result["text"], low_conf)
    print(f"Grammar LLM: {time.perf_counter() - t0:.1f}s")
    
    vocabulary = score_vocabulary(text_stats["mattr"], text_stats["word_count"])
    grammar_info = {"available": False}
    grammar_score = None

    try:
        g = check_grammar(result["text"], low_conf)
        categories = Counter(m.get("category", "Other") for m in g["mistakes"])
        grammar_info = {
            "available": True,
            "mistake_count": len(g["mistakes"]),
            "by_category": dict(categories),
            "mistakes": g["mistakes"],
        }
        grammar_score = score_grammar(len(g["mistakes"]), text_stats["word_count"])
    except RuntimeError as e:
        grammar_info = {"available": False, "error": str(e)}

    overall = score_overall(fluency, vocabulary, grammar_score)

    response = {
        "original_name": file.filename,
        "transcript": result["text"],
        "duration_seconds": result["duration_seconds"],
        "word_count": len(result["words"]),
        "low_confidence_words": low_conf,
        "pauses": pauses,
        "rates": rates,
        "text_stats": text_stats,
        "grammar": grammar_info,
        "scores": {
            "overall": overall,
            "fluency": fluency,
            "vocabulary": vocabulary,
            "grammar": grammar_score,
        },
        "words": result["words"],
    }

    record = Assessment(
        original_name=file.filename,
        transcript=result["text"],
        duration_seconds=result["duration_seconds"],
        overall_score=overall["score"],
        fluency_score=fluency["score"],
        vocabulary_score=vocabulary["score"],
        grammar_score=grammar_score["score"] if grammar_score else None,
        full_result_json=json.dumps(response),
    )
    for m in grammar_info.get("mistakes", []):
        record.mistakes.append(Mistake(
            category=m.get("category", "Other"),
            original=m.get("original", ""),
            correction=m.get("correction", ""),
            explanation=m.get("explanation", ""),
        ))
    db.add(record)
    db.commit()
    db.refresh(record)

    response["id"] = record.id
    return response


    


        

   

   