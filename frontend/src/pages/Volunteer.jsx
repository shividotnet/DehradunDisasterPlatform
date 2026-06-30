import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";

const API = "http://127.0.0.1:8000";

export default function Volunteer() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    address: "",
    skill: "Medical",
    experience: "",
    availability: "Available",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchVolunteers();

    const interval = setInterval(fetchVolunteers, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchVolunteers = async () => {
    try {
      const res = await fetch(`${API}/volunteers`);
      const json = await res.json();

      setData(json);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const registerVolunteer = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API}/volunteers/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const json = await res.json();

      setMessage(json.message);

      setShowForm(false);

      setForm({
        name: "",
        email: "",
        phone: "",
        age: "",
        address: "",
        skill: "Medical",
        experience: "",
        availability: "Available",
      });

      fetchVolunteers();
    } catch (err) {
      console.log(err);
    }
  };

  const volunteers = useMemo(() => {
    if (!data) return [];

    return data.volunteers.filter((v) => {
      const searchMatch =
        v.name.toLowerCase().includes(search.toLowerCase()) ||
        v.address.toLowerCase().includes(search.toLowerCase());

      const filterMatch = filter === "All" || v.skill === filter;

      return searchMatch && filterMatch;
    });
  }, [data, search, filter]);

  if (loading) {
    return (
      <div className="dashboard">
        <Navbar />

        <div className="card">
          <h2>Loading Volunteer Network...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Navbar />

      <div className="prediction-header">
        <div>
          <h1 className="prediction-title">Volunteer Network</h1>

          <p className="prediction-subtitle">Disaster Response Coordination</p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <button className="primary-btn" onClick={() => setShowForm(true)}>
            Register Volunteer
          </button>

          <div className="live-chip">
            LIVE • {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      {message && (
        <div
          className="card"
          style={{
            marginBottom: 20,
            borderLeft: "4px solid #22c55e",
          }}
        >
          {message}
        </div>
      )}

      <div className="prediction-grid">
        <div className="prediction-card">
          <span className="card-label">Total Volunteers</span>

          <h1>{data.overview.total}</h1>
        </div>

        <div className="prediction-card">
          <span className="card-label">Available</span>

          <h1>{data.overview.available}</h1>
        </div>

        <div className="prediction-card">
          <span className="card-label">Busy</span>

          <h1>{data.overview.busy}</h1>
        </div>

        <div className="prediction-card">
          <span className="card-label">Medical Teams</span>

          <h1>{data.overview.medical}</h1>
        </div>
      </div>
      <div className="card">
        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            marginBottom: "25px",
          }}
        >
          <input
            placeholder="Search volunteer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 1 }}
          />

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            <option>Medical</option>
            <option>Rescue</option>
            <option>Transport</option>
            <option>Food Distribution</option>
            <option>Logistics</option>
            <option>First Aid</option>
          </select>
        </div>

        <div className="recommendation-list">
          {volunteers.length === 0 ? (
            <div className="card">
              <h3>No volunteers found.</h3>
            </div>
          ) : (
            volunteers.map((v) => (
              <div key={v.id} className="recommendation-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <h3>{v.name}</h3>

                    <p>{v.skill}</p>

                    <p>{v.address}</p>

                    <p>{v.email}</p>

                    <p>{v.phone}</p>

                    <p>Experience : {v.experience} Years</p>
                  </div>

                  <div>
                    <div className="status-chip">{v.availability}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2>Volunteer Registration</h2>

              <button className="close-btn" onClick={() => setShowForm(false)}>
                ×
              </button>
            </div>

            <form className="volunteer-form" onSubmit={registerVolunteer}>
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <input
                name="age"
                type="number"
                placeholder="Age"
                value={form.age}
                onChange={handleChange}
                required
              />

              <input
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                required
              />

              <select name="skill" value={form.skill} onChange={handleChange}>
                <option>Medical</option>
                <option>Rescue</option>
                <option>Transport</option>
                <option>Food Distribution</option>
                <option>Logistics</option>
                <option>First Aid</option>
              </select>

              <input
                name="experience"
                type="number"
                placeholder="Experience (Years)"
                value={form.experience}
                onChange={handleChange}
              />

              <select
                name="availability"
                value={form.availability}
                onChange={handleChange}
              >
                <option>Available</option>
                <option>Busy</option>
                <option>Offline</option>
              </select>

              <button type="submit" className="primary-btn">
                Register Volunteer
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
