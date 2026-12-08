import { Droplets, Wind, Eye, Gauge } from "lucide-react";

function getHumidityDescription(value) {
    if (value <= 30) return "Dry air";
    if (value <= 60) return "Comfortable humidity";
    if (value <= 70) return "Slightly humid";
    return "High humidity";
}

function getWindDescription(value) {
    if (value <= 5) return "Calm conditions";
    if (value <= 20) return "Light breeze";
    if (value <= 40) return "Moderate winds";
    return "Strong winds";
}

function getVisibilityDescription(value) {
    if (value >= 10) return "Excellent visibility";
    if (value >= 5) return "Good visibility";
    if (value >= 2) return "Moderate visibility";
    return "Poor visibility";
}

function getPressureDescription(value) {
    if (value < 1000) return "Low pressure";
    if (value <= 1020) return "Normal pressure";
    return "High pressure";
}

function getHumidityColor(value) {
    if (value >= 70) return "#38bdf8";
    if (value >= 40) return "#60a5fa";
    return "#94a3b8";
}

function getWindColor(value) {
    if (value > 40) return "#f87171";
    if (value > 20) return "#fbbf24";
    return "#60a5fa";
}

function getVisibilityColor(value) {
    if (value >= 10) return "#4ade80";
    if (value >= 5) return "#60a5fa";
    if (value >= 2) return "#fbbf24";
    return "#f87171";
}

function getPressureColor(value) {
    if (value < 1000 || value > 1020) return "#fbbf24";
    return "#4ade80";
}

function WeatherMetrics({ weather }) {
    const metrics = [
        {
            label: "Humidity",
            value: weather ? `${Math.round(weather.current.relative_humidity_2m)}%` : "--",
            description: weather ? getHumidityDescription(weather.current.relative_humidity_2m) : "--",
            icon: Droplets,
            iconColor: weather ? getHumidityColor(weather.current.relative_humidity_2m) : "#94a3b8",
        },
        {
            label: "Wind Speed",
            value: weather ? `${Math.round(weather.current.wind_speed_10m)} km/h` : "--",
            description: weather ? getWindDescription(weather.current.wind_speed_10m) : "--",
            icon: Wind,
            iconColor: weather ? getWindColor(weather.current.wind_speed_10m) : "#94a3b8",
        },
        {
            label: "Visibility",
            value: weather ? `${(weather.current.visibility / 1000).toFixed(1)} km` : "--",
            description: weather ? getVisibilityDescription(weather.current.visibility / 1000) : "--",
            icon: Eye,
            iconColor: weather ? getVisibilityColor(weather.current.visibility / 1000) : "#94a3b8",
        },
        {
            label: "Pressure",
            value: weather ? `${Math.round(weather.current.surface_pressure)} hPa` : "--",
            description: weather ? getPressureDescription(weather.current.surface_pressure) : "--",
            icon: Gauge,
            iconColor: weather ? getPressureColor(weather.current.surface_pressure) : "#94a3b8",
        }
    ];
    
    return (
        <section className="weather-metrics">
            {metrics.map((metric) => {
                const Icon = metric.icon;

                return (
                    <div className="metric-card" key={metric.label}>
                        <div className="metric-header">
                            <span>{metric.label}</span>
                            <Icon size={22} color={metric.iconColor} />
                        </div>

                        <h3>{metric.value}</h3>

                        <p>{metric.description}</p>
                    </div>
                );
            })}
        </section>
    );
}

export default WeatherMetrics;