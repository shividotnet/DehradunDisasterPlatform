import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#08152f",
        padding: "15px",
        borderRadius: "15px",
        marginBottom: "20px",
        display: "flex",
        gap: "20px",
        justifyContent: "center",
      }}
    >
      <Link to="/" style={{ color: "#60a5fa" }}>
        Dashboard
      </Link>

      <Link to="/reports" style={{ color: "#60a5fa" }}>
        Reports
      </Link>

      <Link to="/predictions" style={{ color: "#60a5fa" }}>
        Predictions
      </Link>

      <Link to="/resources" style={{ color: "#60a5fa" }}>
        Resources
      </Link>

      <Link to="/analytics" style={{ color: "#60a5fa" }}>
        Analytics
      </Link>
    </nav>
  );
}
