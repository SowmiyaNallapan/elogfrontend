import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/transport.css";

const buses = [
  {
    number: "BUS-001",
    route: "Downtown - School",
    driver: { name: "Robert Williams", phone: "+1 234-567-8920" },
    capacity: 45,
    max: 50,
    status: "active",
    fc: "Dec 2024",
    insurance: "Nov 2024",
    lastService: "Feb 15, 2024",
    nextService: "May 15, 2024",
  },
  {
    number: "BUS-002",
    route: "Suburbs East - School",
    driver: { name: "James Miller", phone: "+1 234-567-8921" },
    capacity: 42,
    max: 45,
    status: "active",
    fc: "Jan 2025",
    insurance: "Dec 2024",
    lastService: "Jan 20, 2024",
    nextService: "Apr 20, 2024",
  },
  {
    number: "BUS-003",
    route: "Suburbs West - School",
    driver: { name: "Thomas Anderson", phone: "+1 234-567-8922" },
    capacity: 38,
    max: 50,
    status: "active",
    fc: "Feb 2025",
    insurance: "Jan 2025",
    lastService: "Mar 1, 2024",
    nextService: "Jun 1, 2024",
  },
  {
    number: "BUS-004",
    route: "North Area - School",
    driver: { name: "David Brown", phone: "+1 234-567-8923" },
    capacity: 40,
    max: 50,
    status: "maintenance",
    fc: "Dec 2024",
    insurance: "Nov 2024",
    lastService: "Feb 15, 2024",
    nextService: "May 15, 2024",
  },
  {
    number: "BUS-005",
    route: "South Area - School",
    driver: { name: "Michael Davis", phone: "+1 234-567-8924" },
    capacity: 41,
    max: 50,
    status: "active",
    fc: "Jan 2025",
    insurance: "Dec 2024",
    lastService: "Jan 20, 2024",
    nextService: "Apr 20, 2024",
  },
];

const Transport = () => (
  <div>
    <Sidebar />
    <div className="header">
      <Header />
    </div>
    <div className="transport-content">
      <div className="transport-header">
        <div>
          <h2>Transport Management</h2>
          <p>Manage bus fleet and routes</p>
        </div>
        <button className="transport-add-btn">+ Add Bus</button>
      </div>
      <div className="transport-search-row">
        <input
          className="transport-search"
          type="text"
          placeholder="Search by bus number, route, or driver..."
        />
      </div>
      <div className="transport-grid">
        {buses.map((bus, idx) => (
          <div className="bus-card" key={idx}>
            <div className="bus-card-header">
              <div className="bus-card-title">
                <span className="bus-card-icon">🚌</span> {bus.number}
              </div>
              <span
                className={`bus-card-status ${
                  bus.status === "active" ? "active" : "maintenance"
                }`}
              >
                {bus.status}
              </span>
            </div>
            <div className="bus-card-route">
              <span role="img" aria-label="route">📍</span> {bus.route}
            </div>
            <div className="bus-card-driver">
              <div>
                <span className="bus-card-driver-label">Driver</span>
                <div className="bus-card-driver-name">{bus.driver.name}</div>
                <div className="bus-card-driver-phone">{bus.driver.phone}</div>
              </div>
            </div>
            <div className="bus-card-capacity-label">Capacity</div>
            <div className="bus-card-capacity-bar">
              <div
                className="bus-card-capacity-fill"
                style={{
                  width: `${(bus.capacity / bus.max) * 100}%`,
                }}
              ></div>
              <span className="bus-card-capacity-text">
                {bus.capacity}/{bus.max}
              </span>
            </div>
            <div className="bus-card-info-row">
              <div>
                <div className="bus-card-info-label">FC Validity</div>
                <div className="bus-card-info-value">{bus.fc}</div>
              </div>
              <div>
                <div className="bus-card-info-label">Insurance</div>
                <div className="bus-card-info-value">{bus.insurance}</div>
              </div>
            </div>
            <div className="bus-card-info-row">
              <div>
                <div className="bus-card-info-label">Last Service</div>
                <div className="bus-card-info-value">{bus.lastService}</div>
              </div>
              <div>
                <div className="bus-card-info-label">Next Service</div>
                <div className="bus-card-info-value">{bus.nextService}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Transport;