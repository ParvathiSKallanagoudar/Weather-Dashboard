import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function HourlyForecast({ hourlyData, unit }) {
  if (!hourlyData) return null;

  // Prepare data for chart
  const data = hourlyData.forecast.forecastday[0].hour.map((h) => ({
    time: h.time.split(" ")[1],
    temp: unit === "C" ? h.temp_c : h.temp_f,
    humidity: h.humidity,
    uv: h.uv,
  }));

  return (
    <div className="chart-container">
      <h4>🕓 Hour-by-Hour Forecast</h4>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
          <XAxis dataKey="time" stroke="#fff" tick={{ fill: "#fff" }} />
          <YAxis stroke="#fff" tick={{ fill: "#fff" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#333",
              border: "none",
              color: "#fff",
            }}
          />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#00b4d8"
            name={`Temp (°${unit})`}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Detailed Weather Stats */}
      <div className="stats-container">
        <p>💧 Humidity: {data[0].humidity}%</p>
        <p>☀️ UV Index: {data[0].uv}</p>
        <p>🌡️ Pressure: {hourlyData.current.pressure_mb} mb</p>
        <p>🌫️ Dew Point: {hourlyData.current.dewpoint_c}°C</p>
      </div>
    </div>
  );
}
