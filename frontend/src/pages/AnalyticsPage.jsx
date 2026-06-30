import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const API = "http://127.0.0.1:8000";

const COLORS = ["#2563eb", "#38bdf8", "#60a5fa"];

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);

  const loadAnalytics = async () => {
    try {
      const res = await fetch(`${API}/analytics`);

      const data = await res.json();

      setAnalytics(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadAnalytics();

    const timer = setInterval(loadAnalytics, 30000);

    return () => clearInterval(timer);
  }, []);

  if (!analytics) {
    return (
      <div className="dashboard">
        <Navbar />

        <h1 className="prediction-title">Analytics Dashboard</h1>

        <div className="card">Loading analytics...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Navbar />

      <div className="prediction-header">
        <div>
          <h1 className="prediction-title">Analytics Dashboard</h1>

          <p className="prediction-subtitle">
            Operational Intelligence & Historical Trends
          </p>
        </div>

        <div className="live-chip">
          LIVE • {new Date().toLocaleTimeString()}
        </div>
      </div>

      <div className="prediction-grid">
        <div className="prediction-card">
          <span className="card-label">INCIDENTS</span>

          <h1>{analytics.summary.incidents}</h1>
        </div>

        <div className="prediction-card">
          <span className="card-label">REPORTS TODAY</span>

          <h1>{analytics.summary.reports_today}</h1>
        </div>

        <div className="prediction-card">
          <span className="card-label">ACTIVE RESOURCES</span>

          <h1>{analytics.summary.resources}</h1>
        </div>

        <div className="prediction-card">
          <span className="card-label">AVG RESPONSE</span>

          <h1>{analytics.summary.response_time} min</h1>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="card">
          <h2>Flood Trend</h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.flood_trend}>
              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="value"
                stroke="#60a5fa"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2>Citizen Reports</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics.reports_by_zone}>
              <XAxis dataKey="zone" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="reports" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="card">
          <h2>Risk Distribution</h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analytics.risk_distribution}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {analytics.risk_distribution.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2>AI Summary</h2>

          <p className="assessment">{analytics.summary_text}</p>
        </div>
      </div>
    </div>
  );
}
