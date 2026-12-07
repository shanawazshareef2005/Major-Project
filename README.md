# RGIA Safety Ops — AI-Powered Aviation Safety & Airport Operations Intelligence

Prototype web app for Rajiv Gandhi International Airport (Hyderabad) that brings together:

1. **Predictive maintenance**: engine Remaining Useful Life from NASA C-MAPSS sensor data
2. **Bird strike detection**: YOLO + SAHI on runway camera frames
3. **Aircraft damage detection**: dents, scratches and missing rivets from images
4. **Flight delay prediction**: XGBoost on historical flight and weather data
5. **AI ops assistant**: an LLM that explains alerts in plain language

> Prototype built on public datasets and simulated scenarios. It has no access to RGIA's internal systems or CCTV.

## Run locally
```
python -m venv venv
venv\Scripts\activate            # Windows  (source venv/bin/activate on macOS/Linux)
pip install -r requirements.txt
python app.py                    # http://localhost:5000
```

## Deploy on Render
Push to GitHub, then in Render choose **New → Blueprint** and select this repo. `render.yaml` sets it up.
To set it up by hand, create a Web Service with build command `pip install -r requirements.txt` and start command `gunicorn app:app`.

## Project layout
- `app.py`: Flask entry point and page routes
- `backend/api/routes.py`: `/api/*` stub endpoints
- `backend/services/`: one module per AI feature (stubs for now)
- `templates/`: Jinja pages · `static/`: CSS, JS and simulated data
- `plan1.md`: full build plan · `project-notes/`: session summaries
