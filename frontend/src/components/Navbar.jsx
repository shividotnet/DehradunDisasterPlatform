import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Reports", path: "/reports" },
    { name: "Predictions", path: "/predictions" },
    { name: "Resources", path: "/resources" },
    { name: "Analytics", path: "/analytics" },
    { name: "Command Center", path: "/command-center" },
    { name: "Live News", path: "/live-news" },
    { name: "Volunteer", path: "/volunteer" },
    { name: "Simulation", path: "/simulation" },
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "16px",
        padding: "18px",
        background: "#061632",
        borderRadius: "18px",
        marginBottom: "30px",
        border: "1px solid #16396b",
      }}
    >
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          style={{
            textDecoration: "none",
            color: location.pathname === link.path ? "#ffffff" : "#6aa9ff",
            background:
              location.pathname === link.path ? "#2563eb" : "transparent",
            padding: "10px 18px",
            borderRadius: "10px",
            fontWeight: 600,
            transition: "0.25s",
          }}
        >
          {link.name}
        </Link>
      ))}
    </div>
  );
}
