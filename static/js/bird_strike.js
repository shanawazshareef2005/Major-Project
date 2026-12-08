(function () {
  // Each camera: sky tint + simulated birds (x, y in 1600×900 scene units, s = size)
  const cams = [
    { name: "CAM-27R-01", sky: ["#3d5a7a", "#c9a27a"], birds: [
      { x: 430, y: 190, s: 22, cls: "black kite", conf: 0.91, dist: 180 },
      { x: 610, y: 260, s: 18, cls: "black kite", conf: 0.88, dist: 190 },
      { x: 760, y: 170, s: 20, cls: "black kite", conf: 0.86, dist: 200 },
      { x: 905, y: 245, s: 16, cls: "black kite", conf: 0.79, dist: 210 },
      { x: 1150, y: 130, s: 10, cls: "bird (small)", conf: 0.62, dist: 520, sahi: true },
      { x: 1330, y: 175, s: 9, cls: "bird (small)", conf: 0.58, dist: 540, sahi: true },
    ] },
    { name: "CAM-09L-02", sky: ["#4c6f93", "#e2c79f"], birds: [
      { x: 980, y: 300, s: 14, cls: "pigeon", conf: 0.74, dist: 320 },
      { x: 330, y: 180, s: 8, cls: "bird (small)", conf: 0.55, dist: 610, sahi: true },
    ] },
    { name: "CAM-TWB-03", sky: ["#557591", "#d7c3a3"], birds: [
      { x: 860, y: 600, s: 26, cls: "cattle egret", conf: 0.67, dist: 60, ground: true },
    ] },
  ];
  let cam = 0;
  const scene = document.getElementById("scene");
  const overlay = document.getElementById("overlay");

  function drawScene() {
    const c = cams[cam];
    const birds = c.birds.map((b) => b.ground
      ? `<g transform="translate(${b.x} ${b.y})" fill="#f4f1ea"><ellipse rx="${b.s * 0.7}" ry="${b.s * 0.38}"/><circle cx="${b.s * 0.6}" cy="-${b.s * 0.45}" r="${b.s * 0.22}"/><path d="M${b.s * 0.75} -${b.s * 0.45} l${b.s * 0.35} ${b.s * 0.08}" stroke="#e0a030" stroke-width="3"/><path d="M-4 ${b.s * 0.35} v${b.s * 0.5} M4 ${b.s * 0.35} v${b.s * 0.5}" stroke="#222" stroke-width="2"/></g>`
      : `<path transform="translate(${b.x} ${b.y})" d="M-${b.s} 0 Q-${b.s / 2} -${b.s * 0.55} 0 0 Q${b.s / 2} -${b.s * 0.55} ${b.s} 0" fill="none" stroke="#1d1b1a" stroke-width="${Math.max(2, b.s / 6)}" stroke-linecap="round"/>`).join("");
    const dashes = Array.from({ length: 9 }, (_, i) => {
      const t0 = i / 9, t1 = t0 + 0.045;
      const y0 = 400 + Math.pow(t0, 1.6) * 500, y1 = 400 + Math.pow(t1, 1.6) * 500;
      const w0 = 2 + t0 * 14, w1 = 2 + t1 * 14;
      return `<polygon points="${800 - w0 / 2},${y0} ${800 + w0 / 2},${y0} ${800 + w1 / 2},${y1} ${800 - w1 / 2},${y1}" fill="#eee"/>`;
    }).join("");
    scene.innerHTML = `
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset="1" stop-color="${c.sky[1]}"/></linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6b3a"/><stop offset="1" stop-color="#2f3a1e"/></linearGradient>
      </defs>
      <rect width="1600" height="400" fill="url(#sky)"/>
      <path d="M0 400 L220 372 L420 384 L640 366 L900 380 L1150 362 L1380 378 L1600 368 L1600 400 Z" fill="#6c7768" opacity=".7"/>
      <rect y="400" width="1600" height="500" fill="url(#grass)"/>
      <polygon points="770,400 830,400 1420,900 180,900" fill="#3a3d41"/>
      <polygon points="770,400 776,400 210,900 180,900" fill="#d9d9d9" opacity=".8"/>
      <polygon points="824,400 830,400 1420,900 1390,900" fill="#d9d9d9" opacity=".8"/>
      ${dashes}
      <g fill="#f5c518">${Array.from({ length: 7 }, (_, i) => `<circle cx="${130 + i * 40}" cy="${860 - i * 18}" r="4"/><circle cx="${1470 - i * 40}" cy="${860 - i * 18}" r="4"/>`).join("")}</g>
      ${birds}`;
    document.getElementById("cam-name").textContent = c.name;
    overlay.innerHTML = "";
    document.getElementById("r-advice").textContent = "Run the example to see how a hazard could be flagged for human review.";
    resetPanel();
  }

  function resetPanel() {
    document.getElementById("risk-word").textContent = "–";
    const pill = document.getElementById("risk-pill"); pill.className = "pill"; pill.textContent = "Not scanned";
    document.querySelector("#risk-meter span").style.width = "0%";
    ["r-count", "r-dist", "r-conf", "r-time"].forEach((id) => (document.getElementById(id).textContent = "–"));
    document.getElementById("det-table").innerHTML = `<tr><td colspan="4" class="muted">No detections yet</td></tr>`;
  }

  function run() {
    const btn = document.getElementById("run-btn");
    const stage = document.getElementById("stage");
    const useSahi = document.getElementById("sahi").checked;
    btn.disabled = true; stage.classList.add("scanning"); overlay.innerHTML = "";
    setTimeout(() => {
      stage.classList.remove("scanning"); btn.disabled = false;
      const found = cams[cam].birds.filter((b) => useSahi || !b.sahi);
      overlay.innerHTML = found.map((b, i) => {
        const pad = b.s * 1.4;
        const left = ((b.x - pad) / 1600) * 100, top = ((b.y - pad * 0.9) / 900) * 100;
        const w = ((pad * 2) / 1600) * 100, h = ((pad * 1.6) / 900) * 100;
        const cls = b.dist < 250 ? "" : b.dist < 450 ? "warn" : "info";
        return `<div class="det-box ${cls}" style="left:${left}%;top:${top}%;width:${w}%;height:${h}%;transition-delay:${i * 70}ms"><span>${b.cls.replace("black ", "").replace(" (small)", "")} ${b.conf.toFixed(2)}</span></div>`;
      }).join("");
      requestAnimationFrame(() => overlay.querySelectorAll(".det-box").forEach((d) => d.classList.add("show")));

      const minDist = found.length ? Math.min(...found.map((b) => b.dist)) : null;
      const score = found.length ? Math.min(100, found.length * 10 + (minDist < 100 ? 55 : minDist < 250 ? 45 : 15)) : 0;
      const [word, cls] = score >= 60 ? ["High", "crit"] : score >= 30 ? ["Medium", "warn"] : ["Low", "ok"];
      document.getElementById("risk-word").textContent = word;
      const pill = document.getElementById("risk-pill"); pill.className = `pill ${cls}`; pill.textContent = `Score ${score}/100`;
      const m = document.getElementById("risk-meter"); m.className = `meter ${cls}`; m.firstElementChild.style.width = score + "%";
      document.getElementById("r-count").textContent = found.length;
      document.getElementById("r-dist").textContent = minDist ? `${minDist} m` : "–";
      document.getElementById("r-conf").textContent = found.length ? (found.reduce((s, b) => s + b.conf, 0) / found.length).toFixed(2) : "–";
      document.getElementById("r-time").textContent = useSahi ? "184 ms (12 slices)" : "38 ms";
      document.getElementById("r-advice").textContent = cls === "crit"
        ? "Example alert: flag this zone for review by qualified airport and wildlife staff. The demonstration cannot determine runway safety."
        : cls === "warn" ? "Example warning: highlight this zone for human review. These birds and distances are preset."
        : "Low example score. This demonstration does not establish that a runway is clear.";
      document.getElementById("det-table").innerHTML = found.map((b, i) =>
        `<tr><td class="mono">${i + 1}</td><td>${b.cls}${b.sahi ? ' <span class="pill info">SAHI</span>' : ""}</td><td class="num">${b.conf.toFixed(2)}</td><td class="num">${b.dist} m</td></tr>`).join("")
        || `<tr><td colspan="4" class="muted">No birds found</td></tr>`;
    }, 1100);
  }

  document.getElementById("cam-toggle").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    cam = +b.dataset.cam;
    document.querySelectorAll("#cam-toggle button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    drawScene();
  });
  document.getElementById("run-btn").addEventListener("click", run);
  drawScene();
})();
