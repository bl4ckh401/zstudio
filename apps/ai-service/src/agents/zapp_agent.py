import json
from src.core.gemini_client import call_gemini
from src.core.prompt_builder import build_schema_hint
from src.schemas.zapp_ir import ZAppIR

def generate_zapp_ir(prompt: str):

    schema_hint = build_schema_hint()

    raw = call_gemini(prompt, schema_hint)

    # 🧠 parse safely
    try:
        data = json.loads(raw)
    except Exception:
        raise Exception(f"Invalid JSON from Gemini: {raw}")

    # 🧬 validate via Pydantic
    zapp = ZAppIR(**data)

    return zapp.dict()