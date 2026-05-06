// --- Map Initialization ---
// Approximate coordinates for Cape Town
const map = L.map('map-container').setView([-33.9249, 18.4241], 11);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Dummy Zones Data (Polygons roughly representing areas)
const highDensityZone = L.polygon([
    [-33.98, 18.55],
    [-34.02, 18.55],
    [-34.02, 18.65],
    [-33.98, 18.65]
], { color: '#e53935', fillColor: '#ef5350', fillOpacity: 0.5 }); // Reddish for Informal settlements/High Density

const lowDensityZone = L.polygon([
    [-33.90, 18.40],
    [-33.95, 18.40],
    [-33.95, 18.48],
    [-33.90, 18.48]
], { color: '#43a047', fillColor: '#66bb6a', fillOpacity: 0.5 }); // Greenish for Suburbs/Low Density

// Urban Farming Hub Pins
const farms = [
    { coords: [-34.00, 18.60], name: 'Cape Flats Urban Farm Initiative' },
    { coords: [-33.93, 18.44], name: 'City Bowl Rooftop Gardens' }
];

const farmMarkers = farms.map(farm => L.marker(farm.coords).bindPopup(`<b>${farm.name}</b><br>Agro-ecological Hub`));

// Add layer group for pins
const farmLayer = L.layerGroup(farmMarkers).addTo(map);

// Initial state
highDensityZone.addTo(map);

// Toggles
document.getElementById('btn-high-density').addEventListener('click', (e) => {
    e.target.classList.add('active');
    document.getElementById('btn-low-density').classList.remove('active');
    if (map.hasLayer(lowDensityZone)) map.removeLayer(lowDensityZone);
    if (!map.hasLayer(highDensityZone)) highDensityZone.addTo(map);
});

document.getElementById('btn-low-density').addEventListener('click', (e) => {
    e.target.classList.add('active');
    document.getElementById('btn-high-density').classList.remove('active');
    if (map.hasLayer(highDensityZone)) map.removeLayer(highDensityZone);
    if (!map.hasLayer(lowDensityZone)) lowDensityZone.addTo(map);
});


// --- Chart Visualization ---
const ctx = document.getElementById('waterChart').getContext('2d');

// Data
const consumptionData = [
    { year: 'Before (2016)', usage: 1100, label: 'Millions liters/day' },
    { year: 'During (2018)', usage: 500, label: 'Millions liters/day' },
    { year: 'After (2020)', usage: 750, label: 'Millions liters/day' }
];

const dataConfig = {
    labels: ['City-wide Water Consumption'],
    datasets: [{
        label: 'Millions liters/day',
        data: [consumptionData[1].usage], // Starts at slider value 1 (During)
        backgroundColor: 'rgba(2, 119, 189, 0.6)',
        borderColor: 'rgba(2, 119, 189, 1)',
        borderWidth: 1
    }]
};

const waterChart = new Chart(ctx, {
    type: 'bar',
    data: dataConfig,
    options: {
        scales: {
            y: {
                beginAtZero: true,
                max: 1200
            }
        },
        plugins: {
            legend: { display: false }
        }
    }
});

// Slider interactivity
const slider = document.getElementById('year-slider');
const yearDisplay = document.getElementById('year-display');

const periods = [
    'Before 2018 (High usage, drought onset)',
    'During 2018 (The Crisis / Day Zero limits)',
    'After 2018 (Recovery and new habits)'
];

slider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    yearDisplay.innerText = periods[val];
    waterChart.data.datasets[0].data = [consumptionData[val].usage];
    waterChart.update();
});