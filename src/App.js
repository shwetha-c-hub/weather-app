import "./App.css";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";
import { useState } from "react";
import Loader from "./Components/Loader";

function App() {
  const [searchedCity, setSearchedCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function FetchWeather(city) {
    setSearchedCity(city);
    setLoading(true);
    const apiKey = "4ee4fb6ebbc602da8c364168eabc7ca5";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);
    if (!response.ok) {
      setWeather(null);
      alert("City not found!");
      setLoading(false);
      return;
    }
    console.log(response.status);
    console.log(response.ok);
    const data = await response.json();
    setError("");
    const weatherData = {
      city: data.name,
      temperature: data.main.temp,
      condition: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
    };

    setWeather(weatherData);
    setLoading(false);
  }
  function GetBackgroundClass() {
    if (!weather) return "Default";

    const condition = weather.condition.toLowerCase();

    if (condition.includes("clear")) return "Sunny";
    if (condition.includes("cloud")) return "Cloudy";
    if (condition.includes("rain")) return "Rainy";
    if (condition.includes("snow")) return "Snowy";

    return "Default";
  }
  const backgroundClass = GetBackgroundClass();
  return (<>
    <div className={`app ${backgroundClass}`}>
      <h1>Weather App</h1>
      <SearchBar onSearch={FetchWeather} />
      {loading && <Loader />}
      {error && <p className="Error">{error}</p>}
      {weather && (
        <WeatherCard
          city={weather.city}
          temperature={weather.temperature}
          condition={weather.condition}
          humidity={weather.humidity}
          windSpeed={weather.windSpeed}
        />
      )}
    </div><p>Searched City: {searchedCity}</p>

  </>
  );
}

export default App;