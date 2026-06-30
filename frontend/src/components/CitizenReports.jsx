import { useEffect, useState } from "react";

export default function CitizenReports() {
  const [reports, setReports] = useState([]);

  const loadReports = () => {
    fetch("http://127.0.0.1:8000/citizen-reports")
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadReports();

    const interval = setInterval(() => {
      loadReports();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card">
      <h2>📸 Citizen Intelligence</h2>

      {reports.map((report, index) => (
        <div
          key={index}
          style={{
            background: "#071a33",
            padding: "12px",
            borderRadius: "10px",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "6px",
            }}
          >
            <span
              style={{
                color: "#5ea2ff",
                fontWeight: "600",
              }}
            >
              {report.location}
            </span>

            <span
              style={{
                color:
                  report.severity === "High"
                    ? "#ff4d4d"
                    : report.severity === "Medium"
                      ? "#ffb84d"
                      : "#4dff88",
              }}
            >
              ● {report.severity}
            </span>
          </div>

          <div
            style={{
              color: "#d0d0d0",
            }}
          >
            {report.report}
          </div>
        </div>
      ))}
    </div>
  );
}
