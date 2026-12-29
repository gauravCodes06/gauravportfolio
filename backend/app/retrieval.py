import json
import re
from typing import Any
from .config import KB_PATH

STOP_WORDS = {
    "the", "is", "are", "a", "an", "of", "to", "in", "for", "on", "with", "at",
    "by", "from", "about", "what", "who", "how", "does", "do", "did", "his",
    "her", "he", "she", "they", "their", "tell", "me", "explain", "can", "you",
    "gaurav", "mali", "have", "has", "any", "and", "or",
}

_KB_CACHE: list[dict[str, Any]] | None = None


def load_knowledge_base() -> list[dict[str, Any]]:
    global _KB_CACHE
    if _KB_CACHE is None:
        with KB_PATH.open("r", encoding="utf-8") as f:
            _KB_CACHE = json.load(f)
    return _KB_CACHE


def _tokenize(text: str) -> list[str]:
    return [
        t for t in re.findall(r"[a-z0-9+]+", text.lower())
        if len(t) > 1 and t not in STOP_WORDS
    ]


def retrieve_relevant_docs(query: str, top_k: int = 3) -> list[dict[str, Any]]:
    kb = load_knowledge_base()
    q_lower = query.lower()
    tokens = _tokenize(query)

    scored: list[tuple[float, dict[str, Any]]] = []
    for doc in kb:
        score = 0.0
        title_l = doc.get("title", "").lower()
        content_l = doc.get("content", "").lower()
        tags = [t.lower() for t in doc.get("tags", [])]

        for tag in tags:
            if tag in STOP_WORDS:
                continue
            if " " in tag and tag in q_lower:
                score += 4.5

        for tok in tokens:
            if tok in title_l:
                score += 3.5
            if tok in tags:
                score += 3.0
            if tok in content_l:
                score += 1.0

        if score > 0:
            scored.append((score, doc))

    scored.sort(key=lambda pair: pair[0], reverse=True)
    return [doc for _, doc in scored[:top_k]]
