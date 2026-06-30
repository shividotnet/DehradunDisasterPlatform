import { useEffect, useState } from "react";

export default function AIAdvisory() {
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/prediction")
      .then((res) => res.json())
      .then((data) => setPrediction(data))
      .catch((err) => console.log(err));
  }, []);

  if (!prediction) {
    return (
      <div className="card">
        <h2>🤖 AI Advisory</h2>
        <p>Loading AI...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>🤖 AI Advisory</h2>

      <p>
        🌊 Flood Risk: <strong>{prediction.flood_risk}%</strong>
      </p>

      <p>
        ⛰️ Landslide Risk: <strong>{prediction.landslide_risk}%</strong>
      </p>

      <p>
        🌡️ Heatwave Risk: <strong>{prediction.heatwave_risk}%</strong>
      </p>

      <p>
        🌧 Rainfall Forecast: <strong>{prediction.rainfall_forecast} mm</strong>
      </p>

      <hr />

      <h4>AI Recommendations</h4>

      <ul>
        {prediction.flood_risk > 60 && <li>⚠️ Prepare flood response teams</li>}

        {prediction.heatwave_risk > 70 && <li>☀️ Issue heatwave advisory</li>}

        {prediction.landslide_risk > 50 && <li>⛰️ Monitor hill slopes</li>}

        {prediction.flood_risk < 60 &&
          prediction.heatwave_risk < 70 &&
          prediction.landslide_risk < 50 && (
            <li>✅ Conditions currently stable</li>
          )}
      </ul>
    </div>
  );
}
