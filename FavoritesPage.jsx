import React, { useState, useEffect } from "react";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(JSON.parse(localStorage.getItem("favCities")) || []);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">⭐ Favorite Cities</h2>
      {favorites.length === 0 ? (
        <p>No favorite cities yet.</p>
      ) : (
        <ul className="list-disc pl-6">
          {favorites.map((city, idx) => (
            <li key={idx} className="text-lg">{city}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
