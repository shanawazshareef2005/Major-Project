"""LLM alert assistant: explains alerts and answers questions using other models' outputs.

TODO (later phase):
- Read API key from env var LLM_API_KEY (set in Render dashboard, never commit it)
- Build prompt from current alerts + model outputs, call the LLM
"""


def reply(message: str) -> dict:
    return {"reply": "Assistant backend not connected yet (prototype).", "status": "stub"}
