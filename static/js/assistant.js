(function () {
  const log = document.getElementById("log");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("msg");

  // Canned answers keyed by keywords (replace with /api/assistant/chat later)
  const answers = [
    { keys: ["summar", "all", "open", "overview"], html: `<p>The sample dashboard contains <strong>two runway bird alerts</strong>. One preset scenario is marked critical. Maintenance, aircraft damage and delays are separate student extensions.</p><p>These examples explain the proposed workflow. They are not live airport observations.</p>` },
    { keys: ["bird", "27r", "kite", "flock", "runway", "hazard"], html: `<p>The core project is the <strong>AI-Assisted Runway Hazard Detection System</strong>. The runway page demonstrates preset bird boxes and a score based on example counts and distances.</p><p>YOLO with SAHI is proposed for later integration. The interface does not currently detect birds, estimate real distances or establish whether a runway is safe.</p>` },
    { keys: ["engine", "maintenance", "rul", "first"], html: `<p>Engine #34 has the lowest <strong>sample RUL of 17 cycles</strong>. All values and sensor curves are synthetic.</p><p>Training and evaluation on NASA C-MAPSS are planned. A real maintenance decision requires validated evidence and authorised engineering review.</p>` },
    { keys: ["dent", "damage", "vt-ixa", "rivet", "serious"], html: `<p>The sample aircraft illustration has preset dent, scratch and missing-rivet findings. Uploaded photographs are previewed only and receive no analysis.</p><p>This extension cannot assess damage severity or certify airworthiness. A trained detector and engineering validation remain future work.</p>` },
    { keys: ["delay", "flight", "tonight", "late"], html: `<p>The delay extension uses a browser heuristic and an illustrative schedule. Its values are not flight predictions from a trained model or a live airline feed.</p><p>Historical flight and weather data would support future training and validation.</p>` },
  ];
  const fallback = `<p>I can explain the runway hazard demonstration and the student extensions for maintenance, damage and delays. Try asking about runway hazards.</p><p>Answers are pre-written examples. No LLM is connected.</p>`;

  function add(role, html) {
    const el = document.createElement("div");
    el.className = `msg ${role}`;
    el.innerHTML = `<span class="avatar"><i data-lucide="${role === "bot" ? "radar" : "user"}" class="icon"></i></span><div class="bubble">${html}</div>`;
    log.appendChild(el); refreshIcons();
    log.scrollTop = log.scrollHeight;
    return el;
  }
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function ask(text) {
    if (!text.trim()) return;
    add("user", `<p>${esc(text)}</p>`);
    const t = add("bot", `<span class="typing" aria-label="Assistant is typing"><span></span><span></span><span></span></span>`);
    const q = text.toLowerCase();
    const hit = answers.find((a) => a.keys.some((k) => q.includes(k)));
    setTimeout(() => { t.querySelector(".bubble").innerHTML = hit ? hit.html : fallback; log.scrollTop = log.scrollHeight; }, 700);
  }

  add("bot", `<p>Hello. I explain the <strong>runway hazard prototype</strong> and its student-added extensions using pre-written answers. All alerts and results are simulated.</p>`);
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); input.value = ""; });
  document.getElementById("chips").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) ask(c.textContent); });
})();
