(function () {
  const findings = [
    { type: "Dent", conf: 0.81, sev: "warn", where: "Frame 14–15, stringer 22", size: "≈ 38 mm", box: [33, 40, 14, 20] },
    { type: "Scratch", conf: 0.72, sev: "info", where: "Below cargo door seal", size: "≈ 120 mm", box: [58, 62, 22, 8] },
    { type: "Missing rivet", conf: 0.66, sev: "crit", where: "Lap joint, row 3", size: "1 fastener", box: [74, 26, 6, 10] },
  ];
  const scene = document.getElementById("scene");
  const overlay = document.getElementById("overlay");
  const preview = document.getElementById("upload-preview");
  let usingUpload = false;

  // simulated fuselage panel: brushed skin, rivet rows, door outline, a dent shading
  const rivets = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 34; c++) {
    if (r === 2 && c === 27) continue; // the missing rivet
    rivets.push(`<circle cx="${40 + c * 46}" cy="${120 + r * 140}" r="5" fill="#8d959e" stroke="#5f666e" stroke-width="1.5"/>`);
  }
  scene.innerHTML = `
    <defs>
      <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe3e7"/><stop offset=".55" stop-color="#c3c9cf"/><stop offset="1" stop-color="#9aa2aa"/></linearGradient>
      <radialGradient id="dent"><stop offset="0" stop-color="#6b737b" stop-opacity=".75"/><stop offset=".6" stop-color="#9aa2aa" stop-opacity=".3"/><stop offset="1" stop-color="#c3c9cf" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#skin)"/>
    <rect y="690" width="1600" height="210" fill="#1f4e8c" opacity=".9"/>
    <rect y="680" width="1600" height="10" fill="#f5c518"/>
    ${rivets.join("")}
    <rect x="980" y="420" width="420" height="380" rx="26" fill="none" stroke="#6f777f" stroke-width="5"/>
    <ellipse cx="640" cy="450" rx="95" ry="70" fill="url(#dent)"/>
    <path d="M940 600 L1250 612" stroke="#7c848c" stroke-width="3" opacity=".8"/>`;

  function reset() {
    overlay.innerHTML = "";
    document.getElementById("r-advice").textContent = "Sample illustration only. Uploaded images receive no analysis.";
    const pill = document.getElementById("sev-pill"); pill.className = "pill"; pill.textContent = "Not inspected";
    document.getElementById("r-count").textContent = "–";
    document.getElementById("findings").innerHTML = `<li style="display:block" class="muted">No findings yet</li>`;
  }

  function run() {
    if (usingUpload) {
      reset();
      document.getElementById("sev-pill").textContent = "Preview only";
      document.getElementById("r-advice").textContent = "No analysis performed on your image. Use the sample illustration to explore preset findings.";
      return;
    }
    const btn = document.getElementById("run-btn"), stage = document.getElementById("stage");
    btn.disabled = true; stage.classList.add("scanning"); overlay.innerHTML = "";
    setTimeout(() => {
      btn.disabled = false; stage.classList.remove("scanning");
      overlay.innerHTML = findings.map((f, i) => `<div class="det-box ${f.sev === "crit" ? "" : f.sev}" style="left:${f.box[0]}%;top:${f.box[1]}%;width:${f.box[2]}%;height:${f.box[3]}%;transition-delay:${i * 90}ms"><span>${f.type} ${f.conf.toFixed(2)}</span></div>`).join("");
      requestAnimationFrame(() => overlay.querySelectorAll(".det-box").forEach((d) => d.classList.add("show")));
      const pill = document.getElementById("sev-pill"); pill.className = "pill crit"; pill.textContent = "Needs engineer review";
      document.getElementById("r-count").textContent = `${findings.length} items`;
      document.getElementById("r-advice").textContent = usingUpload
        ? "Prototype shows sample findings for any uploaded image. The real model will analyse your photo."
        : "Preset sample findings for the interface demonstration. An authorised engineer must inspect actual aircraft damage.";
      document.getElementById("findings").innerHTML = findings.map((f) => `
        <li>
          <span class="feed-icon ${f.sev}"><i data-lucide="${severityIcon[f.sev]}" class="icon"></i></span>
          <div><div class="title">${f.type}</div><div class="meta">${f.where} · ${f.size}</div></div>
          <span class="num" style="font-size:13px">${f.conf.toFixed(2)}</span>
        </li>`).join("");
      refreshIcons();
    }, 1200);
  }

  // upload (client-side preview only)
  const dz = document.getElementById("dropzone"), file = document.getElementById("file");
  const load = (f) => {
    if (!f || !f.type.startsWith("image/")) return;
    preview.src = URL.createObjectURL(f); preview.style.display = "block"; usingUpload = true;
    document.getElementById("img-name").textContent = f.name; reset();
  };
  file.addEventListener("change", () => load(file.files[0]));
  ["dragenter", "dragover"].forEach((t) => dz.addEventListener(t, (e) => { e.preventDefault(); dz.classList.add("drag"); }));
  ["dragleave", "drop"].forEach((t) => dz.addEventListener(t, (e) => { e.preventDefault(); dz.classList.remove("drag"); }));
  dz.addEventListener("drop", (e) => load(e.dataTransfer.files[0]));

  document.getElementById("run-btn").addEventListener("click", run);
  document.getElementById("reset-btn").addEventListener("click", () => {
    preview.style.display = "none"; usingUpload = false;
    document.getElementById("img-name").textContent = "sample_VT-IXA_fwd_lower.jpg"; reset();
  });
})();
