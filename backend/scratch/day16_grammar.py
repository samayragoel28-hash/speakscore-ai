from app.services.grammar import check_grammar

transcript = (
    "They was learning Java. You is very cute. "
    "I am very interested to learning English because it help me in my career. "
    "Um, I think, uh, social media is very useful."
)

result = check_grammar(transcript, low_conf_words=["was", "You"])
for m in result["mistakes"]:
    print(m)
    