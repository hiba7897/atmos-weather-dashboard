import { Sunrise, Sunset, Sun } from "lucide-react";

function formatTime(timeString) {
    if (!timeString) {
        return "--";
    }

    const timePart = timeString.split("T")[1];
    const [hours, minutes] = timePart.split(":").map(Number);

    const date = new Date();
    date.setHours(hours, minutes, 0 , 0);

    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });
}

function getDaylightDuration(sunrise, sunset) {
    if (!sunrise || !sunset) {
        return "--";
    }

    const getMinutes = (timeString) => {
        const [hours, minutes] = timeString.split("T")[1].split(":").map(Number);

        return hours * 60 + minutes;
    };

    const difference = getMinutes(sunset) - getMinutes(sunrise);

    const hours = Math.floor(difference / 60);
    const minutes = difference % 60;

    return `${hours}h ${minutes}m`;
}

function SunSchedule( {weather }) {
    const sunrise = weather?.daily?.sunrise?.[0];
    const sunset = weather?.daily?.sunset?.[0];
    
    return (
        <section className="sun-schedule">
            <h2>Sunrise & Sunset</h2>
            <div className="sun-times">
                <div className="sun-time-card">
                    <Sunrise size={30} />
                    <div>
                        <p>Sunrise</p>
                        <h3>{formatTime(sunrise)}</h3>
                    </div>
                </div>

                <div className="sun-time-card">
                    <Sunset size={30} />
                    <div>
                        <p>Sunset</p>
                        <h3>{formatTime(sunset)}</h3>
                    </div>
                </div>
            </div>

            <div className="daylight-info">
                <div className="daylight-header">
                    <span>Daylight Duration</span>
                    <strong>{getDaylightDuration(sunrise, sunset)}</strong>
                </div>

                <div className="daylight-track">
                    <div className="daylight-progress"></div>
                </div>

                <div className="daylight-footer">
                    <span><Sun size={14} /> Sunrise</span>
                    <span>Sunset</span>
                </div>
            </div>
        </section>
    );
}

export default SunSchedule;