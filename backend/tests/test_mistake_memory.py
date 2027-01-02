from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.db.database import Base
from app.db.models import Assessment, Mistake
from app.services.mistake_memory import recurring_patterns, top_categories


def make_db():
    engine = create_engine("sqlite:///:memory:")
    Base.metadata.create_all(engine)
    return sessionmaker(bind=engine)()


def add(db, categories):
    a = Assessment(original_name="x", transcript="", duration_seconds=1.0,
                   overall_score=0, fluency_score=0, vocabulary_score=0, full_result_json="{}")
    for c in categories:
        a.mistakes.append(Mistake(category=c, original="o", correction="c", explanation="e"))
    db.add(a)
    db.commit()


def test_top_categories_counts():
    db = make_db()
    add(db, ["Tense", "Tense", "Article"])
    assert top_categories(db)[0] == {"category": "Tense", "times": 2}


def test_one_session_is_not_a_pattern():
    db = make_db()
    add(db, ["Tense", "Tense", "Tense"])
    assert recurring_patterns(db) == []


def test_two_sessions_make_a_pattern():
    db = make_db()
    add(db, ["Tense"])
    add(db, ["Tense", "Article"])
    patterns = recurring_patterns(db)
    assert len(patterns) == 1 and patterns[0]["category"] == "Tense"