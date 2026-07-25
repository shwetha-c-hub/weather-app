import "./WeatherCard.css";

function WeatherCard({
    city,
    temperature,
    condition,
    humidity,
    windSpeed,
}) {
    return (
        <div className="WeatherCard">
            <h2>{temperature}°C</h2>

            <h3>{city}</h3>

            <p>{condition}</p>

            <div className="WeatherInfo">
                <p>💧 Humidity: {humidity}%</p>
                <p>💨 Wind: {windSpeed} km/h</p>
            </div>
        </div>
    );
}

export default WeatherCard;