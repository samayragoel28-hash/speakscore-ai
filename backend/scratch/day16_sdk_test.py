from google import genai

from app.config import GEMINI_API_KEY, GEMINI_MODEL

client = genai.Client(api_key=GEMINI_API_KEY)

interaction = client.interactions.create(
    model=GEMINI_MODEL,
    input='Reply with only this JSON: {"ok": true}',
    generation_config={"max_output_tokens": 200, "thinking_level": "low"},
)

step = interaction.steps[-1]
print(type(step))
print(step)

