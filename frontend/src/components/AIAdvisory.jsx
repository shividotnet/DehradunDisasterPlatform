import { useEffect, useState } from "react";

export default function AIAdvisory() {
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
    const loadPrediction = () => {
      fetch("http://127.0.0.1:8000/prediction")
        .then((res) => res.json())
        .then((data) => setPrediction(data));
    };

    loadPrediction();

    const interval = setInterval(loadPrediction, 60000);

    return () => clearInterval(interval);
  }, []);

  if (!prediction) {
    return <div className="card">Loading AI...</div>;
  }

  return (
    <div className="card">
      <h2>🤖 AI Advisory</h2>

      <p>
        <strong>Risk:</strong> {prediction.risk}
      </p>

      <p>
        <strong>Flood Probability:</strong> {prediction.probability}%
      </p>

      <ul>
        {prediction.reasons.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
