from fastapi import FastAPI
from app.api import assessments, basics, text, users


from app.db import models  # noqa: F401
from app.db.database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(title="SpeakScore AI")

app.include_router(basics.router)
app.include_router(text.router)
app.include_router(assessments.router)

app.include_router(users.router)
