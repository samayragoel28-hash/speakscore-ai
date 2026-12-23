import re

# Filler words/phrases. "like" kabhi kabhi normal word hota hai ("I like tea"),
# isliye ye count approximate hai. Hum isko score me "confidence: medium" bolenge.
FILLERS = ["um", "uh", "er", "ah", "like", "you know", "i mean", "basically", "actually"]


def tokenize(text: str) -> list[str]:
    """Text ko lowercase words ki list me todta hai: "Hello, World!" -> ["hello", "world"]"""
    return re.findall(r"[a-z']+", text.lower())


def count_fillers(text: str) -> dict:
    """Har filler kitni baar aaya. \\b = word boundary, taaki 'um' 'umbrella' me match na ho."""
    lowered = text.lower()
    found = {}
    for filler in FILLERS:
        n = len(re.findall(rf"\b{re.escape(filler)}\b", lowered))
        if n > 0:
            found[filler] = n
    return {"total": sum(found.values()), "breakdown": found}


def type_token_ratio(tokens: list[str]) -> float:
    """Vocabulary variety = unique words / total words. 1.0 = koi word repeat nahi hua.
    Note: lambe text me ye naturally kam hota hai, isliye short answers me hi compare karo."""
    if not tokens:
        return 0.0
    return len(set(tokens)) / len(tokens)


def average_sentence_length(text: str) -> float:
    sentences = [s for s in re.split(r"[.!?]+", text) if s.strip()]
    if not sentences:
        return 0.0
    return len(tokenize(text)) / len(sentences)


def analyze_text(text: str) -> dict:
    tokens = tokenize(text)
    fillers = count_fillers(text)
    return {
        "word_count": len(tokens),
        "unique_words": len(set(tokens)),
        "type_token_ratio": round(type_token_ratio(tokens), 2),
        "filler_count": fillers["total"],
        "fillers": fillers["breakdown"],
        "avg_sentence_length": round(average_sentence_length(text), 1),
    }
