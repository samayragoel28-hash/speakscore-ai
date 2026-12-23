import requests

word = "pronunciation"
url = f"https://api.dictionaryapi.dev/api/v2/entries/en/{word}"

response = requests.get(url)

print("Status code:", response.status_code)

if response.status_code == 200:
    data = response.json()
    meaning = data[0]["meanings"][0]["definitions"][0]["definition"]
    print(f"{word}: {meaning}")
else:
    print("Word not found or API error")