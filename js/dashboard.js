/* ============================================================
   Cape Town Day Zero — Interactive Research Dashboard
   dashboard.js — Map + Chart + UI interactions
   ============================================================ */

/* ------------------------------------------------------------------
   1. MAP INITIALISATION (Leaflet)
   ------------------------------------------------------------------ */

const MAP_CENTER = [-33.9249, 18.4241];
const MAP_ZOOM   = 11;

const map = L.map('map', {
  center: MAP_CENTER,
  zoom: MAP_ZOOM,
  zoomControl: true,
  attributionControl: true
});

/* Base tile layer */
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

/* ------------------------------------------------------------------
   2. DENSITY ZONES — approximate polygon boundaries
   ------------------------------------------------------------------ */

const HIGH_DENSITY_ZONES = [
  {
    name: 'Khayelitsha',
    coords: [
      [-34.005, 18.640], [-34.005, 18.705], [-34.065, 18.705],
      [-34.065, 18.640]
    ],
    info: 'Population ~400 000. Cape Town\'s largest township. High water stress during Day Zero.',
    farming: true
  },
  {
    name: 'Mitchell\'s Plain',
    coords: [
      [-34.045, 18.600], [-34.045, 18.645], [-34.085, 18.645],
      [-34.085, 18.600]
    ],
    info: 'Population ~310 000. Large Cape Flats community. Significant agro-ecological activity.',
    farming: true
  },
  {
    name: 'Gugulethu',
    coords: [
      [-33.975, 18.555], [-33.975, 18.590], [-34.010, 18.590],
      [-34.010, 18.555]
    ],
    info: 'Population ~120 000. Well-established township with community garden networks.',
    farming: true
  },
  {
    name: 'Delft',
    coords: [
      [-33.965, 18.630], [-33.965, 18.670], [-33.998, 18.670],
      [-33.998, 18.630]
    ],
    info: 'Population ~170 000. Rapid informal settlement growth during 1990s.',
    farming: false
  },
  {
    name: 'Nyanga',
    coords: [
      [-33.995, 18.570], [-33.995, 18.610], [-34.025, 18.610],
      [-34.025, 18.570]
    ],
    info: 'Population ~65 000. One of Cape Town\'s oldest townships.',
    farming: true
  }
];

const LOW_DENSITY_ZONES = [
  {
    name: 'Constantia',
    coords: [
      [-34.010, 18.410], [-34.010, 18.450], [-34.060, 18.450],
      [-34.060, 18.410]
    ],
    info: 'Affluent southern suburb. Large private gardens. High per-capita water use pre-crisis.',
    farming: false
  },
  {
    name: 'Hout Bay',
    coords: [
      [-34.020, 18.340], [-34.020, 18.380], [-34.060, 18.380],
      [-34.060, 18.340]
    ],
    info: 'Coastal suburb & fishing village. Mix of wealth levels. Some urban farming initiatives.',
    farming: true
  },
  {
    name: 'Claremont / Newlands',
    coords: [
      [-33.975, 18.455], [-33.975, 18.490], [-34.010, 18.490],
      [-34.010, 18.455]
    ],
    info: 'Middle-to-upper-income suburb. Access to Newlands Spring during crisis.',
    farming: false
  },
  {
    name: 'Camps Bay',
    coords: [
      [-33.930, 18.365], [-33.930, 18.395], [-33.960, 18.395],
      [-33.960, 18.365]
    ],
    info: 'High-income coastal suburb. Dramatic water reduction required during restrictions.',
    farming: false
  },
  {
    name: 'Rondebosch',
    coords: [
      [-33.960, 18.470], [-33.960, 18.500], [-33.990, 18.500],
      [-33.990, 18.470]
    ],
    info: 'University suburb. UCT rainwater & greywater research initiatives emerged post-2018.',
    farming: true
  }
];

/* Style helpers */
const highStyle = {
  color: '#c0392b', weight: 2, fillColor: 'rgba(231,76,60,0.45)', fillOpacity: 1
};
const lowStyle = {
  color: '#1e8449', weight: 2, fillColor: 'rgba(39,174,96,0.35)', fillOpacity: 1
};

/* Layer groups */
const highDensityLayer = L.layerGroup();
const lowDensityLayer  = L.layerGroup();
const farmingLayer     = L.layerGroup();

/* Populate High Density layers */
HIGH_DENSITY_ZONES.forEach(zone => {
  const poly = L.polygon(zone.coords, highStyle)
    .bindPopup(`<strong>${zone.name}</strong><br><em>High-Density Zone</em><br>${zone.info}`);
  highDensityLayer.addLayer(poly);
});

/* Populate Low Density layers */
LOW_DENSITY_ZONES.forEach(zone => {
  const poly = L.polygon(zone.coords, lowStyle)
    .bindPopup(`<strong>${zone.name}</strong><br><em>Low-Density Zone</em><br>${zone.info}`);
  lowDensityLayer.addLayer(poly);
});

/* ------------------------------------------------------------------
   3. URBAN FARMING HUBS — markers
   ------------------------------------------------------------------ */

const FARMING_HUBS = [
  {
    latlng: [-34.030, 18.672],
    name: 'Khayelitsha Edible Garden Hub',
    zone: 'High Density — Khayelitsha',
    techniques: 'Greywater recycling, mulching, vertical beds',
    started: 'Active since 2015; expanded 2018'
  },
  {
    latlng: [-34.060, 18.618],
    name: 'Mitchell\'s Plain Community Allotments',
    zone: 'High Density — Mitchell\'s Plain',
    techniques: 'Drip irrigation, composting, raised beds',
    started: 'Expanded significantly post-Day Zero 2018'
  },
  {
    latlng: [-33.990, 18.568],
    name: 'Gugulethu Urban Farm Network',
    zone: 'High Density — Gugulethu',
    techniques: 'Greywater reuse, mulching, communal composting',
    started: 'Established 2016; scaled up 2018'
  },
  {
    latlng: [-34.005, 18.578],
    name: 'Nyanga Food Garden Collective',
    zone: 'High Density — Nyanga',
    techniques: 'Rainwater harvesting, polyculture planting',
    started: 'Founded in response to 2017–18 water restrictions'
  },
  {
    latlng: [-34.008, 18.566],
    name: 'Philippi Agricultural District',
    zone: 'Cape Flats — Mixed Density',
    techniques: 'Commercial small-scale farming, borehole, greywater',
    started: 'Long-established; critical food security role during crisis'
  },
  {
    latlng: [-33.935, 18.425],
    name: 'City Bowl Rooftop Gardens',
    zone: 'Low Density — City Bowl',
    techniques: 'Vertical gardening, hydroponics, rainwater capture',
    started: 'Urban renewal initiative; expanded post-2018'
  },
  {
    latlng: [-34.040, 18.362],
    name: 'Hout Bay Agro-Ecology Collective',
    zone: 'Low Density — Hout Bay',
    techniques: 'Composting, greywater, permaculture design',
    started: 'Community-led response to Day Zero threat'
  },
  {
    latlng: [-33.972, 18.487],
    name: 'Rondebosch Permaculture Garden (UCT)',
    zone: 'Low Density — Rondebosch',
    techniques: 'Permaculture, academic research, greywater systems',
    started: 'University-backed research garden, 2018 onwards'
  }
];

const farmIcon = L.divIcon({
  className: 'farming-marker',
  html: '<div class="farm-pin">🌱</div>',
  iconSize: [34, 34],
  iconAnchor: [17, 17],
  popupAnchor: [0, -18]
});

FARMING_HUBS.forEach(hub => {
  const marker = L.marker(hub.latlng, { icon: farmIcon })
    .bindPopup(`
      <div class="hub-popup">
        <strong>🌿 ${hub.name}</strong><br>
        <span class="zone-tag">${hub.zone}</span><br>
        <b>Techniques:</b> ${hub.techniques}<br>
        <b>Timeline:</b> ${hub.started}
      </div>
    `);
  farmingLayer.addLayer(marker);
});

/* ------------------------------------------------------------------
   4. DAM MARKERS
   ------------------------------------------------------------------ */

const DAM_SITES = [
  {
    latlng: [-34.042, 19.003],
    name: 'Theewaterskloof Dam',
    info: 'Supplies ~55% of Cape Town\'s water. Reached 13.5% capacity in May 2018 (critical threshold).',
    capacity: '480 billion litres'
  },
  {
    latlng: [-33.988, 18.956],
    name: 'Steenbras Dams',
    info: 'Upper and Lower Steenbras dams. Combined ~57 billion litres.',
    capacity: '57 billion litres'
  },
  {
    latlng: [-34.055, 18.808],
    name: 'Voëlvlei Dam',
    info: 'Second-largest supply dam. ~164 billion litres capacity.',
    capacity: '164 billion litres'
  }
];

const damLayer = L.layerGroup();

const damIcon = L.divIcon({
  className: 'dam-marker',
  html: '<div class="dam-pin">💧</div>',
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -16]
});

DAM_SITES.forEach(dam => {
  const marker = L.marker(dam.latlng, { icon: damIcon })
    .bindPopup(`
      <div class="hub-popup">
        <strong>💧 ${dam.name}</strong><br>
        <b>Capacity:</b> ${dam.capacity}<br>
        ${dam.info}
      </div>
    `);
  damLayer.addLayer(marker);
});

/* Add all layers to map initially */
highDensityLayer.addTo(map);
lowDensityLayer.addTo(map);
farmingLayer.addTo(map);
damLayer.addTo(map);

/* ------------------------------------------------------------------
   5. ZONE TOGGLE CONTROLS
   ------------------------------------------------------------------ */

const state = {
  showHigh: true,
  showLow: true,
  showFarming: true,
  showDams: true
};

function updateLayers() {
  if (state.showHigh) highDensityLayer.addTo(map); else map.removeLayer(highDensityLayer);
  if (state.showLow)  lowDensityLayer.addTo(map);  else map.removeLayer(lowDensityLayer);
  if (state.showFarming) farmingLayer.addTo(map);  else map.removeLayer(farmingLayer);
  if (state.showDams) damLayer.addTo(map);          else map.removeLayer(damLayer);
}

document.getElementById('toggle-high').addEventListener('click', function () {
  state.showHigh = !state.showHigh;
  this.classList.toggle('active', state.showHigh);
  updateLayers();
});

document.getElementById('toggle-low').addEventListener('click', function () {
  state.showLow = !state.showLow;
  this.classList.toggle('active', state.showLow);
  updateLayers();
});

document.getElementById('toggle-farming').addEventListener('click', function () {
  state.showFarming = !state.showFarming;
  this.classList.toggle('active', state.showFarming);
  updateLayers();
});

document.getElementById('toggle-dams').addEventListener('click', function () {
  state.showDams = !state.showDams;
  this.classList.toggle('active', state.showDams);
  updateLayers();
});

/* ------------------------------------------------------------------
   6. WATER CONSUMPTION CHART (Chart.js)
   ------------------------------------------------------------------ */

/*
  Data: Average litres per person per day
  Sources are approximate, based on CoCT published reports and academic literature.
  High Density zones started lower; Low Density zones had dramatic cuts enforced.
*/
const waterData = {
  labels: ['2015', '2016', '2017 (Pre-Crisis)', '2018 (Day Zero)', '2019 (Recovery)', '2020', '2021'],
  datasets: [
    {
      label: 'High-Density Zones (L/person/day)',
      data: [115, 118, 112, 50, 78, 90, 95],
      borderColor: '#c0392b',
      backgroundColor: 'rgba(192,57,43,0.15)',
      borderWidth: 2.5,
      pointRadius: 5,
      pointHoverRadius: 8,
      fill: true,
      tension: 0.3
    },
    {
      label: 'Low-Density Zones (L/person/day)',
      data: [380, 355, 330, 50, 185, 210, 220],
      borderColor: '#1e6b4a',
      backgroundColor: 'rgba(30,107,74,0.12)',
      borderWidth: 2.5,
      pointRadius: 5,
      pointHoverRadius: 8,
      fill: true,
      tension: 0.3
    },
    {
      label: 'City-Wide Target / Restriction Level (L/person/day)',
      data: [null, null, 100, 50, 70, 70, 70],
      borderColor: '#f39c12',
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderDash: [8, 4],
      pointRadius: 4,
      fill: false,
      tension: 0
    }
  ]
};

const periodSlices = {
  all:    [0, 1, 2, 3, 4, 5, 6],
  before: [0, 1, 2],
  during: [2, 3],
  after:  [3, 4, 5, 6]
};

let currentPeriod = 'all';

const ctx = document.getElementById('waterChart').getContext('2d');
const waterChart = new Chart(ctx, {
  type: 'line',
  data: buildChartData('all'),
  options: {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 14,
          font: { size: 12 },
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: 'rgba(26,79,114,0.92)',
        padding: 12,
        titleFont: { size: 13 },
        bodyFont: { size: 12 },
        callbacks: {
          label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y !== null ? ctx.parsed.y + ' L' : 'N/A'}`
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: { font: { size: 11 } }
      },
      y: {
        min: 0,
        suggestedMax: 420,
        title: {
          display: true,
          text: 'Litres per person per day',
          font: { size: 12 },
          color: '#7f8c8d'
        },
        grid: { color: 'rgba(0,0,0,0.06)' },
        ticks: {
          font: { size: 11 },
          callback: val => val + ' L'
        }
      }
    }
  }
});

function buildChartData(period) {
  const indices = periodSlices[period];
  return {
    labels: indices.map(i => waterData.labels[i]),
    datasets: waterData.datasets.map(ds => ({
      ...ds,
      data: indices.map(i => ds.data[i] !== undefined ? ds.data[i] : null)
    }))
  };
}

function updateChart(period) {
  currentPeriod = period;
  waterChart.data = buildChartData(period);
  waterChart.update('active');

  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.period === period);
  });
}

document.querySelectorAll('.period-btn').forEach(btn => {
  btn.addEventListener('click', () => updateChart(btn.dataset.period));
});

/* ------------------------------------------------------------------
   7. SCROLL-ACTIVATED NAV PILLS
   ------------------------------------------------------------------ */

const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-pills a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => observer.observe(s));

/* ------------------------------------------------------------------
   8. Custom Leaflet popup/marker CSS (injected)
   ------------------------------------------------------------------ */

const markerCSS = `
  .farm-pin {
    font-size: 1.5rem;
    line-height: 1;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.35));
    cursor: pointer;
    transition: transform 0.15s;
  }
  .farm-pin:hover { transform: scale(1.25); }
  .dam-pin {
    font-size: 1.4rem;
    line-height: 1;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
  }
  .hub-popup { font-size: 0.85rem; line-height: 1.5; max-width: 240px; }
  .hub-popup strong { display: block; margin-bottom: 3px; color: #1a4f72; }
  .zone-tag {
    display: inline-block;
    background: #eaf4fb;
    color: #2980b9;
    font-size: 0.72rem;
    padding: 1px 6px;
    border-radius: 8px;
    margin-bottom: 4px;
  }
  .leaflet-popup-content-wrapper { border-radius: 10px; box-shadow: 0 4px 16px rgba(0,0,0,0.15); }
`;

const styleEl = document.createElement('style');
styleEl.textContent = markerCSS;
document.head.appendChild(styleEl);
