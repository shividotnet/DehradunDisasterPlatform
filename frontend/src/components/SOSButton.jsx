import { useState } from "react";

export default function SOSButton() {
  const [show, setShow] = useState(false);

  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("Flood");

  const sendSOS = async () => {
    try {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          await fetch("http://127.0.0.1:8000/report", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              location,
              report: `SOS - ${type}: ${message}`,
              severity: "High",
              lat,
              lon,
            }),
          });

          alert("🚨 SOS Sent Successfully");

          setShow(false);
          setLocation("");
          setMessage("");
          setType("Flood");
        },
        () => {
          alert(
            "Location access denied. Please allow location access and try again.",
          );
        },
      );
    } catch (err) {
      console.log(err);
    }
  };

  const useCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(
          `Lat: ${position.coords.latitude.toFixed(
            4,
          )}, Lon: ${position.coords.longitude.toFixed(4)}`,
        );
      },
      () => {
        alert("Unable to access location");
      },
    );
  };

  return (
    <>
      <button
        onClick={() => setShow(true)}
        style={{
          position: "fixed",
          bottom: "25px",
          right: "25px",
          width: "58px",
          height: "58px",
          borderRadius: "50%",
          border: "none",
          background: "linear-gradient(135deg,#ef4444,#b91c1c)",
          color: "white",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 8px 25px rgba(239,68,68,0.45)",
        }}
      >
        🚨
      </button>

      {show && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10000,
          }}
        >
          <div
            style={{
              width: "550px",
              maxWidth: "95%",
              background: "#0f172a",
              color: "white",
              padding: "25px",
              borderRadius: "15px",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <h2>🚨 Emergency SOS Center</h2>

            <hr />

            <h3>📞 Emergency Contacts</h3>

            <div
              style={{
                lineHeight: "2",
                marginBottom: "15px",
              }}
            >
              🚨 Emergency Response: <a href="tel:112">112</a>
              <br />
              🚑 Ambulance: <a href="tel:108">108</a>
              <br />
              🔥 Fire Brigade: <a href="tel:101">101</a>
              <br />
              🌊 Disaster Control Room: <a href="tel:1070">1070</a>
              <br />
              🏛 District Emergency: <a href="tel:1077">1077</a>
              <br />
              👩 Women Helpline: <a href="tel:1090">1090</a>
              <br />
              🧒 Child Helpline: <a href="tel:1098">1098</a>
            </div>

            <hr />

            <h3>📍 Send SOS Request</h3>

            <button
              onClick={useCurrentLocation}
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "10px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              📍 Use My Current Location
            </button>

            <input
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px",
              }}
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px",
              }}
            >
              <option>Flood</option>
              <option>Medical Emergency</option>
              <option>Rescue Required</option>
              <option>Fire</option>
              <option>Landslide</option>
              <option>Waterlogging</option>
            </select>

            <textarea
              placeholder="Describe the emergency..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "15px",
                borderRadius: "8px",
              }}
            />

            <div
              style={{
                display: "flex",
                gap: "10px",
              }}
            >
              <button
                onClick={sendSOS}
                style={{
                  flex: 1,
                  background: "linear-gradient(135deg,#ef4444,#b91c1c)",
                  color: "white",
                  border: "none",
                  padding: "12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                🚨 SEND SOS
              </button>

              <button
                onClick={() => setShow(false)}
                style={{
                  flex: 1,
                  background: "#334155",
                  color: "white",
                  border: "none",
                  padding: "12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
