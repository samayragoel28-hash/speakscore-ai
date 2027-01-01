import re

# Filler words/phrases. "like" kabhi kabhi normal word hota hai ("I like tea"),
# isliye ye count approximate hai. Hum isko score me "confidence: medium" bolenge.
FILLERS = ["um", "uh", "er", "ah", "like", "you know", "i mean", "basically", "actually"]

STOPWORDS = {
    "the", "a", "an", "is", "are", "was", "were", "am", "be", "to", "of", "and",
    "in", "it", "that", "this", "i", "you", "he", "she", "we", "they", "for",
    "on", "with", "as", "at", "but", "so", "my", "me", "not", "do", "have",
}


def repeated_words(tokens: list[str], top_n: int = 3) -> list[dict]:
    """Sabse zyada repeat hue content words (stopwords aur fillers ke bina)."""
    skip = STOPWORDS | {"um", "uh", "umm", "like", "er", "ah", "hmm"}
    counts = {}
    for t in tokens:
        if t not in skip and len(t) > 2:
            counts[t] = counts.get(t, 0) + 1
    ranked = sorted(counts.items(), key=lambda kv: kv[1], reverse=True)
    return [{"word": w, "count": c} for w, c in ranked[:top_n] if c > 1]



def tokenize(text: str) -> list[str]:
    """Text ko lowercase words ki list me todta hai: "Hello, World!" -> ["hello", "world"]"""
    return re.findall(r"[a-z']+", text.lower())


FILLERS = [r"u+m+", r"u+h+", r"e+r+", r"a+h+", r"h+m+", "like", "you know", "i mean", "basically", "actually"]


def count_fillers(text: str) -> dict:
    lowered = text.lower()
    found = {}
    for filler in FILLERS:
        matches = re.findall(rf"\b{filler}\b", lowered)
        if matches:
            key = "um" if filler == r"u+m+" else "uh" if filler == r"u+h+" else filler
            found[key] = found.get(key, 0) + len(matches)
    return {"total": sum(found.values()), "breakdown": found}


def type_token_ratio(tokens: list[str]) -> float:
    """Vocabulary variety = unique words / total words. 1.0 = koi word repeat nahi hua.
    Note: lambe text me ye naturally kam hota hai, isliye short answers me hi compare karo."""
    if not tokens:
        return 0.0
    return len(set(tokens)) / len(tokens)

def mattr(tokens: list[str], window: int = 25) -> float:
    """Moving-Average TTR: har 'window' words ka TTR nikaal ke average leta hai.
    Text lamba ho ya chhota, score comparable rehta hai."""
    if len(tokens) < window:
        return type_token_ratio(tokens)  # bahut chhota text: normal TTR
    ratios = []
    for i in range(len(tokens) - window + 1):
        chunk = tokens[i:i + window]
        ratios.append(len(set(chunk)) / window)
    return sum(ratios) / len(ratios)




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
        "mattr": round(mattr(tokens), 2),
        "repeated_words": repeated_words(tokens),
    }
