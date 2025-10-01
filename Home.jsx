import React, { useState } from "react";
import WeatherCard from "../components/WeatherCard";

export default function Home() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState([]);

  const API_KEY = "your_api_key"; // 🔑 Replace with OpenWeather API Key

  async function getWeather(e) {
    e.preventDefault();
    if (!city) return;

    // Current Weather
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );
    const data = await res.json();

    if (data.cod === "404") {
      setWeatherData(null);
      setForecast([]);
      alert("City not found!");
      return;
    }

    setWeatherData(data);

    // 5-Day Forecast
    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
    );
    const forecastData = await forecastRes.json();

    // Get daily forecast (every 8th record ~ 24h)
    const daily = forecastData.list.filter((_, idx) => idx % 8 === 0);
    setForecast(daily);
  }

  return (
    <div className="p-6">
      <form onSubmit={getWeather} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border px-4 py-2 rounded w-full"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Search
        </button>
      </form>

      {weatherData && (
        <WeatherCard data={weatherData} forecast={forecast} />
      )}
    </div>
  );
}
