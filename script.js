document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const locationStatus = document.getElementById('locationStatus');
    const latInput = document.getElementById('latitude');
    const longInput = document.getElementById('longitude');

    // Function to update location status UI
    const updateStatus = (message, type = 'normal') => {
        locationStatus.innerHTML = message;
        locationStatus.className = 'location-status';
        if (type === 'success') locationStatus.classList.add('success-location');
        if (type === 'error') locationStatus.classList.add('error-location');
    };

    // Get Location
    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const long = position.coords.longitude;
                
                latInput.value = lat;
                longInput.value = long;
                
                // Optional: You could fetch city name here if you had an API key
                // For now, we just show success
                updateStatus(`✓ Location detected (${lat.toFixed(2)}, ${long.toFixed(2)})`, 'success');
            },
            (error) => {
                let errorMsg = "Location access denied or unavailable.";
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMsg = "User denied the request for Geolocation.";
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMsg = "Location information is unavailable.";
                        break;
                    case error.TIMEOUT:
                        errorMsg = "The request to get user location timed out.";
                        break;
                }
                updateStatus(`⚠ ${errorMsg}`, 'error');
                console.error("Geolocation error:", error);
            }
        );
    } else {
        updateStatus("Geolocation is not supported by this browser.", 'error');
    }

    // Handle Login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const latitude = latInput.value;
        const longitude = longInput.value;

        console.log("Login Attempt:", {
            username,
            location: latitude && longitude ? { latitude, longitude } : "Not detected"
        });

        alert(`Login successful for ${username}!\nLocation: ${latitude ? `${latitude}, ${longitude}` : 'Not detected'}`);
    });
});
