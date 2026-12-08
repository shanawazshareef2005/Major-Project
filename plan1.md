# Plan — AI-Assisted Runway Hazard Detection System

The main project is runway hazard detection, with bird hazards as the core prototype. Maintenance, aircraft damage, delay forecasting and the alert assistant are student-added extensions.
Progress notes for each work session go in `project-notes/` (NOT git-ignored).

---

## 1. Goal
A clickable **web prototype** of the platform, designed around Rajiv Gandhi International Airport (RGIA), Hyderabad.
- Frontend pages first, using **simulated / sample data**.
- Backend: **structure only** for now (Flask skeleton + stub routes). Real ML models are added later.
- Hosted on **Render** (free web service), code on GitHub: `https://github.com/shanawazshareef2005/Major-Project.git`

### Not in scope for the prototype
- Real YOLO / XGBoost / C-MAPSS training or inference
- Live CCTV / airport system feeds
- Login / user accounts
- Real LLM calls (Assistant uses canned answers first; real LLM is an optional later step)

---

## 2. Tech stack
| Layer | Choice | Why |
|---|---|---|
| Backend | Python 3.11, Flask, Jinja2 templates | Matches project spec; simple |
| Server (prod) | Gunicorn | Render standard for Flask |
| Styling | Hand-written CSS design system (`static/css/main.css`), CSS variables, dark default + light toggle | No build step, full control, unique look |
| Visual direction | Airport ops console: airfield-signage yellow `#f5c518` on near-black, severity colours (crit/warn/ok/info) | Control-room use, distinct from generic dashboards |
| Fonts | Google Fonts: **Barlow Condensed** (headings, signage feel), **IBM Plex Sans** (body), **IBM Plex Mono** (numbers/data only) | Technical, aviation feel |
| Icons | **Lucide** (`lucide@0.469.0`) — github.com/lucide-icons/lucide | Clean consistent line icons |
| Charts | **Chart.js** (`chart.js@4.4.1`) — github.com/chartjs/Chart.js | RUL trends, alert charts |
| Map | **Leaflet** (`leaflet@1.9.4`) — github.com/Leaflet/Leaflet + Esri World Imagery tiles (no API key) | Satellite airfield map (RGIA 17.2403, 78.4294) |
| Motion | Pure CSS: one settle-in on page load, detection boxes animate in, scan line | Kept light; AOS/CountUp dropped as unnecessary |

All libraries loaded from CDN (jsdelivr/unpkg) — no npm needed.

---

## 3. Folder structure
```
Major-Project/
├── app.py                      # Flask app factory + page routes
├── requirements.txt            # flask, gunicorn
├── render.yaml                 # Render deploy blueprint
├── Procfile                    # gunicorn app:app (fallback)
├── runtime.txt / .python-version
├── .gitignore                  # venv, __pycache__, .env (NOT project-notes)
├── README.md
├── plan1.md                    # this file
├── project-notes/              # session summaries (kept in git)
│   └── SUMMARY.md
├── backend/                    # structure only for now
│   ├── __init__.py
│   ├── api/                    # Flask blueprint with stub JSON endpoints
│   │   ├── __init__.py
│   │   └── routes.py
│   ├── services/               # one module per AI feature (stubs)
│   │   ├── maintenance.py      # RUL prediction (C-MAPSS)
│   │   ├── bird_detection.py   # YOLO + SAHI
│   │   ├── damage_detection.py # aircraft dent detection
│   │   ├── delay_prediction.py # XGBoost delay model
│   │   └── assistant.py        # LLM alert assistant
│   └── models/                 # trained weights go here later (.gitkeep)
├── data/
│   └── sample/                 # simulated JSON data used by pages
├── templates/
│   ├── base.html               # shell: sidebar, topbar, theme toggle
│   ├── dashboard.html
│   ├── maintenance.html
│   ├── bird_strike.html
│   ├── damage.html
│   ├── delay.html
│   ├── assistant.html
│   └── about.html
└── static/
    ├── css/main.css
    ├── js/main.js              # theme, sidebar, shared helpers
    ├── js/<page>.js            # per-page logic + sample data
    └── img/                    # sample images (SVG illustrations)
```

---

## 4. Pages (frontend)
1. **Dashboard** (`/`) — KPI cards (active alerts, bird risk level, engines needing maintenance, flights at risk of delay), RGIA map (Leaflet), recent alerts feed with severity, mini charts.
2. **Predictive Maintenance** (`/maintenance`) — engine selector (C-MAPSS unit IDs), RUL gauge, health status, sensor trend chart, fleet table sorted by RUL.
3. **Bird Strike Detection** (`/bird-strike`) — runway camera view (sample image) with detection boxes overlay, zone risk (Runway 09L/27R, 09R/27L), detection log, risk level.
4. **Aircraft Damage Detection** (`/damage`) — image upload/drop zone, sample result with damage boxes, damage list (type, confidence, location), severity.
5. **Flight Delay Prediction** (`/delay`) — form (airline, route, scheduled time, weather), result card with delay probability + expected minutes, factor contribution bars, upcoming flights table.
6. **AI Assistant** (`/assistant`) — chat UI, suggested prompts, canned answers that reference current alerts.
7. **About** (`/about`) — architecture diagram, datasets, tech stack, prototype disclaimer.

Every page must: work on mobile (sidebar collapses), support light/dark theme, show "Simulated data" badge.

---

## 5. Backend (structure only, this phase)
- `app.py` registers page routes + `backend.api` blueprint under `/api`.
- Stub endpoints returning sample JSON:
  - `GET  /api/health`
  - `GET  /api/alerts`
  - `POST /api/maintenance/predict-rul`
  - `POST /api/bird/detect`
  - `POST /api/damage/detect`
  - `POST /api/delay/predict`
  - `POST /api/assistant/chat`
- Each service module has a function signature + docstring + `TODO` describing the real model to plug in.

---

## 6. Deployment (Render)
1. Push repo to GitHub.
2. Render → New → Blueprint (uses `render.yaml`) or Web Service:
   - Build: `pip install -r requirements.txt`
   - Start: `gunicorn app:app`
   - Python 3.11
3. Free plan sleeps after inactivity — first load may take ~30s.

---

## 7. Task checklist
- [x] Clone repo (was empty)
- [x] Write plan1.md
- [x] Backend skeleton (app.py, backend/, requirements, render.yaml, Procfile, .gitignore, README)
- [x] Design system: base.html + main.css + main.js
- [x] Dashboard page
- [x] Predictive Maintenance page
- [x] Bird Strike page
- [x] Damage Detection page
- [x] Flight Delay page
- [x] AI Assistant page (canned answers)
- [x] About page
- [x] Run locally, check every page (desktop + mobile, dark + light)
- [x] Write project-notes/SUMMARY.md
- [x] Commit + push to GitHub
- [x] Connect repo to Render (Blueprint, auto-deploy on push) → https://rgia-aviation-safety.onrender.com

### Later phases (not now)
- Train RUL model on C-MAPSS (XGBoost / LSTM) and wire `/api/maintenance/predict-rul`
- YOLOv8 + SAHI bird detection on runway images/videos
- Damage detection model (YOLO trained on aircraft dent dataset)
- Delay model (XGBoost on historical flight data)
- Real LLM assistant (API key via Render env var `LLM_API_KEY`)

---

## 8. How to run locally
```
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python app.py                # http://localhost:5000
```
