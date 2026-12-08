export function convertTemperature(celsius, unit) {
    if (unit === "fahrenheit") {
        return (celsius * 9) / 5 + 32;
    }
    return celsius;
}