import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

const API = "http://127.0.0.1:8000";

export default function Predictions() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrediction();

    const interval = setInterval(fetchPrediction, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchPrediction = async () => {
    try {
      const res = await fetch(`${API}/prediction`);
      const data = await res.json();

      console.log(data);

      setPrediction(data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  const getClass = (risk) => {
    if (risk >= 75) return "danger";
    if (risk >= 50) return "warning";
    return "";
  };

  if (loading) {
    return (
      <div className="dashboard">
        <Navbar />
        <h1 className="title">AI Prediction Center</h1>
        <div className="card">
          <h2>Loading latest predictions...</h2>
        </div>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="dashboard">
        <Navbar />
        <h1 className="title">AI Prediction Center</h1>
        <div className="card">
          <h2>Unable to load prediction data.</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Navbar />

      <div className="prediction-header">
        <div>
          <h1 className="prediction-title">AI Prediction Engine</h1>

          <p className="prediction-subtitle">
            Real-Time Disaster Risk Assessment
          </p>
        </div>

        <div className="live-chip">
          LIVE • {new Date().toLocaleTimeString()}
        </div>
      </div>

      <div className="prediction-grid">
        <div className={`prediction-card ${getClass(prediction.flood_risk)}`}>
          <span className="card-label">Flood Risk</span>

          <h1>{prediction.flood_risk}%</h1>

          <div className="status-chip">{prediction.alert_level}</div>
        </div>

        <div
          className={`prediction-card ${getClass(prediction.landslide_risk)}`}
        >
          <span className="card-label">Landslide Risk</span>

          <h1>{prediction.landslide_risk}%</h1>

          <div className="status-chip">Low</div>
        </div>

        <div
          className={`prediction-card ${getClass(prediction.heatwave_risk)}`}
        >
          <span className="card-label">Heatwave Risk</span>

          <h1>{prediction.heatwave_risk}%</h1>

          <div className="status-chip">High</div>
        </div>

        <div className="prediction-card">
          <span className="card-label">Rainfall Forecast</span>

          <h1>{prediction.rainfall_forecast} mm</h1>

          <div className="status-chip">Current</div>
        </div>
      </div>

      <div className="prediction-info">
        <div className="card">
          <h2>Current Weather</h2>

          <div className="weather-row">
            <span>Temperature</span>
            <strong>{prediction.temperature}°C</strong>
          </div>

          <div className="weather-row">
            <span>Humidity</span>
            <strong>{prediction.humidity}%</strong>
          </div>

          <div className="weather-row">
            <span>Wind Speed</span>
            <strong>{prediction.wind} m/s</strong>
          </div>

          <div className="weather-row">
            <span>Rainfall</span>
            <strong>{prediction.rainfall_forecast} mm</strong>
          </div>
        </div>

        <div className="card">
          <h2>AI Assessment</h2>

          <p className="assessment">
            {prediction.assessment ||
              "Current atmospheric conditions are continuously analysed using weather observations and disaster prediction models. Operational monitoring is recommended."}
          </p>

          <div className="confidence-box">
            <span>Prediction Confidence</span>

            <strong>{prediction.confidence || 92}%</strong>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Operational Recommendations</h2>

        <div className="recommendation-list">
          {(prediction.recommendations || []).map((item, index) => (
            <div className="recommendation-card" key={index}>
              <div className="priority">
                {index === 0 ? "HIGH" : index === 1 ? "MEDIUM" : "LOW"}
              </div>

              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
