import { useEffect, useState } from "react";

export default function WeatherCard() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/weather")
      .then((res) => res.json())
      .then((data) => {
        console.log("Weather Data:", data);

        setWeather({
          temperature: data.temperature,
          humidity: data.humidity,
          pressure: data.pressure,
          wind: data.wind,
          weather: data.weather,
        });
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  if (!weather) {
    return (
      <div className="card">
        <h2>🌦️ Weather</h2>
        <p>Loading weather...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>🌦️ Weather</h2>

      <p>
        <strong>Temperature:</strong> {weather.temperature} °C
      </p>

      <p>
        <strong>Humidity:</strong> {weather.humidity} %
      </p>

      <p>
        <strong>Pressure:</strong> {weather.pressure} hPa
      </p>

      <p>
        <strong>Wind:</strong> {weather.wind} m/s
      </p>

      <p>
        <strong>Condition:</strong> {weather.weather}
      </p>
    </div>
  );
}
