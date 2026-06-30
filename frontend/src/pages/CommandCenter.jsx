import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

export default function CommandCenter() {
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/incident-feed")
      .then((res) => res.json())
      .then((data) => setIncidents(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="dashboard">
      <Navbar />

      <h1 className="title">🚨 AI Command Center</h1>

      <div className="kpi-grid">
        <div className="kpi danger">
          <h3>Active Incidents</h3>
          <h1>{incidents.length}</h1>
        </div>

        <div className="kpi warning">
          <h3>High Risk Zones</h3>
          <h1>
            {
              incidents.filter((incident) => incident.severity === "High")
                .length
            }
          </h1>
        </div>

        <div className="kpi">
          <h3>Resources Active</h3>
          <h1>28</h1>
        </div>

        <div className="kpi">
          <h3>Shelters Open</h3>
          <h1>8</h1>
        </div>
      </div>

      <div className="resource-grid">
        <div className="card">
          <h2>🤖 AI Recommendations</h2>

          <ul>
            <li>Deploy SDRF near Rajpur Road</li>
            <li>Issue rainfall warning</li>
            <li>Monitor drainage network</li>
            <li>Prepare evacuation shelters</li>
            <li>Increase ambulance readiness</li>
          </ul>
        </div>

        <div className="card">
          <h2>🚨 Critical Areas</h2>

          {incidents.map((incident, index) => (
            <p key={index}>
              {incident.severity === "High"
                ? "🔴"
                : incident.severity === "Medium"
                  ? "🟠"
                  : "🟢"}{" "}
              {incident.location}
            </p>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: "20px" }}>
        <h2>🚨 Live Incident Feed</h2>

        {incidents.length === 0 ? (
          <p>No active incidents.</p>
        ) : (
          incidents.map((incident, index) => (
            <div
              key={index}
              style={{
                background: "#071a33",
                padding: "12px",
                marginBottom: "10px",
                borderRadius: "10px",
              }}
            >
              <div
                style={{
                  color:
                    incident.severity === "High"
                      ? "#ff4d4d"
                      : incident.severity === "Medium"
                        ? "#ffb84d"
                        : "#4dff88",
                  fontWeight: "600",
                }}
              >
                ● {incident.severity}
              </div>

              <div
                style={{
                  color: "#5ea2ff",
                  fontWeight: "600",
                  marginTop: "5px",
                }}
              >
                {incident.location}
              </div>

              <div style={{ color: "#d0d0d0" }}>{incident.report}</div>

              <small style={{ color: "#999" }}>{incident.time}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
