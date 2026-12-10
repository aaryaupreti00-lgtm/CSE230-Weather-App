import axios from "axios";
import { useEffect, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const CITIES = ["Kathmandu", "Pokhara", "Butwal", "Lalitpur", "Lazimpat", "Sydney"];

function getMood(main){
  switch (main){
    case "Clear":
      return "clear";
    case "Clouds":
      return "clouds";
    case "Rain":
    case "Drizzle":
      return "rain";
    case "Thunderstorm":
      return "strom";
    case "Snow":
      return "snow";
    default:
      return "mist";
  }
}

function Home(){
  const [city, setCity]= useState("Kathmandu");
  const [weather, setWeather]= useState(null);
  const [loading, setLoading]= useState(true);
  const [error, setError]= useState("");
  const [unit, setUnit]= useLocalStorage("weather-unit", "C");
  const [darkMode, setDarkMode]= useLocalStorage("weather-dark", false);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError("");
      try{
        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: {
              q: city,
              appid: import.meta.env.VITE_WEATHER_API_KEY,
              units: "metric",
            },
          }
        );
        setWeather(response.data);
      } catch (err){
        console.log(err);
        setWeather(null);
        setError("Could not load the weather. Please try again.");
      } finally{
        setLoading(false);
      }
    };
    fetchWeather();
  }, [city]);

  const showTemp = (celsius) => {
    if (unit === "C"){
      return Math.round(celsius) + " °C";
    }
    return Math.round((celsius * 9) / 5 +32) + "°F";
  };

  const showWind = (meterPerSecond) => {
    if (unit === "C"){
      return (meterPerSecond * 3.6).toFixed(1) + " km/h";
    }
    return (meterPerSecond * 2.237).toFixed(1) + " mph";
  };

  const mood = getMood(weather?.weather?.[0]?.main);

  return(
    <div
    className="weather-page"
    data-mood={mood}
    data-theme={darkMode ? "dark": "light"}
    >
      <div className="weather-card">
        <div className="controls">
          <div className="control-group">
            <label htmlFor="city-select">Choose a City.</label>
            <select 
            id ="city-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            >
              {CITIES.map((name) =>(
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div className="toggle-group">
            <button 
            type="button"
            className="toggle-btn"
            onClick={() => setUnit(unit === "C"? "F" : "C")}
            >
              Show °{unit === "C"? "F" : "C"}
            </button>
            <button 
            type="button"
            className="toggle-btn secondary"
            onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>
        </div>

        {loading && <p className="status"> Loading weather....</p>}
        {error && <p className="status error">{error}</p>}

        {!loading && weather && weather.main && (
          <>
          <div className="hero">
            <h1>
              {weather.name}, {weather.sys.country}
              </h1>
              <img 
              src={'https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png'}
              alt={weather.weather[0].description}
              />
              <p className="temp">{showTemp(weather.main.temp)}</p>
              <p className="desc">{weather.weather[0].description}</p>
              </div>
              
              <div className="details">
                <div className="detail-card">
                  <p className="label">Feels like</p>
                  <p className="value">{showTemp(weather.main.feels_like)}</p>
                </div>
                <div className="detail-card">
                  <p className="label">Humidity</p>
                  <p className="value">{weather.main.humidity}%</p>
                </div>
                <div className="detail-card">
                  <p className="label">Wind</p>
                  <p className="value">{showWind(weather.wind.speed)}</p>
                </div>
                <div className="detail-card">
                  <p className="label">Pressure</p>
                  <p className="value">{weather.main.pressure} hPa</p>
                </div>
                <div className="detail-card">
                  <p className="label">Visibility</p>
                  <p className="value">{weather.visibility / 1000} km</p>
                </div>
              </div>
              </>
        )}
      </div>
    </div>
  );
}

export default Home;