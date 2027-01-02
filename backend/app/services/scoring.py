# Scoring engine v1. Har score 0-100 hota hai aur saath me evidence (kaaran) deta hai.
# Ye IELTS-inspired PRACTICE score hai, official band nahi.
# Saare thresholds shuruaati andaze hain. Day 28-29 me human ratings se tune honge.



def lower_is_better(value: float, good: float, bad: float) -> float:
    """value <= good -> 100, value >= bad -> 0, beech me seedhi line."""
    if value <= good:
        return 100.0
    if value >= bad:
        return 0.0
    return 100.0 * (bad - value) / (bad - good)


def higher_is_better(value: float, bad: float, good: float) -> float:
    """value >= good -> 100, value <= bad -> 0, beech me seedhi line."""
    if value >= good:
        return 100.0
    if value <= bad:
        return 0.0
    return 100.0 * (value - bad) / (good - bad)


def range_score(value: float, low: float, high: float, floor: float, ceil: float) -> float:
    """low..high ke beech 100. Bahar jaate hi ghatta hai (floor/ceil pe 0)."""
    if low <= value <= high:
        return 100.0
    if value < low:
        return higher_is_better(value, floor, low)
    return lower_is_better(value, high, ceil)


def verdict(score: float) -> str:
    if score >= 75:
        return "good"
    if score >= 50:
        return "okay"
    return "needs work"


def confidence_from_duration(duration_seconds: float) -> str:
    """Chhoti clip = kam evidence."""
    if duration_seconds < 20:
        return "low"
    if duration_seconds < 45:
        return "medium"
    return "high"


def score_fluency(
    articulation_wpm: float,
    pause_count: int,
    duration_seconds: float,
    filler_count: int,
    word_count: int,
) -> dict:
    minutes = max(duration_seconds / 60, 0.1)
    pauses_per_min = pause_count / minutes
    fillers_per_100 = (filler_count / word_count * 100) if word_count else 0.0

    # Articulation rate (sirf bolte waqt ki speed): comfortable ~110-160 wpm.
    pace = range_score(articulation_wpm, low=110, high=160, floor=60, ceil=220)
    pauses = lower_is_better(pauses_per_min, good=2, bad=8)
    fillers = lower_is_better(fillers_per_100, good=2, bad=10)

    # Weights: pace 50%, pauses 25%, fillers 25%
    score = 0.5 * pace + 0.25 * pauses + 0.25 * fillers

    return {
        "score": round(score),
        "confidence": confidence_from_duration(duration_seconds),
        "evidence": [
            {
                "signal": "Speaking pace (articulation rate)",
                "value": f"{articulation_wpm:.0f} wpm (comfortable: 110-160)",
                "verdict": verdict(pace),
            },
            {
                "signal": "Long pauses",
                "value": f"{pause_count} ({pauses_per_min:.1f} per min)",
                "verdict": verdict(pauses),
            },
            {
                "signal": "Filler words",
                "value": f"{filler_count} ({fillers_per_100:.1f} per 100 words)",
                "verdict": verdict(fillers),
                "note": "Detected with a prompted Whisper model; some um/uh may be missed or added, and 'like' can be a normal word.",
            },
        ],
    }


def score_vocabulary(mattr: float, word_count: int) -> dict:
    # MATTR (25-word window) length ka asar kam leta hai, isliye plain TTR se fair hai.
    variety = higher_is_better(mattr, bad=0.55, good=0.85)

    confidence = "low" if word_count < 40 else "medium" if word_count < 100 else "high"

    return {
        "score": round(variety),
        "confidence": confidence,
        "evidence": [
            {
                "signal": "Vocabulary variety (MATTR)",
                "value": f"{mattr:.2f} (higher = more varied)",
                "verdict": verdict(variety),
            },
            {
                "signal": "Answer length",
                "value": f"{word_count} words",
                "verdict": "good" if word_count >= 60 else "okay",
            },
        ],
    }


def score_overall(fluency: dict, vocabulary: dict, grammar: dict | None = None) -> dict:
    if grammar is None:
        score = 0.6 * fluency["score"] + 0.4 * vocabulary["score"]
        based_on, missing = ["fluency", "vocabulary"], ["grammar", "pronunciation"]
    else:
        score = 0.4 * fluency["score"] + 0.25 * vocabulary["score"] + 0.35 * grammar["score"]
        based_on, missing = ["fluency", "vocabulary", "grammar"], ["pronunciation"]

    return {
        "score": round(score),
        "label": "IELTS-inspired practice score (not an official IELTS band)",
        "based_on": based_on,
        "missing": missing,
    }

def score_grammar(mistake_count: int, word_count: int) -> dict:
    """Mistakes per 100 words. Kam = behtar."""
    per_100 = (mistake_count / word_count * 100) if word_count else 0.0
    score = lower_is_better(per_100, good=2, bad=15)
    confidence = "low" if word_count < 40 else "medium" if word_count < 100 else "high"

    return {
        "score": round(score),
        "confidence": confidence,
        "evidence": [
            {
                "signal": "Grammar mistakes",
                "value": f"{mistake_count} ({per_100:.1f} per 100 words)",
                "verdict": verdict(score),
                "note": "Found by an LLM on an automatic transcript; it can miss or over-report mistakes.",
            }
        ],
    }
