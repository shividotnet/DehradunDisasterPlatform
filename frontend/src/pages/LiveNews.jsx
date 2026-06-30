import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";

const API = "http://127.0.0.1:8000";

export default function LiveNews() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const loadNews = async () => {
    try {
      const res = await fetch(`${API}/news`);
      const json = await res.json();

      setData(json);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadNews();

    const timer = setInterval(loadNews, 300000);

    return () => clearInterval(timer);
  }, []);

  const news = useMemo(() => {
    if (!data) return [];

    return data.news.filter((item) => {
      const matchCategory = filter === "All" || item.category === filter;

      const matchSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [data, filter, search]);

  const severityColor = (severity) => {
    switch (severity) {
      case "Red":
        return "#ef4444";

      case "Orange":
        return "#f97316";

      case "Yellow":
        return "#eab308";

      default:
        return "#22c55e";
    }
  };

  if (loading) {
    return (
      <div className="dashboard">
        <Navbar />

        <div className="card">
          <h2>Loading Disaster Intelligence...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Navbar />

      <div className="prediction-header">
        <div>
          <h1 className="prediction-title">Disaster Intelligence</h1>

          <p className="prediction-subtitle">
            Real-Time Disaster News Monitoring
          </p>
        </div>

        <div
          className="live-chip"
          style={{
            background: severityColor(data.alert_level),
            color: "#fff",
          }}
        >
          {data.alert_level}
        </div>
      </div>

      <div className="prediction-info">
        <div className="card">
          <h2>AI Situation Summary</h2>

          <p className="assessment">{data.summary}</p>

          <div className="confidence-box">
            <span>Last Updated</span>

            <strong>{data.last_updated}</strong>
          </div>
        </div>

        <div className="card">
          <h2>System Overview</h2>

          <div className="weather-row">
            <span>Articles</span>

            <strong>{data.news.length}</strong>
          </div>

          <div className="weather-row">
            <span>Alert Level</span>

            <strong
              style={{
                color: severityColor(data.alert_level),
              }}
            >
              {data.alert_level}
            </strong>
          </div>

          <div className="weather-row">
            <span>Auto Refresh</span>

            <strong>5 Minutes</strong>
          </div>

          <div className="weather-row">
            <span>Status</span>

            <strong
              style={{
                color: "#22c55e",
              }}
            >
              LIVE
            </strong>
          </div>
        </div>
      </div>

      <div
        className="card"
        style={{
          marginTop: 25,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 20,
            flexWrap: "wrap",
            marginBottom: 25,
          }}
        >
          <input
            placeholder="Search disaster news..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: 12,
              borderRadius: 10,
              border: "none",
              background: "#10294f",
              color: "#fff",
            }}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{
              padding: 12,
              borderRadius: 10,
              background: "#10294f",
              color: "#fff",
              border: "none",
            }}
          >
            <option>All</option>
            <option>Flood</option>
            <option>Landslide</option>
            <option>Weather</option>
            <option>Fire</option>
            <option>General</option>
          </select>
        </div>

        <div className="recommendation-list">
          {news.map((item, index) => (
            <div key={index} className="recommendation-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 15,
                }}
              >
                <span
                  className="status-chip"
                  style={{
                    background: severityColor(item.severity),
                    color: "#fff",
                  }}
                >
                  {item.severity}
                </span>

                <small>{item.time}</small>
              </div>

              <h3
                style={{
                  marginBottom: 12,
                }}
              >
                {item.title}
              </h3>

              <p>{item.description}</p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 20,
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    color: "#60a5fa",
                  }}
                >
                  {item.category}
                </span>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    textDecoration: "none",
                    color: "#60a5fa",
                    fontWeight: 600,
                  }}
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
