"""Bird strike detection on runway images/video with YOLO + SAHI sliced inference.

TODO (later phase):
- Load YOLOv8 weights from backend/models/bird_yolo.pt
- Use SAHI get_sliced_prediction for small/distant birds
- Map detections to runway zones and compute risk level
"""


def detect(image_file) -> dict:
    return {"detections": [], "risk_level": None, "status": "stub"}
