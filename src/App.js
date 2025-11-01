import React from "react";
import "./App.css"; 
import WeatherDashboard from "./components/WeatherDashboard";

function App() {
  // (Optional) Just to confirm your environment still works:
  console.log("Weather API key:", process.env.REACT_APP_WEATHER_API_KEY);
  console.log("Base URL:", process.env.REACT_APP_WEATHER_API_BASE);

  return (
    <div>
     
      <WeatherDashboard />
    </div>
  );
}

export default App;

