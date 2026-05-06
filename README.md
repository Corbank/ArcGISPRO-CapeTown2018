# Cape Town Day Zero — Water Crisis & Urban Farming Research Dashboard

An interactive, browser-based research dashboard exploring the geography of Cape Town's
2018 "Day Zero" water crisis and its influence on agro-ecological urban farming.

## Research Question

> **How did the 2018 water crisis influence the expansion of agro-ecological urban farming
> across different population density zones in Cape Town?**

---

## Features

| Section | Description |
|---|---|
| 🗺 **Interactive Map** | Leaflet.js map of Cape Town with toggleable High-Density (townships) and Low-Density (suburbs) zone overlays, urban farming hub pins, and dam locations. |
| 💧 **Water Consumption Chart** | Chart.js line chart comparing per-person daily water use (2015–2021) across zone types with period filter buttons (Before / During / After the crisis). |
| 🌿 **Agro-Ecology Toolkit** | Six technique cards — greywater recycling, mulching, vertical gardening, composting, rainwater harvesting, drip irrigation — each with water-saving estimates. |
| 📋 **Research Context** | Crisis timeline and High-Density vs Low-Density zone profiles. |

## Getting Started

No build tools required — open `index.html` in any modern web browser.

```bash
# Option A: simply open the file
open index.html            # macOS
xdg-open index.html        # Linux
start index.html           # Windows

# Option B: serve locally (avoids any CORS issues)
python3 -m http.server 8080
# then visit http://localhost:8080
```

## File Structure

```
ArcGISPRO-CapeTown2018/
├── index.html          # Dashboard HTML (layout + CDN script tags)
├── css/
│   └── styles.css      # Water-Wise aesthetic: blues, greens, earthy tones
├── js/
│   └── dashboard.js    # Leaflet map, zone polygons, farming pins, Chart.js setup
└── README.md
```

## Dependencies (CDN, no installation needed)

| Library | Version | Purpose |
|---|---|---|
| [Leaflet.js](https://leafletjs.com/) | 1.9.4 | Interactive map |
| [Chart.js](https://www.chartjs.org/) | 4.4.0 | Water consumption chart |
| [OpenStreetMap](https://www.openstreetmap.org/) | — | Map tiles |

## Aesthetic

Clean **Water-Wise** colour palette:

- **Blues** (`#1a4f72`, `#2980b9`, `#aed6f1`) — water, sky, data
- **Greens** (`#1e6b4a`, `#27ae60`, `#a9dfbf`) — farming, recovery, ecology
- **Earthy tones** (`#6d4c41`, `#a1887f`, `#d7ccc8`) — soil, urban fabric
- **Sand** (`#f5f0e8`) — background, warmth

## Data Sources

- City of Cape Town (CoCT) — [Water Dashboard](http://www.capetown.gov.za/Family%20and%20home/residential-utility-services/residential-water-and-sanitation-services/water-dashboard)
- Department of Water and Sanitation (DWS) — Weekly dam level reports
- Muller, M. (2018). *Cape Town's drought: don't blame climate change.* Nature 559, 174–176.
- Enqvist & Ziervogel (2019). *Water governance and justice in Cape Town.* WIREs Water.
- Zone boundaries and farming hub coordinates are approximate, intended for illustrative research purposes.
