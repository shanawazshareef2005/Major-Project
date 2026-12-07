"""Stub JSON API. Every endpoint returns sample data until real models are wired in."""
from flask import Blueprint, jsonify, request

from backend.services import (
    assistant,
    bird_detection,
    damage_detection,
    delay_prediction,
    maintenance,
)

api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.get("/health")
def health():
    return jsonify(status="ok", mode="prototype")


@api_bp.get("/alerts")
def alerts():
    return jsonify(alerts=[], note="TODO: aggregate alerts from all services")


@api_bp.post("/maintenance/predict-rul")
def predict_rul():
    return jsonify(maintenance.predict_rul(request.get_json(silent=True) or {}))


@api_bp.post("/bird/detect")
def bird_detect():
    return jsonify(bird_detection.detect(request.files.get("image")))


@api_bp.post("/damage/detect")
def damage_detect():
    return jsonify(damage_detection.detect(request.files.get("image")))


@api_bp.post("/delay/predict")
def delay_predict():
    return jsonify(delay_prediction.predict(request.get_json(silent=True) or {}))


@api_bp.post("/assistant/chat")
def assistant_chat():
    body = request.get_json(silent=True) or {}
    return jsonify(assistant.reply(body.get("message", "")))
