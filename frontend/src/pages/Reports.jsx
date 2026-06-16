import Navbar from "../components/Navbar";

export default function Reports() {
  return (
    <div className="dashboard">
      <Navbar />

      <h1 className="title">Citizen Reporting Portal</h1>

      {/* KPI Cards */}

      <div className="kpi-grid">
        <div className="kpi">
          <h3>Total Reports</h3>
          <h1>521</h1>
        </div>

        <div className="kpi">
          <h3>High Priority</h3>
          <h1>84</h1>
        </div>

        <div className="kpi">
          <h3>Resolved</h3>
          <h1>413</h1>
        </div>

        <div className="kpi">
          <h3>Open Cases</h3>
          <h1>108</h1>
        </div>
      </div>

      {/* Main Section */}

      <div className="reports-layout">
        {/* Submit Report */}

        <div className="card">
          <h2>📝 Submit Incident Report</h2>

          <input type="text" placeholder="Enter Location" />

          <select className="custom-select">
            <option>Waterlogging</option>
            <option>Flood</option>
            <option>Landslide</option>
            <option>Road Block</option>
            <option>Power Failure</option>
          </select>

          <select className="custom-select">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <textarea rows="5" placeholder="Describe the incident..." />

          <button className="submit-btn">Submit Report</button>
        </div>

        {/* Live Feed */}

        <div className="card">
          <h2>🚨 Live Incident Feed</h2>

          <div className="incident-item">
            <strong>Rajpur Road</strong>
            <span className="high">HIGH</span>
          </div>

          <div className="incident-item">
            <strong>ISBT</strong>
            <span className="medium">MEDIUM</span>
          </div>

          <div className="incident-item">
            <strong>Clock Tower</strong>
            <span className="low">LOW</span>
          </div>

          <div className="incident-item">
            <strong>Prem Nagar</strong>
            <span className="medium">MEDIUM</span>
          </div>

          <div className="incident-item">
            <strong>Ballupur</strong>
            <span className="high">HIGH</span>
          </div>
        </div>
      </div>
    </div>
  );
}
