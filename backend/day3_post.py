import requests

payload = {"text": "I am very interested to learning English because it help me in my career. Basically I want to improve, you know, my speaking."}

r = requests.post("http://127.0.0.1:8000/analyze-text", json=payload)

print(r.status_code)
print(r.json())

