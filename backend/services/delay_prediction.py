"""Flight delay prediction from historical flight + weather features.

TODO (later phase):
- Load XGBoost classifier/regressor from backend/models/delay_xgb.pkl
- Features: airline, route, hour, day of week, weather, congestion
"""


def predict(payload: dict) -> dict:
    return {"delay_probability": None, "expected_delay_min": None, "status": "stub"}
