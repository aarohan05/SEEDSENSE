document.addEventListener('DOMContentLoaded', () => {
    // === Get DOM Elements ===
    const getLocationBtn = document.getElementById('getLocationBtn');
    const stateListItems = document.querySelectorAll('#state-list li');
    const confirmLocationBtn = document.getElementById('confirmLocationBtn');

    // === State Variables ===
    let selectedLocation = null; // To store the chosen location's data

    // === Initialize UI State ===
    confirmLocationBtn.disabled = true; // Button starts disabled

    // === Initialize Map ===
    const map = L.map('map').setView([20.5937, 78.9629], 5);
    let currentMarker = null;
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    // === Helper Function to Update Map and UI State ===
    function updateMapView(lat, lon, zoom, name) {
        map.setView([lat, lon], zoom);
        if (currentMarker) map.removeLayer(currentMarker);
        
        // **FIXED THIS LINE**: Added backticks (`) around the HTML
        currentMarker = L.marker([lat, lon]).addTo(map)
            .bindPopup(`<b>${name}</b>`)
            .openPopup();

        // Store the selected location data
        selectedLocation = { lat, lon, name };
        
        // Enable the confirm button
        confirmLocationBtn.disabled = false;
    }

    // === Event Listener for "Get My Location" Button ===
    getLocationBtn.addEventListener('click', () => {
        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            updateMapView(latitude, longitude, 13, 'Your Current Location');
            
            const currentActive = document.querySelector('#state-list li.active');
            if(currentActive) currentActive.classList.remove('active');
        }, () => {
            alert('Could not get your location. Please ensure you have granted permission.');
        });
    });

    // === Event Listeners for State List ===
    stateListItems.forEach(item => {
        item.addEventListener('click', () => {
            const currentActive = document.querySelector('#state-list li.active');
            if (currentActive) currentActive.classList.remove('active');
            item.classList.add('active');

            const lat = parseFloat(item.dataset.lat);
            const lon = parseFloat(item.dataset.lon);
            const stateName = item.textContent;

            updateMapView(lat, lon, 7, stateName);
        });
    });

    // === Event Listener for Confirm Button ===
    confirmLocationBtn.addEventListener('click', () => {
        if (selectedLocation) {
            // Save data to sessionStorage to be used on the next page
            sessionStorage.setItem('selectedLocation', JSON.stringify(selectedLocation));
            
            // Redirect to the new recommendations page
            window.location.href = 'recommendations.html';
        }
    });
});