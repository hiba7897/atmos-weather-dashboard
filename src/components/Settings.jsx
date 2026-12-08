import useSettings from "../hooks/useSettings";

function Settings() {
    const { temperatureUnit, setTemperatureUnit } = useSettings();

    return (
        <section className="settings-page">
            <h2>Settings</h2>
            <div className="settings-card">
                <h3>Temperature Unit</h3>
                <p>
                    Choose how temperatures are displayed across Atmos.
                </p>
                <div className="temperature-options">
                    <button
                        type="button"
                        className={temperatureUnit === "celsius" ? "selected" : ""}
                        onClick={() => setTemperatureUnit("celsius")}
                    >
                        Celsius (°C)
                    </button>
                    <button
                        type="button"
                        className={temperatureUnit === "fahrenheit" ? "selected" : ""}
                        onClick={() => setTemperatureUnit("fahrenheit")}
                    >
                        Fahrenheit (°F)
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Settings;