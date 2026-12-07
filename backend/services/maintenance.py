"""Predictive maintenance: Remaining Useful Life (RUL) from NASA C-MAPSS sensor data.

TODO (later phase):
- Load trained model from backend/models/rul_model.pkl (XGBoost / LSTM)
- Preprocess: select informative sensors, min-max scale, rolling window features
"""


def predict_rul(payload: dict) -> dict:
    engine_id = payload.get("engine_id", 1)
    return {"engine_id": engine_id, "rul_cycles": None, "status": "stub"}
