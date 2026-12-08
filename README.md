# AI-Assisted Runway Hazard Detection System

Student academic prototype with Hyderabad Rajiv Gandhi International Airport (RGIA) as the study context.

## Main problem and scope
The project explores how computer vision could flag potential runway hazards for human review. **Bird hazards are the core demonstration.** The website shows illustrated runway scenes, preset bounding boxes and example risk scores. YOLO with SAHI is the proposed detection approach. Foreign object debris and other runway hazards require additional data and validation and remain future scope.

## Implementation status
The Flask application and interactive frontend are implemented. Every AI service in `backend/services/` is a placeholder. No trained model, live CCTV feed, airport system or LLM is connected. Displayed counts, distances, confidence values and latency are examples, not experimental results.

| Student-added extension | Current behaviour | Planned work |
| --- | --- | --- |
| Predictive maintenance | Preset RUL and synthetic sensor curves | NASA C-MAPSS training and evaluation |
| Aircraft damage inspection | Preset findings on a sample illustration; uploads preview only | Train and evaluate an image detector |
| Flight delay prediction | Browser heuristic and sample schedule | Historical flight data and ML validation |
| Alert assistant | Keyword matching with pre-written answers | LLM explanations grounded in model outputs |

The extensions support the broader student project but do not replace its runway-hazard problem statement. Public datasets are proposed inputs; completed training is not claimed. This demonstration is not for operational safety decisions.

## Run locally
```powershell
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
Open http://localhost:5000.

## Deployment
The repository includes `render.yaml` and a `Procfile`. Build with `pip install -r requirements.txt` and start with `gunicorn app:app`.

## Project layout
- `app.py`: page routes and navigation
- `backend/api/routes.py`: placeholder JSON endpoints
- `backend/services/`: planned model integration points
- `templates/` and `static/`: interface and simulated examples
- `plan1.md`: implementation plan

## Evaluation still required
Evaluate bird detection with precision, recall, mAP and false alerts on held-out images, including small objects and poor visibility. Measure latency on named hardware. Validate runway-zone calibration and assess the value of SAHI against a YOLO baseline. Report measured results only after those experiments are performed.
