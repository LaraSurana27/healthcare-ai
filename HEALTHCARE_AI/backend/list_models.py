import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

url = "https://generativelanguage.googleapis.com/v1beta/models"

response = requests.get(
    f"{url}?key={API_KEY}",
    timeout=30
)

print("STATUS:", response.status_code)
print("RESPONSE:", response.json())
