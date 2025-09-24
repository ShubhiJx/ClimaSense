import React, { useState } from "react";
import "./index.css";

const API_KEY = "f7a48c69a2214942bf082543252905";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const getWeather = async () => {
    if (!city) return;

    try {
      const response = await fetch(
        `https://api.allorigins.win/raw?url=${encodeURIComponent(
          `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
        )}`
      );

      if (!response.ok) {
        throw new Error("Weather API request failed");
      }

      const data = await response.json();
      setWeather(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching weather:", err);
      setError("Something went wrong. Please try again.");
      setWeather(null);
    }
  };

  const getClothingRecommendation = () => {
    if (!weather) return "";

    const temp = weather.current.temp_c;
    const condition = weather.current.condition.text.toLowerCase();

    if (temp < 10) {
      return "🧥 Wear a warm coat, gloves, and maybe a scarf. It’s chilly!";
    } else if (temp >= 10 && temp < 20) {
      return "🧶 Light jacket or sweater will do. Perfect weather for layering!";
    } else if (temp >= 20 && temp < 30) {
      return "👕 T-shirt and jeans or a light dress. Very comfortable!";
    } else if (temp >= 30) {
      return "🩳 Go for shorts, light clothes, and stay hydrated 🥤!";
    }

    if (condition.includes("rain")) {
      return "☔ Don’t forget an umbrella or a raincoat!";
    }
    if (condition.includes("snow")) {
      return "❄️ Wear thick jackets, boots, and stay cozy!";
    }

    return "👕 Dress comfortably based on your preference!";
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      getWeather();
    }
  };

  return (
    <div className="app">
      <h1 className="title">🌈 ClimaSense</h1>
      <p className="subtitle">Smart Weather + Outfit Recommendations</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyPress} // Enter key listener
        />
        <button onClick={getWeather}>Check Now</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="card">
          <h2>
            {weather.location.name}, {weather.location.country}
          </h2>
          <p className="temp">🌡 {weather.current.temp_c}°C</p>
          <p className="condition">☁ {weather.current.condition.text}</p>
          <img
            src={weather.current.condition.icon}
            alt="weather icon"
            className="weather-icon"
          />
          <p>💨 {weather.current.wind_kph} kph</p>
          <p>💧 {weather.current.humidity}% humidity</p>

          <div className="recommendation">
            <h3>👗 Outfit Recommendation</h3>
            <p>{getClothingRecommendation()}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
