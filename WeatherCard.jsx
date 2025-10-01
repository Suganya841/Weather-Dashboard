import React, { useState, useEffect } from "react";

export default function WeatherCard({ data, forecast }) {
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favCities")) || []
  );

  useEffect(() => {
    localStorage.setItem("favCities", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(city) {
    if (favorites.includes(city)) {
      setFavorites(favorites.filter((c) => c !== city));
    } else {
      setFavorites([...favorites, city]);
    }
  }

  const isFav = favorites.includes(data.name);

  // ✅ Pick one forecast per day (12:00 PM entries)
  const dailyForecast = forecast.filter((f) =>
    f.dt_txt.includes("12:00:00")
  );

  return (
    <div className="border rounded-lg p-6 shadow bg-white">
      <h2 className="text-2xl font-bold">
        {data.name}, {data.sys.country}
      </h2>
      <p className="text-lg">{data.weather[0].description}</p>
      <p className="text-3xl font-bold">{Math.round(data.main.temp)}°C</p>
      <p>
        Humidity: {data.main.humidity}% | Wind: {data.wind.speed} m/s
      </p>

      <button
        onClick={() => toggleFavorite(data.name)}
        className={`mt-3 px-3 py-1 rounded ${
          isFav ? "bg-red-200 text-red-600" : "bg-gray-200"
        }`}
      >
        {isFav ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
      </button>

      {/* Forecast */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
        {dailyForecast.map((f, idx) => (
          <div
            key={idx}
            className="p-3 border rounded bg-slate-50 text-center"
          >
            <p>{new Date(f.dt_txt).toLocaleDateString()}</p>
            <img
              src={`https://openweathermap.org/img/wn/${f.weather[0].icon}@2x.png`}
              alt="icon"
              className="mx-auto"
            />
            <p className="font-bold">{Math.round(f.main.temp)}°C</p>
          </div>
        ))}
      </div>
    </div>
  );
}
