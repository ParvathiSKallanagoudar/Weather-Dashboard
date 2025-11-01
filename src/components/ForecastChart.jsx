import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import "../App.css";

export default function ForecastChart({ forecast, unit }) {
  if (!forecast) return null;

  // Prepare chart data for Recharts
  const data = forecast.forecast.forecastday.map((day) => ({
    date: day.date,
    maxTemp: unit === "C" ? day.day.maxtemp_c : day.day.maxtemp_f,
    minTemp: unit === "C" ? day.day.mintemp_c : day.day.mintemp_f,
  }));

  return (
    <div className="chart-container">
      <h4>📈 5-Day Forecast (Max / Min Temp)</h4>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
          <XAxis dataKey="date" stroke="#ffffff" tick={{ fill: "#ffffff" }} />
          <YAxis stroke="#ffffff" tick={{ fill: "#ffffff" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#333",
              border: "none",
              color: "#fff",
            }}
          />
          <Legend
            verticalAlign="top"
            height={36}
            wrapperStyle={{
              color: "#fff",
              fontSize: "0.9rem",
              paddingBottom: "10px",
            }}
          />

          {/* Max Temperature Line */}
          <Line
            type="monotone"
            dataKey="maxTemp"
            name={`Max Temp (°${unit})`}
            stroke="#ff7675"
            strokeWidth={3}
            dot={{ fill: "#ff7675", r: 4 }}
          />

          {/* Min Temperature Line */}
          <Line
            type="monotone"
            dataKey="minTemp"
            name={`Min Temp (°${unit})`}
            stroke="#74b9ff"
            strokeWidth={3}
            dot={{ fill: "#74b9ff", r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
