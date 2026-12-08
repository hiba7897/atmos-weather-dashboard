
import { Sun, CloudSun, Cloud, CloudRain } from "lucide-react";
import useSettings from "../hooks/useSettings";
import { convertTemperature } from "../utils/temperature";

function HourIcon({ code }) {
    if (code === 0) {
        return <Sun size={30} />;
    }

    if (code === 1 || code === 2) {
        return <CloudSun size={30} />;
    }

    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) {
        return <CloudRain size={30} />;
    }

    if ([3, 45, 48, 71, 73, 75, 77, 85, 86].includes(code)) {
        return <Cloud size={30} />;
    }

    return <Cloud size={30} />;
}

function formatHour(timeString) {
    const time = timeString.split("T")[1];
    const [hours, minutes] = time.split(":").map(Number);

    const date = new Date();
    date.setHours(hours, minutes, 0, 0);

    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });
}

function HourlyForecast({ weather }) {
    const { temperatureUnit } = useSettings();

    function displayTemperature(value) {
        if (value === undefined || value === null) {
            return "--";
        }

        return Math.round(convertTemperature(value, temperatureUnit));
    }

    const hourly = weather?.hourly;

    const currentTime = weather?.current?.time;

    const currentIndex = hourly
        ? hourly.time.findIndex((time) => time >= currentTime)
        : -1;

    const startIndex = Math.max(0, currentIndex);

    const forecastHours = hourly && currentIndex !== -1
        ? hourly.time.slice(startIndex, startIndex + 6)
        : [];

    return (
        <section className="forecast-section">
            <h2>Hourly Forecast</h2>

            <div className="hourly-forecast">
                {forecastHours.length > 0 ? (
                    forecastHours.map((time, index) => {
                        const dataIndex = startIndex + index;

                        const temperature = hourly.temperature_2m[dataIndex];
                        const weatherCode = hourly.weather_code[dataIndex];
                        const precipitation = hourly.precipitation_probability[dataIndex];

                        return (
                            <div className="hourly-card" key={time}>
                                <p>
                                    {index === 0 ? "Now" : formatHour(time)}
                                </p>

                                <HourIcon code={weatherCode} />

                                <h3>
                                    {displayTemperature(temperature)}°
                                    {temperatureUnit === "celsius" ? "C" : "F"}
                                </h3>
                                <p className="precipitation">
                                    {precipitation ?? 0}% rain
                                </p>
                            </div>
                        );
                    })
                ) : (
                    <p>Loading hourly forecast...</p>
                )}
            </div>
        </section>
    );
}

export default HourlyForecast;
