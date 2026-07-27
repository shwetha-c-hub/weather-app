import "./WeatherCard.css";


function GetWeatherIcon(condition) {
    const weather = condition.toLowerCase();

    if (weather.includes("clear")) return "☀️";
    if (weather.includes("cloud")) return "☁️";
    if (weather.includes("rain")) return "🌧️";
    if (weather.includes("drizzle")) return "🌦️";
    if (weather.includes("thunderstorm")) return "⛈️";
    if (weather.includes("snow")) return "❄️";
    if (weather.includes("mist")) return "🌫️";
    if (weather.includes("fog")) return "🌫️";

    return "🌍";
}
function WeatherCard({
    city,
    temperature,
    condition,
    humidity,
    windSpeed,
}) {
    const icon = GetWeatherIcon(condition);
    return (
        <div className="WeatherCard">
            <h2>{temperature}°C</h2>

            <h3>{city}</h3>

            <p>{icon}{condition}</p>

            <div className="WeatherInfo">
                <p>💧 Humidity: {humidity}%</p>
                <p>💨 Wind: {windSpeed} km/h</p>
            </div>
        </div>
    );
}

export default WeatherCard;