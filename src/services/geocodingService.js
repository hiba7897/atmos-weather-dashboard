const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function searchCity(city) {
    const params = new URLSearchParams({
        name: city,
        count: "5",
        language: "en",
        format: "json",
    });

    const response = await fetch(
        `${GEOCODING_URL}?${params}`
    );

    if (!response.ok) {
        throw new Error("Unable to search for this city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please try another city.");
    }

    return data.results;
}

