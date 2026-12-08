
import {
    Sun,
    CloudSun,
    Cloud,
    CloudRain,
    CloudDrizzle,
} from "lucide-react";

import { getWeatherDescription } from "../utils/weatherCodes";
import useSettings from "../hooks/useSettings";
import { convertTemperature } from "../utils/temperature";

function WeatherIcon({ code }) {
    if (code === 0) {
        return <Sun size={24} />;
    }

    if (code === 1 || code === 2) {
        return <CloudSun size={24} />;
    }

    if (code === 3 || code === 45 || code === 48) {
        return <Cloud size={24} />;
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return <CloudDrizzle size={24} />;
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) {
        return <CloudRain size={24} />;
    }

    return <Cloud size={24} />;
}

function formatDay(dateString, index) {
    if (index === 0) return "Today";

    const [year, month, day] = dateString.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    return date.toLocaleDateString("en-US", {
        weekday: "long",
    });
}

function WeeklyForecast({ weather }) {
    const { temperatureUnit } = useSettings();

    function displayTemperature(value) {
        if (value === undefined || value === null) {
            return "--";
        }

        return Math.round(convertTemperature(value, temperatureUnit));
    }

    const daily = weather?.daily;

    const weeklyData = daily
        ? daily.time.map((date, index) => ({
            date,
            day: formatDay(date, index),
            condition: getWeatherDescription(
                daily.weather_code[index]
            ),
            high: `${displayTemperature(daily.temperature_2m_max[index])}°`,
            low: `${displayTemperature(daily.temperature_2m_min[index])}°`,
            weatherCode: daily.weather_code[index],
        }))
        : [];

    return (
        <section className="weekly-section">
            <h2>7-Day Forecast</h2>

            <div className="weekly-list">
                {weeklyData.length > 0 ? (
                    weeklyData.map((day) => (
                        <div className="weekly-row" key={day.date}>
                            <span className="weekly-day">
                                {day.day}
                            </span>

                            <div className="weekly-condition">
                                <WeatherIcon code={day.weatherCode} />
                                <span>{day.condition}</span>
                            </div>

                            <div className="weekly-temperature">
                                <strong>
                                    {day.high}{temperatureUnit === "celsius" ? "C" : "F"}
                                </strong>
                                <span>
                                    {day.low}{temperatureUnit === "celsius" ? "C" : "F"}
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>Loading weekly forecast...</p>
                )}
            </div>
        </section>
    );
}

export default WeeklyForecast;
