from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import Assessment

from app.services.mistake_memory import practice_suggestions, recurring_patterns, top_categories

router = APIRouter()


@router.get("/assessments")
def list_assessments(db: Session = Depends(get_db)):
    rows = db.query(Assessment).order_by(Assessment.created_at.desc()).all()
    return [
        {
            "id": r.id,
            "created_at": r.created_at,
            "original_name": r.original_name,
            "duration_seconds": r.duration_seconds,
            "overall": r.overall_score,
            "fluency": r.fluency_score,
            "vocabulary": r.vocabulary_score,
            "grammar": r.grammar_score,
        }
        for r in rows
    ]


@router.get("/assessments/{assessment_id}")
def get_assessment(assessment_id: int, db: Session = Depends(get_db)):
    record = db.get(Assessment, assessment_id)
    if record is None:
        raise HTTPException(status_code=404, detail="Assessment not found")
    result = record.full_result()
    result["id"] = record.id
    return result

@router.get("/mistake-memory")
def mistake_memory(db: Session = Depends(get_db)):
    total_sessions = db.query(Assessment).count()
    patterns = recurring_patterns(db)
    return {
        "total_sessions": total_sessions,
        "top_categories": top_categories(db),
        "recurring_patterns": patterns,
        "practice_suggestions": practice_suggestions(patterns),
        "note": "A pattern needs the same category in at least 2 different recordings.",
    }