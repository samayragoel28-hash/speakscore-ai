# Scoring engine v1. Har score 0-100 hota hai aur saath me "evidence" (kaaran) deta hai.
# Ye IELTS-inspired PRACTICE score hai, official band nahi.
# Thresholds meri shuruaati guess hain. Day 28-29 me human ratings se compare karke tune karenge.


def lower_is_better(value: float, good: float, bad: float) -> float:
    """value <= good -> 100, value >= bad -> 0, beech me seedhi line."""
    if value <= good:
        return 100.0
    if value >= bad:
        return 0.0
    return 100.0 * (bad - value) / (bad - good)


def higher_is_better(value: float, bad: float, good: float) -> float:
    if value >= good:
        return 100.0
    if value <= bad:
        return 0.0
    return 100.0 * (value - bad) / (good - bad)


def range_score(value: float, low: float, high: float, floor: float, ceil: float) -> float:
    """low..high ke beech 100. Usse bahar jaate hi ghatta hai (floor/ceil pe 0)."""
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


def score_fluency(wpm: float, pause_count: int, duration_seconds: float, filler_count: int, word_count: int) -> dict:
    minutes = max(duration_seconds / 60, 0.1)
    pauses_per_min = pause_count / minutes
    fillers_per_100 = (filler_count / word_count * 100) if word_count else 0.0

    # Comfortable speaking pace roughly 110-160 words/min hota hai.
    pace = range_score(wpm, low=110, high=160, floor=60, ceil=220)
    pauses = lower_is_better(pauses_per_min, good=2, bad=8)
    fillers = lower_is_better(fillers_per_100, good=2, bad=10)

    # Weights: pace 50%, pauses 25%, fillers 25%
    score = 0.5 * pace + 0.25 * pauses + 0.25 * fillers

    return {
        "score": round(score),
        "evidence": [
            {"signal": "Speaking pace", "value": f"{wpm:.0f} wpm (comfortable: 110-160)", "verdict": verdict(pace)},
            {"signal": "Long pauses", "value": f"{pause_count} ({pauses_per_min:.1f} per min)", "verdict": verdict(pauses)},
            {"signal": "Filler words", "value": f"{filler_count} ({fillers_per_100:.1f} per 100 words)", "verdict": verdict(fillers)},
        ],
    }


def score_vocabulary(type_token_ratio: float, word_count: int) -> dict:
    variety = higher_is_better(type_token_ratio, bad=0.3, good=0.65)

    # Bahut chhota answer = kam evidence, isliye confidence low batao.
    confidence = "low" if word_count < 40 else "medium" if word_count < 100 else "high"

    return {
        "score": round(variety),
        "confidence": confidence,
        "evidence": [
            {"signal": "Vocabulary variety", "value": f"{type_token_ratio:.2f} (higher = more varied)", "verdict": verdict(variety)},
            {"signal": "Answer length", "value": f"{word_count} words", "verdict": "good" if word_count >= 60 else "okay"},
        ],
    }