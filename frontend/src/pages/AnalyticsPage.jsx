import Navbar from "../components/Navbar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const floodData = [
  { month: "Jan", value: 18 },
  { month: "Feb", value: 25 },
  { month: "Mar", value: 34 },
  { month: "Apr", value: 52 },
  { month: "May", value: 70 },
  { month: "Jun", value: 128 },
];

const reportData = [
  { zone: "Rajpur", reports: 120 },
  { zone: "ISBT", reports: 80 },
  { zone: "Clock Tower", reports: 65 },
  { zone: "Prem Nagar", reports: 40 },
];

export default function AnalyticsPage() {
  return (
    <div className="dashboard">
      <Navbar />

      <h1 className="title">Historical Analytics</h1>

      <div className="analytics-grid">
        <div className="card">
          <h2>Flood Incidents Trend</h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={floodData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line dataKey="value" stroke="#60a5fa" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2>Citizen Reports by Zone</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reportData}>
              <XAxis dataKey="zone" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="reports" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
