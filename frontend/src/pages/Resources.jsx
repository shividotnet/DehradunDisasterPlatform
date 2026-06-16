import Navbar from "../components/Navbar";

export default function Resources() {
  return (
    <div className="dashboard">
      <Navbar />

      <h1 className="title">Resource Command Center</h1>

      {/* Top KPIs */}

      <div className="kpi-grid">
        <div className="kpi-card">
          <h3>🚑 Ambulances</h3>
          <h1>22</h1>
        </div>

        <div className="kpi-card">
          <h3>🚤 Boats</h3>
          <h1>14</h1>
        </div>

        <div className="kpi-card">
          <h3>🏠 Shelters</h3>
          <h1>8</h1>
        </div>

        <div className="kpi-card">
          <h3>👮 SDRF Teams</h3>
          <h1>15</h1>
        </div>
      </div>

      {/* Middle Section */}

      <div className="resource-grid">
        <div className="card">
          <h2>📊 Resource Status</h2>

          <div className="resource-row">
            <span>Ambulances</span>
            <span>14 Available / 8 Active</span>
          </div>

          <div className="resource-row">
            <span>Boats</span>
            <span>9 Available / 5 Active</span>
          </div>

          <div className="resource-row">
            <span>Shelters</span>
            <span>8 Ready</span>
          </div>

          <div className="resource-row">
            <span>SDRF</span>
            <span>10 Available / 5 Active</span>
          </div>
        </div>

        <div className="card">
          <h2>⚡ Utilization</h2>

          <p>Ambulances</p>
          <div className="progress">
            <div style={{ width: "36%" }} />
          </div>

          <p>Boats</p>
          <div className="progress">
            <div style={{ width: "35%" }} />
          </div>

          <p>SDRF</p>
          <div className="progress">
            <div style={{ width: "50%" }} />
          </div>
        </div>
      </div>

      {/* Bottom */}

      <div className="card">
        <h2>🗺️ Live Deployment Overview</h2>

        <div className="deployment-map">
          <div className="zone green">
            Rajpur Road
            <span>5 Teams</span>
          </div>

          <div className="zone orange">
            ISBT
            <span>3 Teams</span>
          </div>

          <div className="zone red">
            Clock Tower
            <span>7 Teams</span>
          </div>
        </div>
      </div>
    </div>
  );
}
