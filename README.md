# Atmos — Weather Dashboard

A modern, responsive weather dashboard built with React that provides real-time weather information, forecasts, and weather analytics through the Open-Meteo API.

## Overview

Atmos is a weather dashboard designed to make checking weather conditions simple and intuitive. It features a dark navy interface with blue gradients, subtle glassmorphism, interactive charts, and a responsive layout.

Users can search for cities, view current weather conditions, explore forecasts, save favorite locations, and customize temperature units.

## Features

- **Current Weather:** View current temperature, weather conditions, humidity, wind speed, pressure, visibility, and other weather metrics.
- **City Search:** Search for cities and view their weather information.
- **Hourly Forecast:** Explore upcoming hourly weather conditions.
- **Weekly Forecast:** View a seven-day weather forecast.
- **Weather Charts:** Interactive temperature and precipitation charts powered by Recharts.
- **Weather Analytics:** View temperature averages, highs, lows, and precipitation insights.
- **Saved Cities:** Save up to 10 cities and access them later.
- **Temperature Settings:** Switch between Celsius and Fahrenheit.
- **Geolocation:** Use your current location to retrieve local weather information.
- **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.
- **Persistent Preferences:** Saved cities and temperature settings are stored using localStorage.
- **Dynamic Weather Themes:** Dashboard styling adapts to different weather conditions.

## Technologies Used

- React
- JavaScript
- Vite
- CSS3
- Recharts
- Lucide React
- Open-Meteo Weather API
- Open-Meteo Geocoding API
- Browser Geolocation API
- React Context API
- localStorage
- Git and GitHub

## Getting Started

Follow these instructions to run Atmos locally.

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/hiba7897/atmos-weather-dashboard.git
   ```

2. Navigate to the project directory:

   ```bash
   cd atmos-weather-dashboard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Production Build

To create an optimized production build, run:

```bash
npm run build
```

To preview the production build locally, run:

```bash
npm run preview
```

## Weather Data

Atmos uses the [Open-Meteo API](https://open-meteo.com/) to retrieve weather forecasts and the Open-Meteo Geocoding API to search for locations.

No API key is required.

## Project Structure

```text
atmos-weather-dashboard/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Future Improvements

- Additional weather visualizations and insights.
- More dashboard customization options.
- Further accessibility and performance improvements.

## Author

**Hiba Omar**

GitHub: [@hiba7897](https://github.com/hiba7897)

## License

This project is available as a public portfolio project.