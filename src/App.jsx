import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    const savedCity = localStorage.getItem("city");

    if (savedCity) {
      setCity(savedCity);
    }
  }, []);

  const apiKey = "045e1de95aa10601c1538d759fa8b1eb";

  const getWeather = async () => {
    try {
      setLoading(true);

      // 🌤 current weather
      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`,
      );

      setWeather(weatherRes.data);

      // 📅 5 day forecast
      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`,
      );

      const daily = forecastRes.data.list.filter(
        (item, index) => index % 8 === 0,
      );

      setForecast(daily);
    } catch (error) {
      console.log(error);
      alert("City not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen flex justify-center items-center p-5 transition-all duration-500
      ${darkMode ? "bg-gray-900" : "bg-gradient-to-r from-blue-700 to-cyan-500"}`}
    >
      <div
        className={`p-8 rounded-3xl w-full max-w-lg text-white transition-all
        ${darkMode ? "bg-white/10" : "bg-white/20 backdrop-blur-lg"}`}
      >
        {/* 🌙 Dark Mode Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="mb-4 px-4 py-2 rounded-xl bg-black text-white"
        >
          {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </button>

        <h1 className="text-5xl font-bold text-center mb-8">
          Weather Forecast
        </h1>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 p-3 rounded-xl text-black"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getWeather();
              }
            }}
          />

          <button onClick={getWeather} className="bg-black px-5 rounded-xl">
            Search
          </button>
        </div>

        {/* ⏳ Loading */}
        {loading && (
          <div className="flex justify-center mt-5">
            <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* 🌤 Current Weather */}
        {weather && (
          <div className="mt-5">
            <WeatherCard weather={weather} />
          </div>
        )}

        {/* 📅 Forecast */}
        {forecast.length > 0 && (
          <div className="grid grid-cols-5 gap-2 mt-5 text-center">
            {forecast.map((day, index) => (
              <div key={index} className="bg-white/10 p-2 rounded-xl">
                <p className="text-xs">{day.dt_txt.split(" ")[0]}</p>

                <img
                  className="mx-auto"
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                  alt="icon"
                />

                <p>{Math.round(day.main.temp)}°</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
