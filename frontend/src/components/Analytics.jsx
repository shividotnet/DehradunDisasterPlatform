export default function Analytics() {
  return (
    <div className="card">
      <h2>📊 Disaster Analytics</h2>

      <p>Flood Risk Trend</p>

      <progress value="80" max="100"></progress>

      <p>Waterlogging Severity</p>

      <progress value="65" max="100"></progress>

      <p>Citizen Alert Activity</p>

      <progress value="40" max="100"></progress>
    </div>
  );
}
