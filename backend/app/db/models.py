import json
from datetime import datetime, timezone

from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.db.database import Base


class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    original_name = Column(String)
    transcript = Column(Text)
    duration_seconds = Column(Float)
    overall_score = Column(Integer)
    fluency_score = Column(Integer)
    vocabulary_score = Column(Integer)
    grammar_score = Column(Integer, nullable=True)  # LLM fail ho to None
    full_result_json = Column(Text)  # poora response, baad me dikhane ke liye

    mistakes = relationship("Mistake", back_populates="assessment", cascade="all, delete-orphan")

    def full_result(self) -> dict:
        return json.loads(self.full_result_json)


class Mistake(Base):
    __tablename__ = "mistakes"

    id = Column(Integer, primary_key=True, index=True)
    assessment_id = Column(Integer, ForeignKey("assessments.id"), index=True)
    category = Column(String, index=True)
    original = Column(Text)
    correction = Column(Text)
    explanation = Column(Text)

    assessment = relationship("Assessment", back_populates="mistakes")
    