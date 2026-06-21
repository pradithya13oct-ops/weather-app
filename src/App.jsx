import React, { useState, useEffect } from "react";
import "./App.css";
import Sun from "./sun.png";
import Rainy from "./rainy.png";
import Cloudy from "./cloudy.png";
import { FaWind, FaSearch } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { TiWeatherShower } from "react-icons/ti";

function App() {
  const [weatherData, setWeatherData] = useState({});
  const [cityName, setCityName] = useState("");
  const [currentDateTime, setCurrentDateTime] = useState("");
  // Date & Time
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      const options = {
        weekday: "short", year: "numeric", month: "short", day: "numeric",
        hour: "2-digit", minute: "2-digit",
      };
      setCurrentDateTime(now.toLocaleString("en-IN", options));
    };
    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);
  // Default Weather
  useEffect(() => {
    fetch(
      "https://api.openweathermap.org/data/2.5/weather?q=Madurai&appid=db90a2f894835df4e9a1c59154b334d6"
    )
      .then((res) => res.json())
      .then((data) => setWeatherData(data))
      .catch((err) => console.log(err));
  }, []);

  // Search Weather
  const getWeather = () => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=db90a2f894835df4e9a1c59154b334d6`
    )
      .then((res) => res.json())
      .then((data) => setWeatherData(data))
      .catch((err) => console.log(err));
  };

  // Dynamic Weather Image
  const condition = weatherData?.weather?.[0]?.main;
  let weatherImage = Cloudy;

  if (condition === "Clouds") {
    weatherImage = Cloudy;
  } else if (condition === "Rain") {
    weatherImage = Rainy;
  } else if (condition === "Clear") {
    weatherImage = Sun;
  }
  return (
    <div className="weather-container">
      <div className="weather-card">
        {/* Search Box */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Enter your city..."
            onChange={(e) => setCityName(e.target.value)}
          />
          <button onClick={getWeather}>
            <FaSearch />
          </button>
        </div>

        {/* City Name */}
        <h1>{weatherData?.name}</h1>

        {/* Date & Time */}
        <p className="date">{currentDateTime}</p>

        <div className="weather-info">
          {/* Temperature */}
          <div className="temp">
            <h2 className="colors">
              {weatherData?.main?.temp
                ? Math.floor(weatherData.main.temp - 273.15)
                : "--"}
              °C
            </h2>
          </div>

          {/* Weather Image */}
          <div className="icon">
            <img
              src={weatherImage}
              alt="Weather"
              className="weather-image"
            />
          </div>
        </div>

        {/* Details */}
        <div className="details">
          {/* Feels Like */}
          <div className="detail-card">
            <h3>
              <TiWeatherShower />
            </h3>
            <p>
              {weatherData?.main?.feels_like
                ? Math.floor(weatherData.main.feels_like - 273.15)
                : "--"}°C
            </p>
            <span>Feels Like</span>
          </div>
          {/* Wind Speed */}
          <div className="detail-card">
            <h3>
              <FaWind />
            </h3>
            <p>
              {weatherData?.wind?.speed
                ? Math.floor(weatherData.wind.speed * 3.6)
                : "--"}
              km/h
            </p>
            <span>Wind Speed</span>
          </div>
          {/* Humidity */}
          <div className="detail-card">
            <h3>
              <WiHumidity />
            </h3>
            <p>{weatherData?.main?.humidity || "--"}%</p>
            <span>Humidity</span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;