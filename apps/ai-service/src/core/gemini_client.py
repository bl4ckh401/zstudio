import os
import google.generativeai as genai

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")

def call_gemini(prompt: str, schema_hint: str):
    system_prompt = f"""
You are ZStudio AI, a compiler that converts natural language into STRICT JSON.

You must output ONLY valid JSON matching this schema:
{schema_hint}

Rules:
- No explanations
- No markdown
- No extra keys
- No code generation
- Only structured JSON output
"""

    response = model.generate_content([
        system_prompt,
        prompt
    ])

    return response.text