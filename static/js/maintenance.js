(function () {
  const engines = [...window.RGIA.engines].sort((a, b) => a.rul - b.rul);
  const select = document.getElementById("engine-select");
  select.innerHTML = engines.map((e) => `<option value="${e.id}">#${e.id} · ${e.tail}</option>`).join("");

  const status = (rul) => rul < 25 ? ["crit", "Low sample RUL"] : rul < 60 ? ["warn", "Review example"] : ["ok", "Higher sample RUL"];
  const advice = (rul) => rul < 25
    ? "Low preset RUL illustrates a maintenance review flag. No engine diagnosis has been performed."
    : rul < 60 ? "Example maintenance-review range. Values are simulated."
    : "Higher preset RUL in this example. This is not an assessment of engine condition.";

  // simulated sensor degradation (exponential drift + noise), C-MAPSS style
  const sensors = {
    T50: { label: "LPT outlet temperature (°R)", base: 1395, drift: 34 },
    P30: { label: "HPC outlet pressure (psia)", base: 554, drift: -6 },
    Nf: { label: "Physical fan speed (rpm)", base: 2388.0, drift: 0.35 },
  };
  function series(engine, key) {
    const rnd = seeded(engine.id * 97 + key.length);
    const s = sensors[key];
    const life = engine.cycles + engine.rul;
    return Array.from({ length: engine.cycles }, (_, t) => {
      const wear = Math.exp(4 * (t / life)) - 1;
      const noise = (rnd() - 0.5) * Math.abs(s.drift) * 0.35;
      return +(s.base + (s.drift * wear) / (Math.E ** 4 - 1) * 3 + noise).toFixed(2);
    });
  }

  let sensorKey = "T50", sensorChart, rulChart, current = engines[0];

  function render() {
    const e = current;
    const [cls, txt] = status(e.rul);
    const pct = Math.min(100, (e.rul / 160) * 100);
    const arc = document.getElementById("gauge-arc");
    arc.setAttribute("stroke-dasharray", `${pct} 100`);
    arc.setAttribute("stroke", cssVar(cls === "ok" ? "--ok" : cls === "warn" ? "--warn" : "--crit"));
    document.getElementById("rul-value").textContent = e.rul;
    const pill = document.getElementById("rul-status");
    pill.className = `pill ${cls}`; pill.textContent = txt;
    document.getElementById("rul-advice").textContent = advice(e.rul);
    document.getElementById("engine-kv").innerHTML = `
      <dt>Aircraft</dt><dd>${e.tail}</dd>
      <dt>Engine type</dt><dd>${e.type}</dd>
      <dt>Cycles flown</dt><dd>${e.cycles}</dd>
      <dt>Illustrative range</dt><dd>±${Math.max(4, Math.round(e.rul * 0.12))} cycles</dd>
      <dt>Model</dt><dd>XGBoost (planned)</dd>`;
    drawSensor();
  }

  function drawSensor() {
    sensorChart?.destroy();
    const data = series(current, sensorKey);
    sensorChart = new Chart(document.getElementById("sensor-chart"), {
      type: "line",
      data: {
        labels: data.map((_, i) => i + 1),
        datasets: [{
          label: sensors[sensorKey].label, data,
          borderColor: cssVar("--accent"), backgroundColor: cssVar("--accent-soft"),
          fill: true, pointRadius: 0, borderWidth: 1.6, tension: 0.25,
        }],
      },
      options: {
        interaction: { mode: "index", intersect: false },
        scales: { x: { title: { display: true, text: "Engine cycle" }, ticks: { maxTicksLimit: 10 }, grid: { display: false } } },
        plugins: { legend: { display: true, position: "bottom" } },
      },
    });
  }

  function drawRul() {
    rulChart?.destroy();
    const rnd = seeded(7);
    const pts = Array.from({ length: 60 }, () => {
      const t = Math.round(rnd() * 150);
      return { x: t, y: Math.max(0, Math.round(t + (rnd() - 0.5) * 34)) };
    });
    rulChart = new Chart(document.getElementById("rul-chart"), {
      type: "scatter",
      data: {
        datasets: [
          { label: "Synthetic examples", data: pts, backgroundColor: cssVar("--info"), pointRadius: 3 },
          { label: "Perfect prediction", type: "line", data: [{ x: 0, y: 0 }, { x: 150, y: 150 }], borderColor: cssVar("--faint"), borderDash: [5, 5], pointRadius: 0, borderWidth: 1 },
        ],
      },
      options: {
        scales: { x: { title: { display: true, text: "Example reference RUL" } }, y: { title: { display: true, text: "Example estimated RUL" } } },
        plugins: { legend: { position: "bottom" } },
      },
    });
  }

  document.getElementById("fleet-table").innerHTML = engines.map((e) => {
    const [cls, txt] = status(e.rul);
    const used = Math.round((e.cycles / (e.cycles + e.rul)) * 100);
    return `<tr>
      <td class="mono">#${e.id}</td><td>${e.tail}</td><td>${e.type}</td>
      <td class="num">${e.cycles}</td><td class="num">${e.rul}</td>
      <td><div class="meter ${cls}" title="${used}% of predicted life used"><span style="width:${used}%"></span></div></td>
      <td><span class="pill ${cls}">${txt}</span></td></tr>`;
  }).join("");

  select.addEventListener("change", () => { current = engines.find((e) => e.id == select.value); render(); });
  document.getElementById("sensor-toggle").addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    sensorKey = b.dataset.s;
    document.querySelectorAll("#sensor-toggle button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    drawSensor();
  });
  onThemeChange(() => { render(); drawRul(); });
  render(); drawRul();
})();
