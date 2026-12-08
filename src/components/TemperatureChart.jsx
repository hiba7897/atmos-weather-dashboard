
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";
import useSettings from "../hooks/useSettings";
import { convertTemperature } from "../utils/temperature";

function TemperatureChart({ weather }) {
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
        return <p>Loading temperature chart...</p>;
    }

    const currentIndex = hourly.time.findIndex(
        (time) => time >= currentTime
    );

    if (currentIndex === -1) {
        return <p>Temperature data unavailable.</p>;
    }

    const chartData = hourly.time
        .slice(currentIndex, currentIndex + 24)
        .map((time, index) => {
            const dataIndex = currentIndex + index;

            return {
                time: new Date(time).toLocaleTimeString([], {
                    hour: "numeric",
                }),
                temperature: displayTemperature(
                    hourly.temperature_2m[dataIndex]
                ),
            };
        });

    return (
        <section className="forecast-section">
            <h2>24-Hour Temperature</h2>

            <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} accessibilityLayer>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.1)"
                        />

                        <XAxis
                            dataKey="time"
                            stroke="#94a3b8"
                            interval="preserveStartEnd"
                        />

                        <YAxis
                            stroke="#94a3b8"
                            unit={temperatureUnit === "celsius" ? "°C" : "°F"}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#172554",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: "10px",
                                color: "#ffffff",
                            }}
                            labelFormatter={(label) => `Time: ${label}`}
                            formatter={(value) => [
                                `${value}°${temperatureUnit === "celsius" ? "C" : "F"}`,
                                "Temperature",
                            ]}
                        />

                        <Line
                            type="monotone"
                            dataKey="temperature"
                            stroke="#60a5fa"
                            strokeWidth={3}
                            dot={{ r: 4, fill: "#60a5fa" }}
                            activeDot={{ r: 7 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}

export default TemperatureChart;
