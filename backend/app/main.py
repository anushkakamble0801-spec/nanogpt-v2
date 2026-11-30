
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.model_service import GPTModelService

app = FastAPI(
    title="NanoGPT API",
    description="API for Shakespeare-style text generation",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the GPT model once when the application starts
gpt_service = GPTModelService()
class GenerateRequest(BaseModel):
    prompt: str = Field(default="", max_length=128)
    max_new_tokens: int = Field(default=200, ge=1, le=500)
    temperature: float = Field(default=0.8, gt=0, le=2)
    top_k: int = Field(default=10, ge=1, le=65)


@app.get("/")
def home():
    return {
        "message": "Welcome to NanoGPT API"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "NanoGPT-v2",
        "device": gpt_service.device
    }
@app.post("/generate")
def generate_text(request: GenerateRequest):

    generated_text = gpt_service.generate(
        prompt=request.prompt,
        max_new_tokens=request.max_new_tokens,
        temperature=request.temperature,
        top_k=request.top_k
    )

    return {
        "prompt": request.prompt,
        "generated_text": generated_text,
        "model": "NanoGPT-v2"
    }