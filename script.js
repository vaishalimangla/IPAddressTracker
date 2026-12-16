const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const errorMessage = document.getElementById('error-message');
const ipPattern = /^\d{1,3}(\.\d{1,3}){3}$/;
const apiKey = 'at_NGgVEGFGvRflTw2f7DiuPqfYw4AwE';
//const baseURL = `https://ipify.org?apiKey=${apiKey}`;

import {LeafletMap, TileLayer, Marker,Popup} from 'leaflet';
//import 'leaflet/styles.css';
const map = new LeafletMap('map').setView([35.7915, -78.7811], 13);
const marker = new Marker([35.7915, -78.7811]).addTo(map);
let endpoint = `https://geo.ipify.org/api/v2/country?apiKey=${apiKey}`;
  const response = await fetch(endpoint);
  const data = await response.json();

new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org">OpenStreetMap</a>'
}).addTo(map);
marker.bindPopup("<b>Hello world!</b><br>I am a popup.").openPopup();

// interface IPData {
//   ip: string;
//   location: {
//     city: string;
//     region: string;
//     postalCode: string;
//     timezone: string;
//     lat: number;
//     lng: number;
//   };
//   isp: string;
// }

/**
 * Fetches IP or Domain data from IPify
 */
function updateUI(data) {
  document.getElementById('ip-address').textContent = data.ip;
  document.getElementById('location').textContent = `${data.location.city}, ${data.location.region} ${data.location.postalCode}`;
  document.getElementById('timezone').textContent = `UTC ${data.location.timezone}`;
  document.getElementById('isp').textContent = data.isp;

  const { lat, lng } = data.location;
  map.setView([lat, lng], 13);
  marker.setLatLng([lat, lng]);
}
async function fetchIPData(query = '') {
  try {
    if (query) {
      endpoint += `&ipAddress=${query}`;
    }

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error('Could not find location for that IP address.');
    }

    const data = await response.json();
    updateUI(data);
  } catch (error) {
    console.error('Error fetching IP data:', error);
    errorMessage.textContent = error.message;
  }
}

// Handle form submission
searchForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const query = searchInput.value.trim();

  if (!ipPattern.test(query)) {
    errorMessage.textContent = 'Please enter a valid IP address (e.g., 192.168.1.1).';
    return;
  }

  errorMessage.textContent = '';
  fetchIPData(query); // Matches your function name now
});

// Load user's own IP on initial page load
fetchIPData();
