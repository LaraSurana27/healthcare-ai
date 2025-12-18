# utils/llm_utils.py

import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

API_KEY = os.getenv("GROQ_API_KEY")
if not API_KEY:
    raise RuntimeError("❌ GROQ_API_KEY not found in environment")

client = Groq(api_key=API_KEY)

MODEL_NAME = "llama-3.1-8b-instant"


def load_model():
    # Groq is serverless → no warm-up needed
    print("✔ Groq LLM ready (no warm-up required)")


def generate_text(prompt, max_new_tokens=700):
    try:
        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are HealthAI, a careful and helpful healthcare assistant. "
                        "Always follow medical safety rules and provide structured responses."
                    )
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.4,
            max_tokens=max_new_tokens,
        )

        return response.choices[0].message.content.strip()

    except Exception as e:
        print("❌ Groq LLM Error:", repr(e))
        return (
            "I'm having temporary trouble responding right now. "
            "Please try again in a moment."
        )
