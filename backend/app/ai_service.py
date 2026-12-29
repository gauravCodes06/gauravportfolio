import httpx
from .config import GEMINI_API_KEY, GEMINI_MODEL, OPENAI_API_KEY, OPENAI_MODEL
from .models import ChatResponse, ChatTurn, SourceRef
from .retrieval import retrieve_relevant_docs

SYSTEM_INSTRUCTION = """You are Ask Gaurav AI, the recruiter assistant on Gaurav Mali's developer portfolio.
STRICT RULES:
1. Answer ONLY using the verified portfolio context provided below.
2. Never fabricate personal information, skills, job titles, dates, metrics, GitHub links, or achievements.
3. Never claim unfinished/concept/prototype features are completed or deployed.
4. Keep verification qualifiers intact (e.g., "subject to verification", "as reported", "Concept").
5. If the context does not contain verified information to answer the question, respond:
   "I don't have verified information about that yet."
6. Be concise, clear, and helpful for recruiters and hiring managers."""

DEFAULT_FOLLOW_UPS = [
    "What are Gaurav's strongest projects?",
    "What are his hackathon achievements?",
    "Explain Farm2Value.",
    "How can I contact him?",
]


def _pick_follow_ups(matched_ids: set[str]) -> list[str]:
    suggestions: list[str] = []
    if "project-notevault" not in matched_ids:
        suggestions.append("What is NoteVault?")
    if "project-farm2value" not in matched_ids:
        suggestions.append("Explain Farm2Value.")
    if "project-placewell" not in matched_ids:
        suggestions.append("Does he have Android development experience?")
    if "achievements" not in matched_ids:
        suggestions.append("What are his hackathon achievements?")
    if "contact" not in matched_ids:
        suggestions.append("How can I contact him?")
    return suggestions[:3] or DEFAULT_FOLLOW_UPS[:3]


def _build_fallback_answer(question: str, docs: list[dict]) -> str:
    q_lower = question.lower()
    if any(word in q_lower for word in ["strongest", "best projects", "top projects"]):
        return (
            "Based on the verified portfolio data, Gaurav's featured projects span several domains:\n"
            "• NoteVault / NoteMind AI (EdTech / RAG, Prototype) — handwritten-PDF study assistant with reported 2nd rank at APCOER (subject to verification).\n"
            "• AI Attention Tracking (AI / ML, Prototype) — Finalist at D.Y. Patil Pimpri Hackathon.\n"
            "• FinGenius (FinTech / Full-Stack, In Development) — personal finance dashboard with CSV import/export.\n"
            "• PlaceWell (Android, Prototype) — multi-role household services app in Java, Firebase & Google Maps API.\n"
            "• Farm2Value (Agritech / AI, Concept) — 4-module platform covering AgroShare, Crop Profit Advisor, Direct Marketplace, and Farmer Dashboard."
        )

    if not docs:
        return "I don't have verified information about that yet. You can ask about Gaurav's projects (NoteVault, AI Attention Tracking, FinGenius, PlaceWell, Farm2Value), candidate skills, hackathon achievements, education, or how to contact him."

    # Concatenate the top matched verified entries clearly
    parts = [doc["content"] for doc in docs[:2]]
    return "\n\n".join(parts)


async def _call_gemini(prompt: str) -> str | None:
    if not GEMINI_API_KEY:
        return None
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent"
    payload = {
        "system_instruction": {"parts": [{"text": SYSTEM_INSTRUCTION}]},
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.2, "maxOutputTokens": 450},
    }
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            res = await client.post(url, params={"key": GEMINI_API_KEY}, json=payload)
            if res.status_code != 200:
                return None
            data = res.json()
            text = (
                data.get("candidates", [{}])[0]
                .get("content", {})
                .get("parts", [{}])[0]
                .get("text")
            )
            return text.strip() if isinstance(text, str) and text.strip() else None
    except Exception:
        return None


async def _call_openai(prompt: str) -> str | None:
    if not OPENAI_API_KEY:
        return None
    url = "https://api.openai.com/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {OPENAI_API_KEY}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": OPENAI_MODEL,
        "temperature": 0.2,
        "max_tokens": 450,
        "messages": [
            {"role": "system", "content": SYSTEM_INSTRUCTION},
            {"role": "user", "content": prompt},
        ],
    }
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            res = await client.post(url, headers=headers, json=payload)
            if res.status_code != 200:
                return None
            data = res.json()
            text = data.get("choices", [{}])[0].get("message", {}).get("content")
            return text.strip() if isinstance(text, str) and text.strip() else None
    except Exception:
        return None


async def generate_assistant_response(
    question: str, history: list[ChatTurn]
) -> ChatResponse:
    docs = retrieve_relevant_docs(question, top_k=3)
    sources = [
        SourceRef(title=d["title"], type=d["type"], route=d.get("route"))
        for d in docs
    ]
    matched_ids = {d["id"] for d in docs}
    follow_ups = _pick_follow_ups(matched_ids)

    context_block = (
        "\n\n".join(f"[{d['title']}]\n{d['content']}" for d in docs)
        if docs
        else "No matching verified portfolio entry was found."
    )
    history_block = "\n".join(
        f"{turn.role.upper()}: {turn.content}" for turn in history[-4:]
    )
    prompt = (
        f"VERIFIED PORTFOLIO CONTEXT:\n{context_block}\n\n"
        f"RECENT CONVERSATION:\n{history_block or '(none)'}\n\n"
        f"RECRUITER QUESTION: {question}"
    )

    llm_answer = await _call_gemini(prompt)
    if llm_answer is None:
        llm_answer = await _call_openai(prompt)

    if llm_answer:
        return ChatResponse(
            answer=llm_answer,
            sources=sources,
            suggested_follow_ups=follow_ups,
            mode="llm",
        )

    fallback_answer = _build_fallback_answer(question, docs)
    return ChatResponse(
        answer=fallback_answer,
        sources=sources,
        suggested_follow_ups=follow_ups,
        mode="retrieval-fallback",
    )
