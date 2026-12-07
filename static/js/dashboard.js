(function () {
  const { alerts, engines, runways, airport } = window.RGIA;
  const open = alerts.filter((a) => a.sev !== "ok");
  document.getElementById("kpi-alerts").textContent = open.length;
  document.getElementById("kpi-crit").textContent = open.filter((a) => a.sev === "crit").length;

  // ---- alert feed
  const sevLabel = { crit: "Critical", warn: "Warning", info: "Advisory", ok: "Clear" };
  document.getElementById("feed").innerHTML = alerts.map((a) => `
    <li>
      <span class="feed-icon ${a.sev}"><i data-lucide="${severityIcon[a.sev]}" class="icon"></i></span>
      <div>
        <div class="title">${a.title}</div>
        <div class="meta">${a.module} · ${a.detail}</div>
      </div>
      <div style="text-align:right;display:grid;gap:4px;justify-items:end">
        <time>${a.time}</time><span class="pill ${a.sev}">${sevLabel[a.sev]}</span>
      </div>
    </li>`).join("");

  // ---- fleet table
  const status = (rul) => rul < 25 ? ["crit", "Ground soon"] : rul < 60 ? ["warn", "Plan maintenance"] : ["ok", "Healthy"];
  document.getElementById("fleet").innerHTML = engines.map((e) => {
    const [cls, txt] = status(e.rul);
    return `<tr><td class="mono">#${e.id}</td><td>${e.tail}</td><td class="num">${e.rul}</td><td><span class="pill ${cls}">${txt}</span></td></tr>`;
  }).join("");
  refreshIcons();

  // ---- map
  const map = L.map("map", { zoomControl: true, scrollWheelZoom: false, attributionControl: true })
    .setView([airport.lat, airport.lng], 13);
  // Esri World Imagery: satellite view of the airfield, no API key needed
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Imagery &copy; Esri", maxZoom: 18,
  }).addTo(map);

  const drawOverlays = () => {
    runways.forEach((r) => {
      L.polyline([r.from, r.to], { color: cssVar("--accent"), weight: 5, opacity: 0.85 })
        .bindTooltip(`Runway ${r.id}`).addTo(map);
    });
    alerts.filter((a) => a.zone).forEach((a) => {
      const color = a.sev === "crit" ? cssVar("--crit") : cssVar("--warn");
      L.circle(a.zone, { radius: 260, color, fillColor: color, fillOpacity: 0.22, weight: 1.5 }).addTo(map)
        .bindPopup(`<b>${a.title}</b><br>${a.detail}`);
    });
  };
  drawOverlays();

  // ---- alerts chart
  const rnd = seeded(42);
  const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);
  const series = (scale) => hours.map((_, i) => Math.round(rnd() * scale * (i > 5 && i < 11 ? 2 : 1)));
  const data = { bird: series(3), engine: series(1.2), damage: series(1), delay: series(2.2) };

  let chart;
  const draw = () => {
    chart?.destroy();
    chart = new Chart(document.getElementById("alerts-chart"), {
      type: "bar",
      data: {
        labels: hours,
        datasets: [
          { label: "Bird strike", data: data.bird, backgroundColor: cssVar("--crit") },
          { label: "Delay", data: data.delay, backgroundColor: cssVar("--accent") },
          { label: "Engine", data: data.engine, backgroundColor: cssVar("--info") },
          { label: "Damage", data: data.damage, backgroundColor: cssVar("--warn") },
        ],
      },
      options: {
        scales: {
          x: { stacked: true, grid: { display: false }, ticks: { maxTicksLimit: 8 } },
          y: { stacked: true, beginAtZero: true, ticks: { precision: 0 } },
        },
        plugins: { legend: { position: "bottom" } },
        borderRadius: 2,
      },
    });
  };
  draw();
  onThemeChange(draw);
})();
