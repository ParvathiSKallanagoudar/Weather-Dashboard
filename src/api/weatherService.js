import axios from "axios";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE_URL = process.env.REACT_APP_WEATHER_API_BASE || "https://api.weatherapi.com/v1";

// Create an axios instance
const client = axios.create({
  baseURL: BASE_URL,
  params: { key: API_KEY },
});

// Function to get current weather for a city
export const getCurrentWeather = async (city) => {
  try {
    const res = await client.get("/current.json", { params: { q: city } });
    return res.data;
  } catch (err) {
    console.error("Error fetching weather:", err);
    throw err;
  }
};

// 🆕 Get 5-day forecast data
export const getForecastWeather = async (city) => {
  try {
    const res = await client.get("/forecast.json", {
      params: { q: city, days: 5 }, // 5-day forecast
    });
    return res.data;
  } catch (err) {
    console.error("Error fetching forecast:", err);
    throw err;
  }
};

// ✅ Fetch hourly weather (up to 24 hours)
export async function getHourlyWeather(city) {
  const response = await fetch(
    `${process.env.REACT_APP_WEATHER_API_BASE}/forecast.json?key=${process.env.REACT_APP_WEATHER_API_KEY}&q=${city}&days=1&aqi=yes&alerts=yes`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch hourly data");
  }

  const data = await response.json();
  return data;
}
