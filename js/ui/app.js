// Main Application Logic & UI Interactions

const app = (function() {
    // DOM Elements
    let startSelect, destContainer, addDestBtn, findRouteBtn;
    let avoidCongestionCheckbox, accessibleRouteCheckbox;
    let routeResults, routeStepsContainer, routeDistanceEl, routeTimeEl;
    let locationsGrid;
    let modal, modalClose, modalImage, modalTitle, modalCategory, modalDesc, modalSource, modalNavigateBtn, modalViewMapBtn;
    
    // State
    let destinationCount = 1;
    let activeModalLocationId = null;

    function init() {
        cacheDOM();
        bindEvents();
        populateDropdowns();
        renderLocationCards();
        fetchWeather();
        
        // Initialize Map from map.js
        if (typeof initMap === 'function') {
            initMap();
        }
    }

    function cacheDOM() {
        startSelect = document.getElementById('start-location');
        destContainer = document.getElementById('destinations-container');
        addDestBtn = document.getElementById('add-destination-btn');
        findRouteBtn = document.getElementById('find-route-btn');
        
        avoidCongestionCheckbox = document.getElementById('avoid-congestion');
        accessibleRouteCheckbox = document.getElementById('accessible-route');
        
        routeResults = document.getElementById('route-results');
        routeStepsContainer = document.getElementById('route-steps');
        routeDistanceEl = document.getElementById('route-distance');
        routeTimeEl = document.getElementById('route-time');
        
        locationsGrid = document.getElementById('locations-grid');
        
        modal = document.getElementById('location-modal');
        modalClose = document.getElementById('close-modal');
        modalImage = document.getElementById('modal-image');
        modalTitle = document.getElementById('modal-title');
        modalCategory = document.getElementById('modal-category');
        modalDesc = document.getElementById('modal-description');
        modalSource = document.getElementById('modal-image-source');
        modalNavigateBtn = document.getElementById('modal-navigate-btn');
        modalViewMapBtn = document.getElementById('modal-view-map-btn');
    }

    function bindEvents() {
        addDestBtn.addEventListener('click', addDestinationField);
        findRouteBtn.addEventListener('click', handleFindRoute);
        modalClose.addEventListener('click', closeModal);
        modalNavigateBtn.addEventListener('click', handleNavigateFromModal);
        modalViewMapBtn.addEventListener('click', handleViewMapFromModal);
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Smooth scroll for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Theme Selector
        const themeSelector = document.getElementById('theme-selector');
        if (themeSelector) {
            themeSelector.addEventListener('change', (e) => {
                const theme = e.target.value;
                if (theme === 'default') {
                    document.documentElement.removeAttribute('data-theme');
                } else {
                    document.documentElement.setAttribute('data-theme', theme);
                }
            });
        }
    }

    function populateDropdowns() {
        let optionsHTML = '<option value="" disabled selected>Select location ▼</option>';
        // Sort locations alphabetically
        const sortedLocs = [...campusLocations].sort((a, b) => a.name.localeCompare(b.name));
        
        sortedLocs.forEach(loc => {
            optionsHTML += `<option value="${loc.id}">${loc.name} - ${loc.category}</option>`;
        });
        
        startSelect.innerHTML = optionsHTML.replace('Select location', 'Select starting location');
        document.getElementById('end-location-1').innerHTML = optionsHTML.replace('Select location', 'Select destination');
    }

    function addDestinationField() {
        destinationCount++;
        const newGroup = document.createElement('div');
        newGroup.className = 'input-group destination-group';
        
        const label = document.createElement('label');
        label.setAttribute('for', `end-location-${destinationCount}`);
        label.textContent = `TO (${destinationCount}):`;
        
        const select = document.createElement('select');
        select.className = 'end-location';
        select.id = `end-location-${destinationCount}`;
        select.innerHTML = startSelect.innerHTML.replace('Select starting location', 'Select destination');
        
        newGroup.appendChild(label);
        newGroup.appendChild(select);
        destContainer.appendChild(newGroup);
    }

    function handleFindRoute() {
        const startId = startSelect.value;
        const destSelects = document.querySelectorAll('.end-location');
        const destIds = [];
        
        destSelects.forEach(sel => {
            if (sel.value) destIds.push(sel.value);
        });
        
        if (!startId || destIds.length === 0) {
            alert('Please select a starting location and at least one destination.');
            return;
        }
        
        const avoidCongestion = avoidCongestionCheckbox.checked;
        const accessibleRoute = accessibleRouteCheckbox.checked;
        
        // Calculate route using logic from routing.js
        const result = calculateRoute(startId, destIds, avoidCongestion, accessibleRoute);
        
        if (result && result.path && result.path.length > 0) {
            displayRouteResults(result.path, result.distance, result.time);
            drawRoute(result.path); // from map.js
            
            // Scroll to map
            document.getElementById('map-section').scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('No valid route could be found matching your criteria.');
        }
    }

    function displayRouteResults(pathNodes, distance, time) {
        routeResults.classList.remove('hidden');
        routeStepsContainer.innerHTML = '';
        
        // We only want to show the actual named locations in the steps, not hidden path nodes
        const locationSteps = pathNodes.filter(nodeId => allNodes[nodeId].isLocation);
        
        locationSteps.forEach((nodeId, index) => {
            const loc = allNodes[nodeId];
            const stepEl = document.createElement('div');
            stepEl.className = 'route-step-item';
            
            let icon = index === 0 ? '🟢' : (index === locationSteps.length - 1 ? '🔴' : '🟡');
            
            stepEl.innerHTML = `
                <span class="step-icon">${icon}</span>
                <span class="step-text">${loc.name}</span>
            `;
            routeStepsContainer.appendChild(stepEl);
            
            if (index < locationSteps.length - 1) {
                const arrowEl = document.createElement('div');
                arrowEl.style.marginLeft = '0.4rem';
                arrowEl.style.color = 'var(--text-muted)';
                arrowEl.innerHTML = '↓';
                routeStepsContainer.appendChild(arrowEl);
            }
        });
        
        routeDistanceEl.textContent = distance >= 1000 ? `${(distance/1000).toFixed(2)} km` : `${distance} m`;
        routeTimeEl.textContent = `${time} min`;
    }

    function renderLocationCards() {
        locationsGrid.innerHTML = '';
        
        campusLocations.forEach(loc => {
            const card = document.createElement('div');
            card.className = 'location-card';
            
            const isVerified = loc.imageSource && !loc.imageSource.toLowerCase().includes('unavailable');
            
            card.innerHTML = `
                <img src="${loc.imageUrl}" alt="${loc.name}" loading="lazy" onerror="this.src='https://placehold.co/600x400/eeeeee/999999?text=Real+campus+photograph+unavailable'">
                <div class="location-info">
                    <span class="category-badge">${loc.category}</span>
                    <div class="photo-source-badge ${isVerified ? 'verified' : ''}">
                        <span>${isVerified ? '✓ Verified Real Photo' : '⚠️ Photo Unavailable'}</span>
                    </div>
                    <h3>${loc.name}</h3>
                    <p>${loc.description}</p>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="app.setAsDestination('${loc.id}')">Navigate Here</button>
                        <button class="btn btn-secondary" onclick="app.openLocationModal('${loc.id}')">Details</button>
                    </div>
                </div>
            `;
            locationsGrid.appendChild(card);
        });
    }

    function setAsDestination(locationId) {
        // Reset destination fields to 1
        destContainer.innerHTML = '';
        destinationCount = 0;
        addDestinationField();
        
        const firstDestSelect = document.getElementById('end-location-1');
        firstDestSelect.value = locationId;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openLocationModal(locationId) {
        const loc = campusLocations.find(l => l.id === locationId);
        if (!loc) return;
        
        activeModalLocationId = locationId;
        
        modalImage.onerror = function() {
            this.src = 'https://placehold.co/600x400/eeeeee/999999?text=Real+campus+photograph+unavailable';
        };
        modalImage.src = loc.imageUrl;
        modalTitle.textContent = loc.fullName;
        modalCategory.textContent = loc.category;
        modalDesc.textContent = loc.description;
        if (modalSource) {
            modalSource.textContent = loc.imageSource || 'Unavailable (Real campus photograph unavailable)';
        }
        
        modal.classList.remove('hidden');
    }

    function closeModal() {
        modal.classList.add('hidden');
        activeModalLocationId = null;
    }

    function handleNavigateFromModal() {
        closeModal();
        if (activeModalLocationId) {
            setAsDestination(activeModalLocationId);
        }
    }

    function handleViewMapFromModal() {
        closeModal();
        if (activeModalLocationId) {
            highlightLocation(activeModalLocationId); // from map.js
            document.getElementById('map-section').scrollIntoView({ behavior: 'smooth' });
        }
    }

    async function fetchWeather() {
        try {
            // Open-Meteo API for Dumna, Jabalpur
            const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=23.1765&longitude=80.0205&current_weather=true');
            const data = await response.json();
            
            if (data && data.current_weather) {
                const temp = data.current_weather.temperature;
                const code = data.current_weather.weathercode;
                
                document.getElementById('weather-temp').textContent = `${temp}°C`;
                
                let icon = '🌤️';
                let desc = 'Clear';
                
                if (code <= 3) { desc = 'Mostly Clear'; icon = '☀️'; }
                else if (code <= 48) { desc = 'Cloudy'; icon = '☁️'; }
                else if (code <= 67) { desc = 'Rain'; icon = '🌧️'; }
                else if (code <= 77) { desc = 'Snow'; icon = '❄️'; }
                else if (code <= 99) { desc = 'Thunderstorm'; icon = '⛈️'; }
                
                document.querySelector('.weather-icon').textContent = icon;
                document.getElementById('weather-desc').textContent = desc;
            }
        } catch (error) {
            console.error("Failed to fetch weather data:", error);
            document.getElementById('weather-desc').textContent = "Weather offline";
        }
    }

    // Public API
    return {
        init,
        openLocationModal,
        setAsDestination
    };
})();

// Initialize App when DOM is loaded
document.addEventListener('DOMContentLoaded', app.init);
