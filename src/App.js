import "./App.css";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";
import { useState } from "react";

function App() {
  const [searchedCity, setSearchedCity] = useState("");

  return (<>
    <div className="app">
      <h1>Weather App</h1>
      <SearchBar onSearch={setSearchedCity} />

      <WeatherCard
        city="Bengaluru"
        temperature={28}
        condition="☀️ Clear Sky"
        humidity={56}
        windSpeed={7}
      />
    </div><p>Searched City: {searchedCity}</p>

  </>
  );
}

export default App;