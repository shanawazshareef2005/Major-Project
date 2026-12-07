(function () {
  // Simple transparent heuristic standing in for the XGBoost model
  const airlineRisk = { "6E": 0.04, AI: 0.09, QP: 0.03, SG: 0.12 };
  const routeRisk = { DEL: 0.1, BOM: 0.12, BLR: 0.03, MAA: 0.02, DXB: 0.06 };
  const weatherRisk = [0, 0.12, 0.26, 0.2];
  const weatherName = ["Clear weather", "Haze / low visibility", "Thunderstorm forecast", "Heavy rain"];

  function predict(f) {
    const hour = +f.dep.split(":")[0];
    const peak = hour >= 17 && hour <= 21 ? 0.12 : hour >= 6 && hour <= 9 ? 0.08 : 0.01;
    const weekend = ["Friday", "Sunday"].includes(f.day) ? 0.05 : 0;
    const inbound = Math.min(0.35, f.inbound / 120);
    const parts = [
      ["Inbound aircraft late", inbound],
      [weatherName[f.weather], weatherRisk[f.weather]],
      ["Evening / morning peak", peak],
      [`Route to ${f.dest}`, routeRisk[f.dest]],
      ["Airline on-time history", airlineRisk[f.airline]],
      ["Day of week", weekend],
    ];
    const p = Math.min(0.97, 0.06 + parts.reduce((s, [, v]) => s + v, 0));
    const mins = Math.round(p < 0.3 ? p * 20 : p * 70 + f.inbound * 0.4);
    return { p, mins, parts: parts.filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]) };
  }

  function show(r) {
    const cls = r.p >= 0.6 ? "crit" : r.p >= 0.35 ? "warn" : "ok";
    const pill = document.getElementById("d-pill");
    pill.className = `pill ${cls}`; pill.textContent = cls === "crit" ? "Likely delayed" : cls === "warn" ? "Possible delay" : "Likely on time";
    document.getElementById("d-prob").textContent = Math.round(r.p * 100) + "%";
    document.getElementById("d-min").textContent = r.mins + " min";
    const max = Math.max(...r.parts.map(([, v]) => v));
    document.getElementById("factors").innerHTML = r.parts.map(([name, v]) => `
      <div style="display:grid;grid-template-columns:minmax(140px,1fr) 2fr auto;gap:12px;align-items:center;font-size:14px">
        <span>${name}</span>
        <div class="meter"><span style="width:${(v / max) * 100}%"></span></div>
        <span class="num muted" style="width:44px;text-align:right">+${Math.round(v * 100)}%</span>
      </div>`).join("");
  }

  const form = document.getElementById("delay-form");
  const read = () => ({
    airline: form.airline.value, dest: form.dest.value, dep: form.dep.value || "12:00",
    day: form.day.value, weather: +form.weather.value, inbound: Math.max(0, +form.inbound.value || 0),
  });
  form.addEventListener("submit", (e) => { e.preventDefault(); show(predict(read())); });
  show(predict(read()));

  // upcoming departures table
  const flights = [
    ["6E 6172", "DEL", "18:40", "B12", "6E", 2, 20], ["AI 2834", "BOM", "19:15", "A04", "AI", 2, 10],
    ["SG 3021", "DXB", "20:05", "C21", "SG", 2, 0], ["QP 1402", "BLR", "16:30", "B03", "QP", 0, 0],
    ["6E 711", "MAA", "17:10", "B08", "6E", 1, 5], ["AI 541", "DEL", "21:30", "A11", "AI", 2, 0],
  ].map(([fl, dest, dep, gate, airline, weather, inbound]) => ({ fl, dest, dep, gate, ...predict({ airline, dest, dep, day: "Friday", weather, inbound }) }))
    .sort((a, b) => b.p - a.p);
  document.getElementById("dep-table").innerHTML = flights.map((f) => {
    const cls = f.p >= 0.6 ? "crit" : f.p >= 0.35 ? "warn" : "ok";
    const txt = cls === "crit" ? "Likely delayed" : cls === "warn" ? "Watch" : "On time";
    return `<tr><td class="mono">${f.fl}</td><td>${f.dest}</td><td class="mono">${f.dep}</td><td>${f.gate}</td>
      <td class="num">${Math.round(f.p * 100)}%</td><td class="num">${f.mins} min</td><td><span class="pill ${cls}">${txt}</span></td></tr>`;
  }).join("");
})();
