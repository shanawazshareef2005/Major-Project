/* Shared UI behaviour: icons, theme, mobile nav, IST clock, chart theming. */
(function () {
  const root = document.documentElement;

  // ---- icons
  window.refreshIcons = () => window.lucide && lucide.createIcons();
  refreshIcons();

  // ---- theme
  const themeListeners = [];
  window.onThemeChange = (fn) => themeListeners.push(fn);
  window.cssVar = (name) => getComputedStyle(root).getPropertyValue(name).trim();

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("rgia-theme", next); } catch (e) {}
    applyChartDefaults();
    themeListeners.forEach((fn) => fn(next));
  });

  // ---- mobile nav
  document.querySelector("[data-open-nav]")?.addEventListener("click", () => document.body.classList.add("nav-open"));
  document.querySelector("[data-close-nav]")?.addEventListener("click", () => document.body.classList.remove("nav-open"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.body.classList.remove("nav-open"); });

  // ---- IST clock
  const clock = document.getElementById("clock");
  const tick = () => {
    if (!clock) return;
    const now = new Date();
    const time = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
    const date = now.toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short" });
    clock.innerHTML = `<span class="date">${date} · </span><b>${time}</b> IST`;
  };
  tick();
  setInterval(tick, 1000);

  // ---- chart.js theming
  function applyChartDefaults() {
    if (!window.Chart) return;
    Chart.defaults.color = cssVar("--muted");
    Chart.defaults.borderColor = cssVar("--line");
    Chart.defaults.font.family = "IBM Plex Sans, system-ui, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.plugins.legend.labels.boxWidth = 10;
    Chart.defaults.plugins.legend.labels.boxHeight = 10;
    Chart.defaults.plugins.tooltip.backgroundColor = cssVar("--surface-3");
    Chart.defaults.plugins.tooltip.titleColor = cssVar("--text");
    Chart.defaults.plugins.tooltip.bodyColor = cssVar("--text");
    Chart.defaults.plugins.tooltip.borderColor = cssVar("--line-strong");
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.maintainAspectRatio = false;
  }
  window.applyChartDefaults = applyChartDefaults;
  applyChartDefaults();

  // ---- seeded random so simulated data is stable between reloads
  window.seeded = function (seed) {
    let s = seed >>> 0;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  };

  window.severityIcon = { crit: "triangle-alert", warn: "circle-alert", info: "info", ok: "circle-check" };
})();
