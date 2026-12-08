import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

function PrecipitationChart({ weather }) {
    const hourly = weather?.hourly;
    const currentTime = weather?.current?.time;

    if (!hourly || ! currentTime) {
        return <p>Loading precipitation chart...</p>;
    }

    const currentIndex = hourly.time.findIndex(
        (time) => time >= currentTime
    );

    if (currentIndex === -1) {
        return <p>Precipitation data unavailable.</p>;
    }

    const chartData = hourly.time
        .slice(currentIndex, currentIndex + 24)
        .map((time, index) => {
            const dataIndex = currentIndex + index;

            return {
                time: new Date(time).toLocaleTimeString([], {
                    hour: "numeric",
                }),
                probability: hourly.precipitation_probability[dataIndex] ?? 0,
            };
        });
    
    return (
        <section className="forecast-section">
            <h2>24-Hour Precipitation Probability</h2>

            <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} accessibilityLayer>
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
                            domain={[0, 100]}
                            stroke="#94a3b8"
                            unit="%"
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
                                `${value}%`,
                                "Rain probability",
                            ]}
                        />

                        <Bar
                            dataKey="probability"
                            fill="#38bdf8"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}

export default PrecipitationChart;
