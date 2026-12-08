import {
    Sun,
    CloudSun,
    Cloud,
    CloudFog,
    CloudDrizzle,
    CloudRain,
    CloudSnow,
    CloudLightning,
} from "lucide-react";
import { MapPin } from "lucide-react";
import { getWeatherDescription } from "../utils/weatherCodes";
import { getWeatherIcon } from "../utils/weatherCodes";
import useSettings from "../hooks/useSettings";
import { convertTemperature } from "../utils/temperature";

const weatherIcons = {
    "sun": Sun,
    "cloudSun": CloudSun,
    "cloud": Cloud,
    "cloudFog": CloudFog,
    "cloudDrizzle": CloudDrizzle,
    "cloudRain": CloudRain,
    "cloudSnow": CloudSnow,
    "cloudLightning": CloudLightning,
};

function formatLocalDate(timezone) {
    if (!timezone) {
        return "--";
    }

    return new Intl.DateTimeFormat("en-CA", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: timezone,
    }).format(new Date());
}

function getWeatherTheme(code) {
    if (code === 0 || code === 1) {
        return "weather-clear";
    }

    if (code === 2 || code === 3) {
        return "weather-cloudy";
    }

    if ([45, 48].includes(code)) {
        return "weather-fog";
    }

    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return "weather-rain";
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return "weather-snow";
    }

    if ([95, 96, 99].includes(code)) {
        return "weather-storm";
    }

    return "weather-default";
}



function WeatherOverview({ weather, city }) {
    const { temperatureUnit } = useSettings();

    function displayTemperature(value) {
        if (value === undefined || value === null) {
            return "--";
        }

        return Math.round(convertTemperature(value, temperatureUnit));
    }

    const WeatherIconName = weather
        ? getWeatherIcon(
            weather.current.weather_code,
            weather.current.is_day
        )
    : "cloudSun";

    const WeatherIcon = weatherIcons[WeatherIconName];

    return (
        <section className={`weather-overview ${weather ? getWeatherTheme(weather.current.weather_code) : "weather-default"}`}>
            <div className="weather-location">
                <MapPin size={18} />
                <span className="weather-city">
                    {city || "Weather Dashboard"}
                </span>
                <span className="weather-date">
                    {formatLocalDate(weather?.timezone)}
                </span>
            </div>

            <div className="weather-main">
                <div>
                    <p className="weather-condition">
                        {weather ? getWeatherDescription(weather.current.weather_code) : "--"}</p>
                    <h1 className="temperature">
                        {weather ? displayTemperature(weather.current.temperature_2m) : "--"}°
                        {temperatureUnit === "celsius" ? "C" : "F"}
                    </h1>

                    <p className="weather-description">
                        Feels like {weather ? displayTemperature(weather.current.apparent_temperature): "--"}°
                        {temperatureUnit === "celsius" ? "C" : "F"}
                    </p>
                    
                    <p className="weather-range">
                        H: {weather ? displayTemperature(weather.daily.temperature_2m_max[0]) : "--"}°
                        {temperatureUnit === "celsius" ? "C" : "F"}
                        &nbsp; L: {weather ? displayTemperature(weather.daily.temperature_2m_min[0]) : "--"}°
                        {temperatureUnit === "celsius" ? "C" : "F"}
                    </p>
                </div>
                <div className="weather-icon">
                    <WeatherIcon size={100} strokeWidth={1.2} />
                </div>
            </div>
        </section>
    );
}

export default WeatherOverview;