import uuid
from pathlib import Path

from fastapi import APIRouter, File, HTTPException, UploadFile

router = APIRouter()

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_EXTENSIONS = {".wav", ".mp3", ".m4a", ".webm", ".ogg", ".mp4", ".aac"}


@router.post("/upload-audio")
async def upload_audio(file: UploadFile = File(...)):
    extension = Path(file.filename).suffix.lower()
    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail=f"Unsupported file type: {extension}")

    saved_name = f"{uuid.uuid4().hex}{extension}"
    content = await file.read()
    (UPLOAD_DIR / saved_name).write_bytes(content)

    return {
        "original_name": file.filename,
        "saved_as": saved_name,
        "size_kb": round(len(content) / 1024, 1),
    }