// Map Logic using Leaflet.js

let map;
let markers = {};
let routeLines = [];

/**
 * Initializes the Leaflet map centered on IIIT Jabalpur.
 */
function initMap() {
    // Center accurately around IIIT Jabalpur campus
    map = L.map('campus-map', { maxZoom: 18 }).setView([23.1772, 80.0240], 16);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: '&copy; Esri',
        maxZoom: 18,
        maxNativeZoom: 17
    }).addTo(map);
    
    // Add markers for all locations
    campusLocations.forEach(loc => {
        addMarker(loc);
    });
}

/**
 * Adds a marker to the map with a popup.
 */
function addMarker(location) {
    // Create a custom marker with the location's image
    const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `<div class="marker-image-container"><img src="${location.imageUrl}" alt="${location.name}" class="marker-image" onerror="this.src='https://placehold.co/600x400/eeeeee/999999?text=Real+campus+photograph+unavailable'"></div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -20]
    });

    const marker = L.marker([location.lat, location.lng], { icon: customIcon }).addTo(map);
    
    const isVerified = location.imageSource && !location.imageSource.toLowerCase().includes('unavailable');
    
    // Custom popup content
    const popupContent = `
        <div class="map-popup">
            <img src="${location.imageUrl}" alt="${location.name}" onerror="this.src='https://placehold.co/600x400/eeeeee/999999?text=Real+campus+photograph+unavailable'">
            <h4>${location.name}</h4>
            <p style="margin: 0.2rem 0; font-size: 0.8rem; color: #64748b;">${location.category}</p>
            <p class="popup-source"><small>${isVerified ? '📷 Real Photo' : '⚠️ Photo Unavailable'}</small></p>
            <button class="btn btn-primary btn-sm" onclick="app.openLocationModal('${location.id}')">Details</button>
        </div>
    `;
    
    marker.bindPopup(popupContent);
    markers[location.id] = marker;
}

/**
 * Draws the calculated route on the map.
 */
function drawRoute(pathNodes) {
    // Clear previous route lines
    routeLines.forEach(line => map.removeLayer(line));
    routeLines = [];
    
    if (!pathNodes || pathNodes.length < 2) return;
    
    const latlngs = pathNodes.map(nodeId => {
        return [allNodes[nodeId].lat, allNodes[nodeId].lng];
    });
    
    // Draw the polyline with a modern styling
    const polyline = L.polyline(latlngs, {
        color: '#4f46e5',
        weight: 6,
        opacity: 0.8,
        lineJoin: 'round'
    }).addTo(map);
    
    routeLines.push(polyline);
    
    // Fit map bounds to the route
    map.fitBounds(polyline.getBounds(), { padding: [50, 50] });
}

/**
 * Highlights a specific location marker.
 */
function highlightLocation(locationId) {
    if (markers[locationId]) {
        markers[locationId].openPopup();
        map.setView(markers[locationId].getLatLng(), 17);
    }
}
