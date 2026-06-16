import Navbar from "../components/Navbar";

export default function Predictions() {
  return (
    <div className="dashboard">
      <Navbar />

      <h1 className="title">AI Prediction Center</h1>

      <div className="kpi-grid">
        <div className="kpi danger">
          <h3>Flood Risk</h3>
          <h1>65%</h1>
        </div>

        <div className="kpi warning">
          <h3>Landslide Risk</h3>
          <h1>35%</h1>
        </div>

        <div className="kpi danger">
          <h3>Heatwave Risk</h3>
          <h1>80%</h1>
        </div>

        <div className="kpi">
          <h3>Rainfall Forecast</h3>
          <h1>142 mm</h1>
        </div>
      </div>

      <div className="card">
        <h2>AI Recommendations</h2>

        <ul>
          <li>Deploy SDRF near Rajpur Road</li>
          <li>Issue Red Rainfall Alert</li>
          <li>Prepare Evacuation Shelters</li>
          <li>Monitor River Discharge Levels</li>
          <li>Increase Ambulance Availability</li>
        </ul>
      </div>
    </div>
  );
}
