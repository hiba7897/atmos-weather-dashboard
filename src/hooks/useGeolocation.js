import { useState, useCallback } from "react";

function useGeolocation() {
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const getLocation = useCallback(() => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser.");
            return;
        }

        setLoading(true);
        setError("");

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });

                setLoading(false);
            },
            (err) => {
                let errorMessage = "Unable to retrieve your location.";

                if (err.code === 1) {
                    errorMessage = "Location permission was denied. Please allow location access in your browser.";
                } else if (err.code === 2) {
                    errorMessage = "Your location is currently unavailable.";
                } else if (err.code === 3) {
                    errorMessage = "Location request timed out. Please try again.";
                }

                setError(errorMessage);
                setLoading(false);
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 0,
            }
        );
    }, []);

    return {
        location,
        loading,
        error,
        getLocation,
    };
}

export default useGeolocation;