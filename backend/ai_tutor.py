import os
import google.generativeai as genai
from dotenv import load_dotenv

# Load .env FIRST
load_dotenv(dotenv_path=".env")

API_KEY = os.getenv("GOOGLE_API_KEY")

print("API KEY Loaded:", bool(API_KEY))

if not API_KEY:
    raise ValueError(
        "GOOGLE_API_KEY not found in .env"
    )

genai.configure(api_key=API_KEY)

models = genai.list_models()

for m in models:
    print(m.name, m.supported_generation_methods)

# Create Gemini model
model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

async def explain_step(
    algorithm,
    step
):
    prompt = f"""
You are a DSA tutor.

Algorithm:
{algorithm}

Current step:
{step}

Explain what is happening in this step.

Keep it:
- simple
- beginner friendly
- 1-2 short sentences


"""

    try:
        response = model.generate_content(
            prompt
        )

        return response.text

    except Exception as e:
        print(
            "AI Tutor Error:",
            e
        )

        return (
            "Unable to generate explanation."
        )