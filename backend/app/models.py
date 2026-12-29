from typing import Literal
from pydantic import BaseModel, EmailStr, Field


class ChatTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(..., min_length=1, max_length=1500)


class ChatRequest(BaseModel):
    question: str = Field(..., min_length=2, max_length=500)
    history: list[ChatTurn] = Field(default_factory=list, max_length=10)


class SourceRef(BaseModel):
    title: str
    type: str
    route: str | None = None


class ChatResponse(BaseModel):
    answer: str
    sources: list[SourceRef] = Field(default_factory=list)
    suggested_follow_ups: list[str] = Field(default_factory=list)
    mode: Literal["llm", "retrieval-fallback"]


class ContactRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=3, max_length=150)
    message: str = Field(..., min_length=10, max_length=3000)
    website: str | None = Field(default="", max_length=200)  # honeypot


class ContactResponse(BaseModel):
    status: Literal["sent", "queued", "not_configured"]
    message: str
    reference_id: str | None = None
