import os
from typing import Any

from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import ChatGoogleGenerativeAI

_FAILED_API_KEYS: set[str] = set()


def invoke_llm(prompt: ChatPromptTemplate, inputs: dict[str, Any], *, temperature: float = 0.0) -> str:
    """Invoke Gemini lazily with fail-fast caching on missing or rejected API keys."""
    api_key = os.getenv("GOOGLE_API_KEY", "").strip()
    if not api_key or api_key in _FAILED_API_KEYS:
        raise RuntimeError("GOOGLE_API_KEY is missing or disabled.")

    model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
    llm = ChatGoogleGenerativeAI(
        model=model,
        temperature=temperature,
        max_retries=1,
        timeout=15,
    )
    try:
        result = (prompt | llm).invoke(inputs)
        return str(result.content)
    except Exception as exc:
        msg = str(exc)
        if "403" in msg or "401" in msg or "PERMISSION_DENIED" in msg or "API_KEY_INVALID" in msg:
            _FAILED_API_KEYS.add(api_key)
        raise
