import { useEffect, useState } from "react";

export default function AlertBanner() {
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    loadAlert();

    const interval = setInterval(() => {
      loadAlert();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const loadAlert = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/alert");

      const data = await res.json();

      setAlert(data);
    } catch (err) {
      console.log(err);
    }
  };

  if (!alert) return null;

  let bgColor = "#16a34a";
  let emoji = "🟢";

  if (alert.level === "RED") {
    bgColor = "#dc2626";
    emoji = "🔴";
  } else if (alert.level === "ORANGE") {
    bgColor = "#ea580c";
    emoji = "🟠";
  } else if (alert.level === "YELLOW") {
    bgColor = "#eab308";
    emoji = "🟡";
  }

  return (
    <div
      style={{
        background: bgColor,
        color: "white",
        padding: "8px 14px",
        borderRadius: "8px",
        marginBottom: "12px",
        fontSize: "13px",
        fontWeight: "600",
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      <marquee>
        {emoji} {alert.level} ALERT | {alert.message}
        {" | "}
        Location: {alert.location}
        {" | "}
        Alert Score: {alert.score}
      </marquee>
    </div>
  );
}
