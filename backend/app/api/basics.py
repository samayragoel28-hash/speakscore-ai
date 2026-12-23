from fastapi import APIRouter, HTTPException

router = APIRouter()


@router.get("/health")
def health_check():
    return {"status": "ok", "app": "SpeakScore AI"}


@router.get("/greet/{name}")
def greet(name: str):
    return {"message": f"Hello {name}, ready to practice speaking?"}


@router.get("/double/{number}")
def double(number: int):
    return {"result": number * 2}


@router.get("/wpm")
def words_per_minute(words: int, seconds: int):
    if seconds <= 0:
        raise HTTPException(status_code=400, detail="seconds must be greater than 0")
    return {"wpm": words / seconds * 60}