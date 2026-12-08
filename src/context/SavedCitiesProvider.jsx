import { useEffect, useState } from "react";
import SavedCitiesContext from "./SavedCitiesContext";

const MAX_SAVED_CITIES = 10;

function SavedCitiesProvider({ children }) {
    const [savedCities, setSavedCities] = useState(() => {
        const storedCities = localStorage.getItem("atmos-saved-cities");
        return storedCities ? JSON.parse(storedCities) : [];
    });

    const [saveMessage, setSaveMessage] = useState("");

    useEffect(() => {
        localStorage.setItem(
            "atmos-saved-cities",
            JSON.stringify(savedCities)
        );
    }, [savedCities]);

    function addCity(city) {
        const alreadySaved = savedCities.some(
            (savedCity) =>
                savedCity.latitude === city.latitude &&
                savedCity.longitude === city.longitude
        );

        if (alreadySaved) {
            setSaveMessage("");
            return;
        }

        if (savedCities.length >= MAX_SAVED_CITIES) {
            setSaveMessage(
                `You can only save up to ${MAX_SAVED_CITIES} cities. Remove a city to save another.`
            );
            return;
        }

        setSaveMessage("");
        setSavedCities((previousCities) => [...previousCities, city]);
    }

    function removeCity(latitude, longitude) {
        setSaveMessage("");

        setSavedCities((previousCities) =>
            previousCities.filter(
                (city) =>
                    city.latitude !== latitude ||
                    city.longitude !== longitude
            )
        );
    }

    return (
        <SavedCitiesContext.Provider 
            value={{
                savedCities,
                addCity,
                removeCity,
                saveMessage,
            }}
        >
            {children}
        </SavedCitiesContext.Provider>
    );
}

export default SavedCitiesProvider;