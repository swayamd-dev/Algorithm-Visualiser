import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

models = genai.list_models()

for m in models:
    print(m.name, m.supported_generation_methods)

model = genai.GenerativeModel("models/gemini-2.0-flash")

async def explain_step(algorithm, step):
    prompt = f"""
    You are a DSA tutor.

    Algorithm:
    {algorithm}

    Current step:
    {step}

    Explain this step simply in 1-2 sentences.
    """

    try:
        response = model.generate_content(prompt)
        return response.text

    except Exception as e:
        print("AI Tutor Error:", e)
        return f"Unable to generate explanation: {str(e)}"