import { useEffect, useState } from "react";

export default function ResourceMap() {
  const [resources, setResources] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/resources")
      .then((res) => res.json())
      .then((data) => setResources(data));
  }, []);

  if (!resources) {
    return (
      <div className="card">
        <h2>🚑 Resource Deployment</h2>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>🚑 Resource Deployment</h2>

      <p>👮 SDRF Teams: {resources.sdrf_teams}</p>

      <p>🚓 NDRF Units: {resources.ndrf_units}</p>

      <p>🛶 Rescue Boats: {resources.rescue_boats}</p>

      <p>🏠 Shelters: {resources.shelters}</p>

      <p>🚑 Ambulances: {resources.ambulances}</p>
    </div>
  );
}
