/* Simulated operational data shared by all pages.
   Replace with calls to /api/* once the backend models are connected. */
window.RGIA = {
  airport: { name: "Rajiv Gandhi International Airport", icao: "VOHS", iata: "HYD", lat: 17.2403, lng: 78.4294 },

  // Approximate runway thresholds (prototype geometry, not survey data)
  runways: [
    { id: "09L / 27R", from: [17.2466, 78.4065], to: [17.2470, 78.4475] },
    { id: "09R / 27L", from: [17.2300, 78.4130], to: [17.2303, 78.4520] },
  ],

  alerts: [
    { id: "A-1042", sev: "crit", module: "Runway Hazards", title: "Flock of 14 birds near 27R approach", detail: "Black kites, est. 150–300 m from threshold, heading north-west", time: "09:42", zone: [17.2472, 78.4440] },
    { id: "A-1041", sev: "crit", module: "Engine Health", title: "Engine #34 RUL below 20 cycles", detail: "HPC outlet temperature and fan speed trending up", time: "09:31" },
    { id: "A-1040", sev: "warn", module: "Damage Inspection", title: "Possible dent on VT-IXA fuselage", detail: "Forward lower section, confidence 0.81", time: "09:18" },
    { id: "A-1039", sev: "warn", module: "Delay Forecast", title: "6E 6172 to DEL likely 35 min late", detail: "Inbound aircraft delayed, evening congestion", time: "09:05" },
    { id: "A-1038", sev: "warn", module: "Runway Hazards", title: "Single large bird on taxiway Bravo", detail: "Preset sliced-detection example, confidence 0.67", time: "08:47", zone: [17.2385, 78.4300] },
    { id: "A-1037", sev: "info", module: "Delay Forecast", title: "Thunderstorm risk after 16:00", detail: "Forecast may affect 11 departures", time: "08:30" },
    { id: "A-1036", sev: "ok", module: "Damage Inspection", title: "VT-ANL walk-around clear", detail: "No visible damage found in 42 images", time: "08:12" },
  ],

  // C-MAPSS FD001-style fleet snapshot (simulated)
  engines: [
    { id: 34, tail: "VT-IXA", type: "CFM56-7B", cycles: 182, rul: 17 },
    { id: 12, tail: "VT-ANL", type: "CFM56-7B", cycles: 164, rul: 38 },
    { id: 51, tail: "VT-ITQ", type: "LEAP-1A", cycles: 141, rul: 62 },
    { id: 7,  tail: "VT-SZK", type: "CFM56-5B", cycles: 120, rul: 88 },
    { id: 88, tail: "VT-IJR", type: "LEAP-1A", cycles: 96,  rul: 121 },
    { id: 23, tail: "VT-RTD", type: "PW1127G", cycles: 63,  rul: 154 },
  ],
};
