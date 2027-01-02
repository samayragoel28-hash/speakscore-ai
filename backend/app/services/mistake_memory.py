from sqlalchemy import func
from sqlalchemy.orm import Session

from app.db.models import Assessment, Mistake


def top_categories(db: Session, limit: int = 5) -> list[dict]:
    """Sabse zyada baar hui galti ki categories."""
    rows = (
        db.query(Mistake.category, func.count(Mistake.id).label("times"))
        .group_by(Mistake.category)
        .order_by(func.count(Mistake.id).desc())
        .limit(limit)
        .all()
    )
    return [{"category": c, "times": n} for c, n in rows]


def examples_for(db: Session, category: str, limit: int = 3) -> list[dict]:
    """Ek category ki latest galtiyan, examples ke saath."""
    rows = (
        db.query(Mistake)
        .filter(Mistake.category == category)
        .order_by(Mistake.id.desc())
        .limit(limit)
        .all()
    )
    return [
        {"original": m.original, "correction": m.correction, "explanation": m.explanation}
        for m in rows
    ]


def recurring_patterns(db: Session, min_sessions: int = 2) -> list[dict]:
    """Wo categories jo kam se kam `min_sessions` alag recordings me aayi.
    Ek hi recording me 5 baar aana 'pattern' nahi, alag din baar baar aana pattern hai."""
    rows = (
        db.query(
            Mistake.category,
            func.count(Mistake.id).label("times"),
            func.count(func.distinct(Mistake.assessment_id)).label("sessions"),
        )
        .group_by(Mistake.category)
        .having(func.count(func.distinct(Mistake.assessment_id)) >= min_sessions)
        .order_by(func.count(Mistake.id).desc())
        .all()
    )
    return [
        {
            "category": c,
            "times": n,
            "sessions": s,
            "examples": examples_for(db, c),
        }
        for c, n, s in rows
    ]


def practice_suggestions(patterns: list[dict]) -> list[str]:
    tips = {
        "Preposition": "Practise prepositions after adjectives and verbs (interested in, depend on, good at).",
        "Tense": "Practise past vs present: say 3 sentences about yesterday, then 3 about today.",
        "Agreement": "Practise subject-verb agreement: he/she/it takes -s (it helps, she goes).",
        "Article": "Practise a/an/the: first mention uses a/an, known things use the.",
        "Word choice": "Note the correct word form (social vs socially) and write 3 sentences with it.",
        "Word order": "Practise question and statement word order with short sentences.",
    }
    return [tips.get(p["category"], f"Review your {p['category']} mistakes.") for p in patterns[:3]]

