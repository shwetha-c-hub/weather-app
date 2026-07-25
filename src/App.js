import "./App.css";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";
import { useState } from "react";

function App() {
  const [searchedCity, setSearchedCity] = useState("");
  const [weather, setWeather] = useState(null);
  return (<>
    <div className="app">
      <h1>Weather App</h1>
      <SearchBar onSearch={setSearchedCity} />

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