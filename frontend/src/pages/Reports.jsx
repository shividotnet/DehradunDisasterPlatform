import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Reports() {
  const [reports, setReports] = useState([]);

  const [location, setLocation] = useState("");
  const [type, setType] = useState("Waterlogging");
  const [severity, setSeverity] = useState("Low");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = () => {
    fetch("http://127.0.0.1:8000/citizen-reports")
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch((err) => console.error(err));
  };

  const submitReport = async () => {
    const newReport = {
      location,
      type,
      severity,
      report: description,
    };

    try {
      await fetch("http://127.0.0.1:8000/report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newReport),
      });

      setLocation("");
      setDescription("");
      setSeverity("Low");
      setType("Waterlogging");

      loadReports();

      alert("Report Submitted Successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to submit report");
    }
  };

  return (
    <div className="dashboard">
      <Navbar />

      <h1 className="title">Citizen Reporting Portal</h1>

      {/* KPI CARDS */}

      <div className="kpi-grid">
        <div className="kpi">
          <h3>Total Reports</h3>
          <h1>{reports.length}</h1>
        </div>

        <div className="kpi">
          <h3>High Priority</h3>
          <h1>{reports.filter((r) => r.severity === "High").length}</h1>
        </div>

        <div className="kpi">
          <h3>Resolved</h3>
          <h1>413</h1>
        </div>

        <div className="kpi">
          <h3>Open Cases</h3>
          <h1>{reports.length}</h1>
        </div>
      </div>

      <div className="reports-layout">
        {/* REPORT FORM */}

        <div className="card">
          <h2>📝 Submit Incident Report</h2>

          <input
            type="text"
            placeholder="Enter Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <select
            className="custom-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>Waterlogging</option>
            <option>Flood</option>
            <option>Landslide</option>
            <option>Road Block</option>
            <option>Power Failure</option>
          </select>

          <select
            className="custom-select"
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <textarea
            rows="5"
            placeholder="Describe the incident..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="submit-btn" onClick={submitReport}>
            Submit Report
          </button>
        </div>

        {/* LIVE FEED */}

        <div className="card">
          <h2>🚨 Live Incident Feed</h2>

          {reports.map((report, index) => (
            <div key={index} className="incident-item">
              <strong>{report.location}</strong>

              <span
                className={
                  report.severity === "High"
                    ? "high"
                    : report.severity === "Medium"
                      ? "medium"
                      : "low"
                }
              >
                {report.severity.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
