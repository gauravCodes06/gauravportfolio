import time
from collections import defaultdict, deque
from fastapi import FastAPI, HTTPException, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from .ai_service import generate_assistant_response
from .config import (
    CONTACT_WEBHOOK_URL,
    CORS_ORIGINS,
    GEMINI_API_KEY,
    OPENAI_API_KEY,
    SMTP_HOST,
)
from .contact_service import process_contact_submission
from .models import ChatRequest, ChatResponse, ContactRequest, ContactResponse

app = FastAPI(
    title="Gaurav Mali Portfolio API",
    version="1.0.0",
    description="Backend API for Ask Gaurav AI recruiter assistant and validated contact form.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

# Simple in-memory sliding-window rate limiter per client IP
_RATE_BUCKETS: dict[str, deque[float]] = defaultdict(deque)


def _check_rate_limit(key: str, limit: int, window_seconds: int = 60) -> None:
    now = time.monotonic()
    bucket = _RATE_BUCKETS[key]
    while bucket and now - bucket[0] > window_seconds:
        bucket.popleft()
    if len(bucket) >= limit:
        raise HTTPException(
            status_code=429,
            detail="Too many requests. Please wait a minute and try again.",
        )
    bucket.append(now)


@app.middleware("http")
async def add_security_headers(request: Request, call_next) -> Response:
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


@app.get("/api/health")
async def health_check() -> dict:
    return {
        "status": "ok",
        "llm_configured": bool(GEMINI_API_KEY or OPENAI_API_KEY),
        "contact_delivery_configured": bool(CONTACT_WEBHOOK_URL or SMTP_HOST),
    }


@app.post("/api/assistant/chat", response_model=ChatResponse)
async def assistant_chat(request: Request, payload: ChatRequest) -> ChatResponse:
    client_ip = request.client.host if request.client else "unknown"
    _check_rate_limit(f"ai:{client_ip}", limit=20, window_seconds=60)
    return await generate_assistant_response(payload.question, payload.history)


@app.post("/api/contact", response_model=ContactResponse)
async def contact_submit(request: Request, payload: ContactRequest) -> ContactResponse:
    client_ip = request.client.host if request.client else "unknown"
    _check_rate_limit(f"contact:{client_ip}", limit=5, window_seconds=60)
    return await process_contact_submission(payload)
