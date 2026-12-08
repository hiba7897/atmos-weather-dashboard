import { useState, useEffect, useRef } from "react";
import { Search, Bell, MapPin, X, LoaderCircle } from "lucide-react";

function Header({
    city,
    onSearch,
    onUseMyLocation,
    locationLoading,
    locationError,
    searchQuery,
    onSearchChange,
    searchResults,
    searching,
    searchError,
    onCitySelect,
    onClearResults,
    onSaveCity,
    savedCities,
    saveMessage,
}) {

    const searchContainerRef = useRef(null);

    const [activeResultIndex, setActiveResultIndex] = useState(-1);

    function isCitySaved(result) {
        return savedCities.some(
            (savedCity) => 
                savedCity.latitude === result.latitude &&
                savedCity.longitude === result.longitude
        );
    }


    function handleSubmit(event) {
        event.preventDefault();

        if (searchQuery.trim()) {
            onSearch(searchQuery.trim());
        }
    }

    function handleResultNavigation(event) {
    if (searchResults.length === 0) {
        return;
    }

    if (event.key === "ArrowDown") {
        event.preventDefault();

        setActiveResultIndex((previousIndex) =>
            previousIndex >= searchResults.length - 1
                ? 0
                : previousIndex + 1
        );
    }

    if (event.key === "ArrowUp") {
        event.preventDefault();

        setActiveResultIndex((previousIndex) =>
            previousIndex <= 0
                ? searchResults.length - 1
                : previousIndex - 1
        );
    }

    if (event.key === "Enter" && activeResultIndex >= 0) {
        event.preventDefault();
        onCitySelect(searchResults[activeResultIndex]);
        setActiveResultIndex(-1);
    }
}

    useEffect(() => {
    function handleClickOutside(event) {
        if (
            searchContainerRef.current &&
            !searchContainerRef.current.contains(event.target)
        ) {
            if (searchResults.length > 0) {
                onClearResults();
            }
        }
    }

    function handleKeyDown(event) {
    if (event.key === "Escape" && searchResults.length > 0) {
        onClearResults();
        setActiveResultIndex(-1);
    }
}

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        document.removeEventListener("keydown", handleKeyDown);
    };
}, [searchResults.length, onClearResults]);

    return (
        <header className="header">
            <div className="header-location">
                <MapPin size={18} />
                <span>{city || "Weather Dashboard"}</span>
            </div>

            <div className="header-actions">
                <div 
                    className="city-search-container"
                    ref={searchContainerRef}
                >
                    <form
                        className="city-search"
                        onSubmit={handleSubmit}
                    >
                        <input
                            type="text"
                            placeholder="Search city..."
                            value={searchQuery}
                            onChange={(event) => {
                                onSearchChange(event.target.value);
                                setActiveResultIndex(-1);
                            }}
                            onKeyDown={handleResultNavigation}
                            role="combobox"
                            aria-label="Search for a city"
                            aria-autocomplete="list"
                            aria-expanded={searchResults.length > 0}
                            aria-controls="city-search-results"
                        />

                        {searchQuery && (
                            <button
                                type="button"
                                className="icon-button"
                                aria-label="Clear Search"
                                onClick={() => onSearchChange("")}
                            >
                                <X size={18} />
                            </button>
                        )}

                        <button
                            type="submit"
                            className="icon-button"
                            aria-label="Search city"
                            disabled={searching}
                        >
                            <Search size={20} />
                        </button>
                    </form>

                    {searching && (
                        <div className="search-loading">
                            <LoaderCircle size={18} className="loading-spinner" />
                            <span>Searching cities...</span>
                        </div>
                    )}

                    {searchError && (
                        <p role="alert">{searchError}</p>
                    )}

                    {searchResults.length > 0 && (
                        <div 
                            className="city-search-results"
                            role="listbox"
                            id="city-search-results"
                            aria-label="City search results"
                            aria-live="polite"
                        >
                            <div className="city-search-results-header">
                                <span>Search results</span>

                                <button
                                    type="button"
                                    className="search-results-close"
                                    aria-label="Close search results"
                                    onClick={() => {
                                        onClearResults();
                                        setActiveResultIndex(-1);
                                    }}
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            
                            {searchResults.map((result, index) => (
                                <div
                                    className="city-search-result"
                                    key={`${result.latitude}-${result.longitude}`}
                                >
                                    <button
                                        type="button"
                                        role="option"
                                        aria-selected={activeResultIndex === index}
                                        className={
                                            activeResultIndex === index
                                                ? "active-search-result"
                                                : ""
                                        }
                                        onClick={() => onCitySelect(result)}
                                    >
                                        <strong>{result.name}</strong>

                                        <span>
                                            {[
                                                result.admin1,
                                                result.country,
                                            ]
                                                .filter(Boolean)
                                                .join(", ")}
                                        </span>
                                    </button>

                                    <button
                                        type="button"
                                        className="save-city-button"
                                        onClick={() => onSaveCity(result)}
                                        disabled={isCitySaved(result)}
                                        aria-label={
                                            isCitySaved(result)
                                                ? `${result.name} already saved`
                                                : `Save ${result.name}`
                                        }
                                    >
                                        {isCitySaved(result) ? "Saved" : "Save"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                {saveMessage && (
                                <p
                                    className="save-city-message"
                                    role="alert"
                                >
                                    {saveMessage}
                                </p>
                )}
                </div>
                <button
                    type="button"
                    className="use-location-button"
                    onClick={onUseMyLocation}
                    disabled={locationLoading}
                >
                    {locationLoading ? (
                        <>
                            <LoaderCircle size={18} className="loading-spinner"/>
                            <span>Finding location...</span>
                        </>
                    ) : (
                        <>
                            <MapPin size={18} />
                            <span>Use My Location</span>
                        </>
                    )}
                </button>
                {locationError && (
                    <p className="location-error" role="alert">
                        {locationError}
                    </p>
                )}
            </div>
        </header>
    );
}

export default Header;
