import os
from pathlib import Path
from dotenv import load_dotenv

from fastapi import FastAPI
from pydantic import BaseModel
from src.agents.zapp_agent import generate_zapp_ir

# Load environment variables from .env
env_path = Path(__file__).parent.parent / ".env"
load_dotenv(env_path)

app = FastAPI()

class Prompt(BaseModel):
    prompt: str

@app.post("/generate")
def generate(data: Prompt):

    zapp_ir = generate_zapp_ir(data.prompt)

    return {
        "success": True,
        "zappIR": zapp_ir
    }