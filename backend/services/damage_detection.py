"""Aircraft surface damage (dents, scratches) detection from images.

TODO (later phase):
- Load YOLO damage model from backend/models/damage_yolo.pt
- Return boxes, class, confidence and a severity score
"""


def detect(image_file) -> dict:
    return {"damages": [], "severity": None, "status": "stub"}
