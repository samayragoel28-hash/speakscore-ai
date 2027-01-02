from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import Assessment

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