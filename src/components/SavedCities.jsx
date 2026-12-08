import useSavedCities from "../hooks/useSavedCities";
import { MapPin } from "lucide-react";

function SavedCities({ onCitySelect }) {
    const { savedCities, removeCity } = useSavedCities();

    return (
        <section className="forecast-section saved-cities-section">
            <h2>Saved Cities ({savedCities.length})</h2>

            {savedCities.length === 0 ? (
                <div className="saved-cities-empty">
                    <MapPin size={32} />
                    <h3>No saved cities yet</h3>
                    <p>
                        Search for a city and save it to keep track of its weather.
                    </p>
                </div>
            ) : (
                <div>
                    {savedCities.map((city) => (
                        <div key={`${city.latitude}-${city.longitude}`}>
                            <h3>{city.name}</h3>
                            <p>
                                {city.admin1 
                                    ? `${city.admin1}, `
                                    : ""}
                                {city.country}
                            </p>
                            <button
                                onClick={() => onCitySelect(city)}
                            >
                                View Weather
                            </button>
                            <button 
                                onClick={() => 
                                    removeCity(
                                        city.latitude,
                                        city.longitude
                                    )
                                }
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default SavedCities;