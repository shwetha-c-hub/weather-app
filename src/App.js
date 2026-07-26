import "./App.css";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";
import { useState } from "react";

function App() {
  const [searchedCity, setSearchedCity] = useState("");
  const [weather, setWeather] = useState(null);

  async function FetchWeather(city) {
    const apiKey = "4ee4fb6ebbc602da8c364168eabc7ca5";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);

    console.log(response.status);
    console.log(response.ok);
    const data = await response.json();

    console.log(data);
  }
  return (<>
    <div className="app">
      <h1>Weather App</h1>
      <SearchBar onSearch={FetchWeather} />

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