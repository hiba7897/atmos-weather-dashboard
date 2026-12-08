import { useState, useEffect } from "react";
import SettingsContext from "./SettingsContext";

function SettingsProvider({ children }) {
    const [temperatureUnit, setTemperatureUnit] = useState(() => {
        const savedUnit = localStorage.getItem("atmos-temperature-unit");

        return savedUnit || "celsius";
    });

    useEffect(() => {
        localStorage.setItem(
            "atmos-temperature-unit",
            temperatureUnit
        );
    }, [temperatureUnit]);

    return (
        <SettingsContext.Provider
            value={{
                temperatureUnit,
                setTemperatureUnit,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
}

export default SettingsProvider;