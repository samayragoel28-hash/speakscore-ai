import json

from google import genai

from app.config import GEMINI_API_KEY, GEMINI_MODEL

CATEGORIES = ["Preposition", "Tense", "Agreement", "Article", "Word choice", "Word order", "Other"]

_client = None


def get_client():
    global _client
    if _client is None:
        if not GEMINI_API_KEY:
            raise RuntimeError("GEMINI_API_KEY is missing. Check backend/.env")
        _client = genai.Client(api_key=GEMINI_API_KEY)
    return _client


def build_prompt(transcript: str, low_conf_words: list[str]) -> str:
    return f"""You are an English speaking coach. Below is an automatic transcript of a learner's spoken answer.

Find grammar and word-choice mistakes. Rules:
- This is SPOKEN English. Ignore punctuation, capitalisation and filler words (um, uh, like, you know, I mean). Fillers are NOT mistakes.
- These words had low recognition confidence: {low_conf_words}. If a mistake involves one of them, set "possible_transcription_error" to true.
- Only report real mistakes. If there are none, return an empty list.
- "original" must be the exact phrase from the transcript.
- "category" must be one of: {CATEGORIES}
- "explanation" must be one short sentence a learner can understand.

Return ONLY JSON in this exact shape, no other text:
{{"mistakes": [{{"original": "...", "correction": "...", "category": "...", "explanation": "...", "possible_transcription_error": false}}]}}

Transcript:
{transcript}"""


def check_grammar(transcript: str, low_conf_words: list[str] | None = None) -> dict:
    try:
        interaction = get_client().interactions.create(
            model=GEMINI_MODEL,
            input=build_prompt(transcript, low_conf_words or []),
            generation_config={"max_output_tokens": 2000, "thinking_level": "low"},
        )
    except Exception as e:
        raise RuntimeError(f"LLM API error: {str(e)[:200]}")

    step = interaction.steps[-1]
    raw = "".join(getattr(c, "text", "") for c in step.content).strip()
    raw = raw.removeprefix("```json").removeprefix("```").removesuffix("```").strip()

    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        raise RuntimeError("LLM did not return valid JSON: " + raw[:200])

    mistakes = [
        m for m in data.get("mistakes", [])
        if isinstance(m, dict) and "original" in m and "correction" in m
    ]
    return {"mistakes": mistakes}

