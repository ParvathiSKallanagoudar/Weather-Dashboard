import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  toggleFavorite,
  toggleUnit,
  fetchForecast,
  fetchWeather,
  fetchHourlyWeather,
  clearAllCities,
  clearFavorites,
  loadFavoritesWeather, // ✅ already correct
} from "../redux/weatherSlice";
import "../App.css";
import ForecastChart from "./ForecastChart";
import HourlyForecast from "./HourlyForecast";
import AuthButton from "./AuthButton"; // ✅ added import

export default function WeatherDashboard() {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();
  const weather = useSelector((state) => state.weather);
  const favorites = weather.favorites || [];

  // ✅ Auto-load weather for saved favorites on page load
  useEffect(() => {
    dispatch(loadFavoritesWeather());
  }, [dispatch]);

  const handleSearch = () => {
    if (!city) return;
    dispatch(fetchWeather(city));
    setCity("");
  };

  return (
    <div className="dashboard">
      {/* ✅ Dashboard header with Google Auth */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 className="dashboard-title">🌦️ My Weather Dashboard</h2>
        <AuthButton /> {/* ✅ Google sign-in / sign-out */}
      </div>

      {/* 🔍 Search Section */}
      <div className="search-section">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          className="search-input"
        />
        <button onClick={handleSearch} className="search-btn">
          Get Weather
        </button>
        <button onClick={() => dispatch(toggleUnit())} className="search-btn">
          Switch to °{weather.unit === "C" ? "F" : "C"}
        </button>
      </div>

      {/* 🧹 Clear Buttons */}
      <div className="dashboard-controls" style={{ gap: "10px" }}>
        <button
          onClick={() => dispatch(clearFavorites())}
          className="search-btn"
          style={{ backgroundColor: "#e67e22" }}
        >
          Clear Favorites
        </button>
        <button
          onClick={() => dispatch(clearAllCities())}
          className="search-btn"
          style={{ backgroundColor: "#d63031" }}
        >
          Clear All Cities
        </button>
      </div>

      {/* ⭐ Favorite Cities Section */}
      {favorites.length > 0 && (
        <div className="favorites-section">
          <h3>⭐ Favorite Cities</h3>
          <div className="weather-grid">
            {favorites.map((city) => {
              const data = weather.cities[city];
              if (!data) return null;

              return (
                <div key={city} className="weather-card">
                  <h3>
                    {data.location.name}, {data.location.country}
                    <button
                      onClick={() => dispatch(toggleFavorite(city))}
                      style={{
                        marginLeft: "10px",
                        background: "transparent",
                        color: "yellow",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      ★
                    </button>
                  </h3>

                  <div className="temp">
                    {weather.unit === "C"
                      ? `${data.current.temp_c}°C`
                      : `${data.current.temp_f}°F`}
                  </div>

                  <p>{data.current.condition.text}</p>
                  <img
                    src={`https:${data.current.condition.icon}`}
                    alt="weather icon"
                  />

                  {/* Forecast Buttons */}
                  <button
                    onClick={() => dispatch(fetchForecast(city))}
                    className="search-btn"
                    style={{ marginTop: "10px" }}
                  >
                    Show 5-Day Forecast
                  </button>

                  {weather.forecasts?.[city] && (
                    <ForecastChart
                      forecast={weather.forecasts[city]}
                      unit={weather.unit}
                    />
                  )}

                  <button
                    onClick={() => dispatch(fetchHourlyWeather(city))}
                    className="search-btn"
                    style={{ marginTop: "10px" }}
                  >
                    Show Hourly Forecast
                  </button>

                  {weather.hourly?.[city] && (
                    <HourlyForecast
                      hourlyData={weather.hourly[city]}
                      unit={weather.unit}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 🌍 All Cities Section (excluding favorites) */}
      <div className="all-cities-section">
        <h3>🌍 All Cities</h3>
        <div className="weather-grid">
          {Object.entries(weather.cities)
            .filter(([city]) => !favorites.includes(city)) // exclude favorites
            .map(([city, data]) => (
              <div key={city} className="weather-card">
                <h3>
                  {data.location.name}, {data.location.country}
                  <button
                    onClick={() => dispatch(toggleFavorite(city))}
                    style={{
                      marginLeft: "10px",
                      background: "transparent",
                      color: favorites.includes(city) ? "yellow" : "#fff",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    ★
                  </button>
                </h3>

                <div className="temp">
                  {weather.unit === "C"
                    ? `${data.current.temp_c}°C`
                    : `${data.current.temp_f}°F`}
                </div>

                <p>{data.current.condition.text}</p>
                <img
                  src={`https:${data.current.condition.icon}`}
                  alt="weather icon"
                />

                <button
                  onClick={() => dispatch(fetchForecast(city))}
                  className="search-btn"
                  style={{ marginTop: "10px" }}
                >
                  Show 5-Day Forecast
                </button>

                {weather.forecasts?.[city] && (
                  <ForecastChart
                    forecast={weather.forecasts[city]}
                    unit={weather.unit}
                  />
                )}

                <button
                  onClick={() => dispatch(fetchHourlyWeather(city))}
                  className="search-btn"
                  style={{ marginTop: "10px" }}
                >
                  Show Hourly Forecast
                </button>

                {weather.hourly?.[city] && (
                  <HourlyForecast
                    hourlyData={weather.hourly[city]}
                    unit={weather.unit}
                  />
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
