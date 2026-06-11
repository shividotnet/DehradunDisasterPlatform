import {
  MapContainer,
  TileLayer,
  GeoJSON,
  Marker,
  Popup,
  CircleMarker,
} from "react-leaflet";

import { useEffect, useState } from "react";

import "leaflet/dist/leaflet.css";

export default function GISMap() {
  const [roads, setRoads] = useState(null);
  const [hotspots, setHotspots] = useState(null);

  const [zones, setZones] = useState([]);

  const [resources, setResources] = useState([]);

  useEffect(() => {
    // Roads
    fetch("/data/dehradun_roads.geojson")
      .then((res) => res.json())
      .then((data) => setRoads(data));

    // Waterlogging
    fetch("/data/waterlogging.geojson")
      .then((res) => res.json())
      .then((data) => setHotspots(data));

    // AI Risk Zones
    fetch("http://127.0.0.1:8000/risk-zones")
      .then((res) => res.json())
      .then((data) => setZones(data));

    // Resources
    fetch("http://127.0.0.1:8000/resource-locations")
      .then((res) => res.json())
      .then((data) => setResources(data));
  }, []);

  const riskColor = (risk) => {
    if (risk === "High") return "red";
    if (risk === "Medium") return "orange";
    return "green";
  };

  return (
    <div className="card">
      <h2>🗺 GIS Disaster Intelligence Map</h2>

      <MapContainer
        center={[30.3165, 78.0322]}
        zoom={12}
        style={{
          height: "550px",
          width: "100%",
        }}
      >
        {/* Base Map */}
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* Roads */}
        {roads && <GeoJSON data={roads} />}

        {/* Waterlogging Hotspots */}
        {hotspots &&
          hotspots.features.map((spot, index) => (
            <Marker
              key={index}
              position={[
                spot.geometry.coordinates[1],
                spot.geometry.coordinates[0],
              ]}
            >
              <Popup>
                <strong>{spot.properties.location}</strong>
                <br />
                Waterlogging Risk: {spot.properties.risk}
              </Popup>
            </Marker>
          ))}

        {/* AI Risk Zones */}
        {zones.map((zone, index) => (
          <CircleMarker
            key={index}
            center={[zone.lat, zone.lon]}
            radius={25}
            pathOptions={{
              color: riskColor(zone.risk),
              fillColor: riskColor(zone.risk),
              fillOpacity: 1,
            }}
          >
            <Popup>
              <strong>{zone.name}</strong>
              <br />
              Risk Level: {zone.risk}
            </Popup>
          </CircleMarker>
        ))}

        {/* Resources */}
        {resources.map((resource, index) => (
          <Marker key={index} position={[resource.lat, resource.lon]}>
            <Popup>🚑 {resource.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
