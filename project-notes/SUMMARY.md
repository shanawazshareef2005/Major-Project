# Work summary

Full plan and checklist: [`../plan1.md`](../plan1.md)

---

## Session 1 — 2026-12-07: prototype frontend + backend skeleton

### What was done
1. Cloned `https://github.com/shanawazshareef2005/Major-Project.git`. The repo was **empty** (no commits).
2. Wrote `plan1.md` with the stack, folder structure, pages, API endpoints, deploy steps and checklist.
3. **Backend skeleton (structure only, no ML yet)**
   - `app.py`: Flask app. The `PAGES` list registers all 7 page routes and the sidebar nav.
   - `backend/api/routes.py`: stub JSON endpoints under `/api` (`health`, `alerts`, `maintenance/predict-rul`, `bird/detect`, `damage/detect`, `delay/predict`, `assistant/chat`).
   - `backend/services/*.py`: one stub per AI feature, with TODO notes describing the real model to plug in.
   - `backend/models/`: empty, for trained weights later (large weight files are git-ignored).
   - Deploy files: `requirements.txt` (flask, gunicorn), `render.yaml`, `Procfile`, `.python-version` (3.11.9), `.gitignore`.
4. **Frontend (all 7 pages working with simulated data)**
   - `templates/base.html`: shell with sidebar nav, top bar, "Simulated data" badge, live IST clock and dark/light toggle. On mobile the sidebar slides in from the left.
   - `static/css/main.css`: the whole design system (tokens, panels, status strip, tables, pills, forms, chat, detection boxes, responsive rules).
   - `static/js/main.js`: theme, nav, clock, Chart.js theming, seeded random.
   - `static/js/data.js`: shared simulated alerts, engine fleet and runway geometry.
   - Pages:
     - **Overview** `/`: status strip, Esri satellite map of RGIA with runways and bird alert zones, alert stream, 24 h alert chart, engine fleet table
     - **Engine Health** `/maintenance`: engine selector, RUL gauge, sensor trend chart (3 sensors), predicted vs actual scatter, fleet table
     - **Bird Strike** `/bird-strike`: 3 simulated runway cameras, "Run detection" animates detection boxes, SAHI toggle, risk score, detection table
     - **Damage Inspection** `/damage`: sample fuselage panel, drag-and-drop photo upload (preview only, stays in the browser), findings with severity
     - **Delay Forecast** `/delay`: form → delay probability, expected minutes and factor bars (heuristic standing in for XGBoost), departures table
     - **Ops Assistant** `/assistant`: chat with **canned answers** found by keyword, plus suggested questions
     - **About** `/about`: pipeline, tech stack, prototype limits
5. **Libraries used (CDN, no npm):** Lucide icons, Chart.js 4.4.1, Leaflet 1.9.4, Google Fonts (Barlow Condensed, IBM Plex Sans, IBM Plex Mono).
6. **Verified:** all routes return 200, there are no console errors, every page was checked at 1440 px and on mobile (375 px, no horizontal scroll), and both themes work.

### Fixes made during testing
- The mobile scrim element was taking a grid column on desktop and hiding the main content. It is now hidden on desktop.
- CARTO map tiles now need an API key, so the map uses Esri World Imagery, which needs none.
- Bird detection labels overlapped, so the birds were spread out and the labels shortened.

### Not done yet / next steps
- Commit and push to GitHub, then connect it on Render (New → Blueprint → this repo).
- Replace simulated data with real models (see "Later phases" in `plan1.md`):
  1. C-MAPSS RUL model → `backend/services/maintenance.py`
  2. YOLOv8 + SAHI birds → `backend/services/bird_detection.py`
  3. Damage YOLO model → `backend/services/damage_detection.py`
  4. XGBoost delay model → `backend/services/delay_prediction.py`
  5. LLM assistant (key in Render env var `LLM_API_KEY`) → `backend/services/assistant.py`
- After that, page JS files should call `/api/*` instead of reading `static/js/data.js`.

### Deployment (done)
- Pushed to GitHub `main` (commit credited to shanawazshareef2005).
- Render Blueprint `rgia-aviation-safety` created from the repo, free plan, auto-deploys on every push to `main`.
- **Live URL: https://rgia-aviation-safety.onrender.com**. All 7 pages and `/api/health` return 200.

### Notes for whoever continues
- Local preview: `python app.py` → http://localhost:5000 (Python 3.11+; tested on 3.14 locally).
- A `venv/` folder exists locally and is git-ignored.
- To add a page, add one tuple to `PAGES` in `app.py` plus a template. The nav updates automatically.

## Scope revision — 8 December 2026
- Main problem statement: AI-Assisted Runway Hazard Detection System.
- Runway bird hazards take priority in navigation and the dashboard.
- Maintenance, aircraft damage, delays and the alert assistant are student extensions.
- All displayed results are simulated; AI service integration remains pending.
- Uploaded damage images receive preview only, with no preset detections overlaid.
- The README and scope page distinguish implemented UI from proposed AI work.
