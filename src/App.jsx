import {useState, useEffect, useRef, lazy, Suspense } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import WeatherOverview from "./components/WeatherOverview";
import WeatherMetrics from "./components/WeatherMetrics";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import SunSchedule from "./components/SunSchedule";
import useSavedCities from "./hooks/useSavedCities";
import SavedCities from "./components/SavedCities";
import useGeolocation from "./hooks/useGeolocation";
import Settings from "./components/Settings";

import { getWeather } from "./services/weatherService";
import { searchCity } from "./services/geocodingService";

const TemperatureChart = lazy(() =>
  import("./components/TemperatureChart")
);

const PrecipitationChart = lazy(() =>
  import("./components/PrecipitationChart")
);

const WeatherAnalytics = lazy(() =>
  import("./components/WeatherAnalytics")
);

function App() {
  const { savedCities, addCity, saveMessage } = useSavedCities();
  const [activePage, setActivePage] = useState("dashboard");

  const { 
    location,
    loading: locationLoading,
    error: locationError,
    getLocation 
  } = useGeolocation();

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [city, setCity] = useState("Toronto, Ontario, Canada");
  const [searchQuery, setSearchQuery] = useState("");

  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);

  const searchRequestId = useRef(0);

  function handleClearSearchResults() {
    setSearchResults([]);
  }

  function handleSearchInputChange(value) {
    searchRequestId.current++;
    setSearchQuery(value);
    setSearchResults([]);
    setSearchError(null);
    setSearching(false);
  }

  async function handleCitySearch(query) {
    const requestId = ++searchRequestId.current;

    try {
        setSearching(true);
        setSearchError(null);
        setSearchResults([]);

        const results = await searchCity(query);

        // Only display results from the latest request
        if (requestId === searchRequestId.current) {
            setSearchResults(results);
        }
    } catch (err) {
        // Only display errors from the latest request
        if (requestId === searchRequestId.current) {
            setSearchError(err.message);
        }
    } finally {
        // Only the latest request can stop the searching indicator
        if (requestId === searchRequestId.current) {
            setSearching(false);
        }
    }
  } 

  async function handleCitySelect(selectedCity) {
    try {
      setLoading(true);
      setError(null);

      const data = await getWeather(
        selectedCity.latitude,
        selectedCity.longitude
      );

      setWeather(data);

      setCity(
        [
          selectedCity.name,
          selectedCity.admin1,
          selectedCity.country,
        ]
        .filter(Boolean)
        .join(", ")
      );

      setSearchResults([]);
      setSearchQuery("");
      setSearchError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleUseMyLocation() {
    getLocation();
  }

  useEffect(() => {
    async function fetchWeather() {
      try {
        setLoading(true);
        setError(null);

        const data = await getWeather(43.6532, -79.3832);

        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, []);

  useEffect(() => {
    if (!location) {
      return;
    }

    async function fetchLocationWeather() {
      try {
        setLoading(true);
        setError(null);

        const data = await getWeather(
          location.latitude,
          location.longitude
        );

        setWeather(data);
        setCity("My Current Location");
        setActivePage("dashboard");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLocationWeather();
  }, [location]);

  return (
    <div className="app">
      <Sidebar 
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <div className="main-content">
        <Header 
          city={city}
          onSearch={handleCitySearch}
          onUseMyLocation={handleUseMyLocation}
          locationLoading={locationLoading}
          locationError={locationError}
          searchResults={searchResults}
          searching={searching}
          searchError={searchError}
          onCitySelect={handleCitySelect}
          searchQuery={searchQuery}
          onSearchChange={handleSearchInputChange}
          onClearResults={handleClearSearchResults}
          onSaveCity={addCity}
          savedCities={savedCities}
          saveMessage={saveMessage}
        />

        <main>
          {loading ? (
            <p className="status-message">
              Loading weather data... 
            </p>
          ) : error ? (
            <p className="status-message">
              Unable to load weather data: {error}
            </p>
          ) : (
            <>
              {activePage === "dashboard" && (
                <>
                  <WeatherOverview weather={weather} city={city} />
                  <WeatherMetrics weather={weather} />
                  <HourlyForecast weather={weather} />

                  <Suspense 
                    fallback={
                      <p className="status-message">
                        Loading weather charts...
                      </p>
                    }
                  >
                    <TemperatureChart weather={weather} />
                    <PrecipitationChart weather={weather} />
                    <WeatherAnalytics weather={weather} />
                  </Suspense>

                  <WeeklyForecast weather={weather} />
                  <SunSchedule weather={weather} />
                  <SavedCities onCitySelect={handleCitySelect} />
                </>
              )}
              
              {activePage === "savedCities" && (
                <SavedCities onCitySelect={handleCitySelect} />
              )}

              {activePage === "settings" && (
                <Settings />
              )}

              {activePage === "locations" && (
                <SavedCities onCitySelect={handleCitySelect} />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
