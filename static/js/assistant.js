(function () {
  const log = document.getElementById("log");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("msg");

  // Canned answers keyed by keywords (replace with /api/assistant/chat later)
  const answers = [
    { keys: ["summar", "all", "open", "overview"], html: `
      <p>There are <strong>6 open alerts</strong>, 2 of them critical:</p>
      <ul>
        <li><strong>Bird strike, critical:</strong> a flock of about 14 black kites near the 27R approach.</li>
        <li><strong>Engine health, critical:</strong> engine #34 on VT-IXA has about 17 cycles of life left.</li>
        <li><strong>Damage:</strong> a possible dent and a missing rivet on VT-IXA's forward lower fuselage.</li>
        <li><strong>Delays:</strong> 6E 6172 to Delhi is likely to leave about 35 minutes late, and thunderstorms after 16:00 may affect 11 departures.</li>
      </ul>
      <p>VT-IXA appears in two alerts, so check it before its next departure.</p>` },
    { keys: ["bird", "27r", "kite", "flock"], html: `
      <p>Risk is <strong>high</strong> because the camera on the 27R approach found <strong>14 birds</strong>, the closest about <strong>180 m</strong> from the threshold, at the height where aircraft are on final approach.</p>
      <p>Black kites are large and often fly in groups, which makes engine ingestion more likely. Two small birds further away were only found because SAHI slices the image into tiles.</p>
      <p><strong>Suggested action:</strong> tell ATC, think about holding departures from 27R for a few minutes, and send the wildlife team to disperse the flock.</p>` },
    { keys: ["engine", "maintenance", "rul", "first"], html: `
      <p><strong>Engine #34 (VT-IXA, CFM56-7B)</strong> should be first. Its predicted remaining life is <strong>17 cycles, give or take 4</strong>.</p>
      <p>The LPT outlet temperature has risen faster over the last 30 cycles. In the C-MAPSS data this pattern usually comes just before failure.</p>
      <p>Next is engine #12 (VT-ANL) with 38 cycles left. It can wait for the next planned maintenance window.</p>` },
    { keys: ["dent", "damage", "vt-ixa", "rivet", "serious"], html: `
      <p>The model found three items on VT-IXA's forward lower fuselage:</p>
      <ul><li>A <strong>dent</strong> of about 38 mm (confidence 0.81)</li><li>A <strong>scratch</strong> below the cargo door seal</li><li>A <strong>missing rivet</strong> on a lap joint (confidence 0.66)</li></ul>
      <p>The missing rivet matters most: replace it before the next flight. An engineer should measure the dent's depth against the Structural Repair Manual limits. The model flags problems but does not certify the aircraft.</p>` },
    { keys: ["delay", "flight", "tonight", "late"], html: `
      <p>Highest delay risk in the next 6 hours:</p>
      <ul><li><strong>SG 3021 to DXB, 20:05:</strong> high risk (thunderstorm plus airline history)</li><li><strong>AI 2834 to BOM, 19:15:</strong> high risk</li><li><strong>6E 6172 to DEL, 18:40:</strong> about 35 minutes because the inbound aircraft is late</li></ul>
      <p>Most of the risk comes from the thunderstorm forecast and the evening peak.</p>` },
  ];
  const fallback = `<p>I can explain the current alerts about birds, engines, aircraft damage and delays. Try asking <em>"Why is bird risk high on 27R?"</em></p>
    <p>This prototype uses pre-written answers. The connected version will answer any question using live model outputs.</p>`;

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

  add("bot", `<p>Hello. I watch the outputs of the bird, damage, engine and delay models at RGIA. There are <strong>2 critical alerts</strong> right now. What would you like to know?</p>`);
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); input.value = ""; });
  document.getElementById("chips").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (c) ask(c.textContent); });
})();
