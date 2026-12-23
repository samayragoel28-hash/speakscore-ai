from fastapi import FastAPI

from app.api import assessments, basics, text

app = FastAPI(title="SpeakScore AI")

app.include_router(basics.router)
app.include_router(text.router)
app.include_router(assessments.router)