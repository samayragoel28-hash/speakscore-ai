import requests

r = requests.get("http://127.0.0.1:8000/wpm", params={"words": 150, "seconds": 60})
print(r.status_code, r.json())