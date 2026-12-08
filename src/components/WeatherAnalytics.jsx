import useSettings from "../hooks/useSettings";
import { convertTemperature } from "../utils/temperature";

function WeatherAnalytics({ weather }) {
    const { temperatureUnit } = useSettings();

    function displayTemperature(value) {
        if (value === undefined || value === null) {
            return "--";
        }

        return Math.round(convertTemperature(value, temperatureUnit));
    }

    const hourly = weather?.hourly;
    const currentTime = weather?.current?.time;

    if (!hourly || !currentTime) {
        return <p>Loading weather analytics ...</p>;
    }

    const currentIndex = hourly.time.findIndex(
        (time) => time >= currentTime
    );

    if (currentIndex === -1) {
        return <p>Weather analytics unavailable.</p>;
    }

    const temperatures = hourly.temperature_2m.slice(
        currentIndex, currentIndex + 24
    );

    const precipitation = hourly.precipitation_probability.slice(
        currentIndex, currentIndex + 24
    );

    const averageTemperature = displayTemperature(
        temperatures.reduce((total, temp) => total + temp, 0) / temperatures.length 
    );

    const highestTemperature = displayTemperature(Math.max(...temperatures));
    const lowestTemperature = displayTemperature(Math.min(...temperatures));
    const highestPrecipitation = Math.max(...precipitation);

    const analytics = [
        {
            label: "Average Temperature",
            value: `${averageTemperature}°${temperatureUnit === "celsius" ? "C" : "F"}`,
        },
        {
            label: "Highest Temperature",
            value: `${Math.round(highestTemperature)}°${temperatureUnit === "celsius" ? "C" : "F"}`,
        },
        {
            label: "Lowest Temperature",
            value: `${Math.round(lowestTemperature)}°${temperatureUnit === "celsius" ? "C" : "F"}`,
        },
        {
            label: "Highest Rain Probability",
            value: `${highestPrecipitation}%`,
        },
    ];

    return (
        <section className="forecast-section">
            <h2>Weather Analytics</h2>
            <div className="weather-analytics">
                {analytics.map((item) => (
                    <div className="metric-card" key={item.label}>
                        <p>{item.label}</p>
                        <h3>{item.value}</h3>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WeatherAnalytics;