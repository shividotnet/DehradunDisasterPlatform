import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

const reportIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/564/564619.png",
  iconSize: [32, 32],
});

const resourceIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2967/2967350.png",
  iconSize: [32, 32],
});

export default function GISMap() {
  const [riskZones, setRiskZones] = useState([]);
  const [resources, setResources] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    loadData();

    const interval = setInterval(() => {
      loadData();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  async function loadData() {
    try {
      const riskRes = await fetch("http://127.0.0.1:8000/risk-zones");

      const resourceRes = await fetch(
        "http://127.0.0.1:8000/resource-locations",
      );

      const reportRes = await fetch("http://127.0.0.1:8000/citizen-reports");

      setRiskZones(await riskRes.json());
      setResources(await resourceRes.json());
      setReports(await reportRes.json());
    } catch (err) {
      console.log(err);
    }
  }

  const getColor = (risk) => {
    if (risk === "High") return "red";
    if (risk === "Medium") return "orange";
    return "green";
  };

  return (
    <div className="card">
      <h2>🗺 AI-GIS Risk Map</h2>

      <MapContainer
        center={[30.3165, 78.0322]}
        zoom={12}
        style={{
          height: "550px",
          width: "100%",
          borderRadius: "15px",
        }}
      >
        <TileLayer
          attribution="OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Risk Zones */}
        {riskZones.map((zone, index) => (
          <div key={index}>
            <Marker position={[zone.lat, zone.lon]}>
              <Popup>
                <strong>{zone.name}</strong>
                <br />
                Risk Level: {zone.risk}
              </Popup>
            </Marker>

            <Circle
              center={[zone.lat, zone.lon]}
              radius={600}
              pathOptions={{
                color: getColor(zone.risk),
                fillOpacity: 0.25,
              }}
            />
          </div>
        ))}

        {/* Resources */}
        {resources.map((resource, index) => (
          <Marker
            icon={resourceIcon}
            key={index}
            position={[resource.lat, resource.lon]}
          >
            <Popup>🚑 {resource.name}</Popup>
          </Marker>
        ))}

        {/* Citizen Reports */}
        {reports.map((report, index) => {
          if (!report.lat || !report.lon) return null;

          return (
            <Marker
              icon={reportIcon}
              key={index}
              position={[report.lat, report.lon]}
            >
              <Popup>
                <strong>📢 {report.location}</strong>
                <br />
                {report.report}
                <br />
                Severity: {report.severity}
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
