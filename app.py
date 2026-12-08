"""Flask entry point for the AI-Assisted Runway Hazard Detection System prototype."""
import os

from flask import Flask, render_template

from backend.api import api_bp

app = Flask(__name__)
app.register_blueprint(api_bp)

PAGES = [
    # (url, endpoint, template, nav label, lucide icon)
    ("/", "dashboard", "dashboard.html", "Overview", "layout-dashboard"),
    ("/bird-strike", "bird_strike", "bird_strike.html", "Runway Hazards", "bird"),
    ("/maintenance", "maintenance", "maintenance.html", "Engine Health", "cog"),
    ("/damage", "damage", "damage.html", "Damage Inspection", "scan-search"),
    ("/delay", "delay", "delay.html", "Delay Forecast", "clock-alert"),
    ("/assistant", "assistant", "assistant.html", "Alert Assistant", "message-square-text"),
    ("/about", "about", "about.html", "About", "info"),
]


def _make_view(template):
    def view():
        return render_template(template)
    return view


for url, endpoint, template, _label, _icon in PAGES:
    app.add_url_rule(url, endpoint, _make_view(template))


@app.context_processor
def inject_nav():
    return {"nav_pages": PAGES}


if __name__ == "__main__":
    app.run(debug=True, port=int(os.environ.get("PORT", 5000)))
