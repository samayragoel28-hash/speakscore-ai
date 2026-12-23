from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.text_analysis import analyze_text
from app.services.scoring import score_vocabulary

router = APIRouter()


class TextRequest(BaseModel):
    text: str


@router.post("/analyze-text")
def analyze_text_endpoint(body: TextRequest):
    if not body.text.strip():
        raise HTTPException(status_code=400, detail="text cannot be empty")
    result = analyze_text(body.text)
    result["vocabulary"] = score_vocabulary(result["type_token_ratio"], result["word_count"])
    return result