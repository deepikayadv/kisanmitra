import { useEffect, useState } from "react";

const weatherDescriptions = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Depositing rime fog", 51: "Light drizzle", 53: "Drizzle",
  55: "Dense drizzle", 61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
  71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow", 80: "Rain showers",
  81: "Moderate rain showers", 82: "Violent rain showers", 95: "Thunderstorm"
};

function getWeatherDescription(code) {
  return weatherDescriptions[code] || "Weather condition unavailable";
}

export default function Weather() {
  const [cityInput, setCityInput] = useState("Ludhiana");
  const [city, setCity] = useState("Ludhiana");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function getWeather() {
      if (!city.trim()) return;
      setLoading(true);
      setError("");
      setWeather(null);

      try {
        // First API: convert the city name into latitude and longitude.
        const locationResponse = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );
        if (!locationResponse.ok) throw new Error("Could not find the location. Please try again.");
        const locationData = await locationResponse.json();
        if (!locationData.results || locationData.results.length === 0) {
          throw new Error("City not found. Check the spelling and try again.");
        }

        const place = locationData.results[0];
        // Second API: get current weather using the location coordinates.
        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto`
        );
        if (!weatherResponse.ok) throw new Error("Weather service is temporarily unavailable.");
        const weatherData = await weatherResponse.json();
        if (isActive) {
          setWeather({ place, current: weatherData.current, units: weatherData.current_units });
        }
      } catch (err) {
        if (isActive) setError(err.message || "Something went wrong while loading weather.");
      } finally {
        if (isActive) setLoading(false);
      }
    }

    getWeather();
    return () => { isActive = false; };
  }, [city, retryCount]);

  function handleSearch(event) {
    event.preventDefault();
    if (cityInput.trim()) setCity(cityInput.trim());
  }

  const current = weather?.current;
  return (
    <section className="page-width feature-page">
      <p className="eyebrow dark">WEATHER & FARM ADVISORY</p>
      <h1>Live Weather Information</h1>
      <p className="feature-description">Check current weather before irrigation, spraying and harvesting. Data is provided by Open-Meteo.</p>

      <form className="filter-row weather-search" onSubmit={handleSearch}>
        <input aria-label="City name" value={cityInput} onChange={(event) => setCityInput(event.target.value)} placeholder="Enter city name, e.g. Ludhiana" />
        <button className="primary-button" type="submit" disabled={!cityInput.trim() || loading}>Check weather</button>
      </form>

      {loading && <div className="status-panel" role="status">Loading weather information...</div>}
      {error && <div className="error-panel" role="alert"><p>{error}</p><button className="secondary-button" type="button" onClick={() => setRetryCount((count) => count + 1)}>Try again</button></div>}

      {current && weather && (
        <div className="live-weather-card">
          <div className="weather-main">
            <p className="eyebrow">CURRENT CONDITIONS</p>
            <h2>{weather.place.name}, {weather.place.admin1 || weather.place.country}</h2>
            <div className="temperature">{Math.round(current.temperature_2m)}°C</div>
            <p>{getWeatherDescription(current.weather_code)}</p>
            <p className="weather-updated">Updated: {current.time.replace("T", " ")}</p>
          </div>
          <div className="weather-details">
            <div><span>Feels like</span><strong>{current.apparent_temperature}°C</strong></div>
            <div><span>Humidity</span><strong>{current.relative_humidity_2m}%</strong></div>
            <div><span>Wind speed</span><strong>{current.wind_speed_10m} {weather.units.wind_speed_10m}</strong></div>
            <div><span>Precipitation</span><strong>{current.precipitation} {weather.units.precipitation}</strong></div>
          </div>
        </div>
      )}

      <div className="weather-tips-panel">
        <h2>General farming reminders</h2>
        <ul>
          <li>Check the local forecast before spraying pesticides.</li>
          <li>Avoid irrigation when significant rainfall is expected.</li>
          <li>Protect harvested produce from unexpected rain.</li>
          <li>Use your local agricultural department's advisories for crop-specific decisions.</li>
        </ul>
      </div>
      <p className="small-note">Weather data is informational and may change. Confirm important farm decisions with local agricultural experts.</p>
    </section>
  );
}
