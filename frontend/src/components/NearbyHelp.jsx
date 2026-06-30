import { useState } from "react";

export default function NearbyHelp() {
  const [show, setShow] = useState(false);
  const [help, setHelp] = useState(null);

  const findHelp = async () => {
    navigator.geolocation.getCurrentPosition(
      async () => {
        try {
          const response = await fetch(
            "http://127.0.0.1:8000/resource-locations",
          );

          const resources = await response.json();

          const nearest = resources[0];

          setHelp(nearest);
          setShow(true);
        } catch (err) {
          console.error(err);
        }
      },
      () => {
        alert("Please allow location access");
      },
    );
  };

  return (
    <>
      <button
        onClick={findHelp}
        style={{
          position: "fixed",
          bottom: "95px",
          right: "25px",
          width: "58px",
          height: "58px",
          borderRadius: "50%",
          border: "none",
          background: "linear-gradient(135deg,#3b82f6,#1d4ed8)",
          color: "white",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 8px 25px rgba(59,130,246,0.45)",
        }}
      >
        📍
      </button>

      {show && help && (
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
              background: "#0f172a",
              color: "white",
              padding: "25px",
              borderRadius: "15px",
              width: "450px",
              maxWidth: "95%",
            }}
          >
            <h2>📍 Nearby Emergency Help</h2>

            <hr />

            <h3>📞 Emergency Contacts</h3>

            <div
              style={{
                lineHeight: "1.8",
                marginBottom: "15px",
              }}
            >
              🚨 Emergency: 112 <br />
              🚑 Ambulance: 108 <br />
              🔥 Fire Brigade: 101 <br />
              🌊 Disaster Control: 1070 <br />
              🏛 District Emergency: 1077 <br />
            </div>

            <hr />

            <h3>🏥 {help.name}</h3>

            <p>
              📍 Coordinates: {help.lat}, {help.lon}
            </p>

            <p>📞 Resource Contact: +91-XXXXXXXXXX</p>

            <p>👤 Shelter / Resource Head: To Be Connected</p>

            <a
              href={`https://www.google.com/maps?q=${help.lat},${help.lon}`}
              target="_blank"
              rel="noreferrer"
            >
              <button
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "10px",
                  marginBottom: "10px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                🗺 Navigate
              </button>
            </a>

            <button
              onClick={() => setShow(false)}
              style={{
                width: "100%",
                padding: "12px",
                background: "#334155",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
