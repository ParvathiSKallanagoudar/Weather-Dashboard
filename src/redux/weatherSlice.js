import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getCurrentWeather,
  getForecastWeather,
  getHourlyWeather,
} from "../api/weatherService";

/* --- LocalStorage Key --- */
const FAVORITES_KEY = "weather_favorites";

/* --- Load Favorites from LocalStorage --- */
const savedFavorites = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];

/* --- Async Thunks (API Calls) --- */
export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async (city) => {
    const data = await getCurrentWeather(city);
    return { city, data };
  }
);

export const fetchForecast = createAsyncThunk(
  "weather/fetchForecast",
  async (city) => {
    const data = await getForecastWeather(city);
    return { city, forecast: data };
  }
);

export const fetchHourlyWeather = createAsyncThunk(
  "weather/fetchHourlyWeather",
  async (city) => {
    const hourlyData = await getHourlyWeather(city);
    return { city, hourlyData };
  }
);

/* 🧠 Automatically Load Weather for Saved Favorites */
export const loadFavoritesWeather = createAsyncThunk(
  "weather/loadFavoritesWeather",
  async (_, { getState }) => {
    const { weather } = getState();
    const results = {};

    for (const city of weather.favorites) {
      try {
        const data = await getCurrentWeather(city);
        results[city] = data;
      } catch (err) {
        console.error("Error loading favorite:", city, err);
      }
    }

    return results;
  }
);

/* --- Initial State --- */
const initialState = {
  cities: {},        // Stores weather data for each city
  favorites: savedFavorites,  // Load favorites from localStorage
  unit: "C",         // 'C' or 'F'
  status: "idle",    // idle | loading | succeeded | failed
  error: null,
  forecasts: {},     // 5-day forecast data
  hourly: {},        // hourly data
};

/* --- Slice Definition --- */
const weatherSlice = createSlice({
  name: "weather",
  initialState,

  reducers: {
    /* ⭐ Toggle Favorite City */
    toggleFavorite: (state, action) => {
      const city = action.payload;
      if (state.favorites.includes(city)) {
        state.favorites = state.favorites.filter((c) => c !== city);
      } else {
        state.favorites.push(city);
      }
      // ✅ Persist favorites to localStorage
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
    },

    /* 🌡️ Toggle Unit (°C ↔ °F) */
    toggleUnit: (state) => {
      state.unit = state.unit === "C" ? "F" : "C";
    },

    /* 🧹 Clear all stored cities and forecasts */
    clearAllCities: (state) => {
      state.cities = {};
      state.forecasts = {};
      state.hourly = {};
    },

    /* ⭐ Clear favorite list */
    clearFavorites: (state) => {
      state.favorites = [];
      localStorage.removeItem(FAVORITES_KEY);
    },
  },

  extraReducers: (builder) => {
    builder
      /* Fetch Current Weather */
      .addCase(fetchWeather.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        const { city, data } = action.payload;
        state.cities[city] = data;
        state.status = "succeeded";
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })

      /* Fetch 5-Day Forecast */
      .addCase(fetchForecast.fulfilled, (state, action) => {
        const { city, forecast } = action.payload;
        if (!state.forecasts) state.forecasts = {};
        state.forecasts[city] = forecast;
      })

      /* Fetch Hourly Forecast */
      .addCase(fetchHourlyWeather.fulfilled, (state, action) => {
        const { city, hourlyData } = action.payload;
        if (!state.hourly) state.hourly = {};
        state.hourly[city] = hourlyData;
      })

      /* Auto Load Weather for Favorites */
      .addCase(loadFavoritesWeather.fulfilled, (state, action) => {
        state.cities = { ...state.cities, ...action.payload };
      });
  },
});

/* --- Exports --- */
export const {
  toggleFavorite,
  toggleUnit,
  clearAllCities,
  clearFavorites,
} = weatherSlice.actions;

export default weatherSlice.reducer;
