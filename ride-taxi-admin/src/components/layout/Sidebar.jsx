import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ closeSidebar }) {
  const location = useLocation();
  const [usersOpen, setUsersOpen] = useState(true);
  const [financeOpen, setFinanceOpen] = useState(true);

  const linkClass = (path) =>
    `nav-link d-flex align-items-center rounded mb-1 px-3 py-2 ${
      location.pathname === path ? "bg-white text-primary fw-bold" : "text-white"
    }`;

  return (
    <div
      className="d-flex flex-column vh-100 p-3"
      style={{
        width: "250px",
        background: "linear-gradient(180deg, #4e54c8, #8f94fb)",
      }}
    >
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0 text-white">Ride Taxi Admin</h3>
        {closeSidebar && (
          <button className="btn btn-sm btn-light d-lg-none" onClick={closeSidebar}>
            &times;
          </button>
        )}
      </div>

      {/* Navigation */}
      <ul className="nav flex-column">

        {/* Dashboard */}
        <li className="nav-item">
          <Link to="/" className={linkClass("/")}>
            <i className="fas fa-tachometer-alt me-2"></i> Dashboard
          </Link>
        </li>

        {/* Users Section */}
        <li className="nav-item mt-2">
          <button
            className="btn w-100 text-start text-white d-flex justify-content-between align-items-center mb-1"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            onClick={() => setUsersOpen(!usersOpen)}
          >
            <span>
              <i className="fas fa-users me-2"></i> Users
            </span>
            <i className={`fas ${usersOpen ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
          </button>
          <div
            style={{
              maxHeight: usersOpen ? "500px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease",
            }}
          >
            <ul className="nav flex-column ms-3 mt-2">
              <li className="nav-item">
                <Link to="/drivers" className={linkClass("/drivers")}>Drivers</Link>
              </li>
              <li className="nav-item">
                <Link to="/customers" className={linkClass("/customers")}>Customers</Link>
              </li>
            </ul>
          </div>
        </li>

        {/* Finance Section */}
        <li className="nav-item mt-2">
          <button
            className="btn w-100 text-start text-white d-flex justify-content-between align-items-center mb-1"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            onClick={() => setFinanceOpen(!financeOpen)}
          >
            <span>
              <i className="fas fa-money-bill-wave me-2"></i> Finance
            </span>
            <i className={`fas ${financeOpen ? "fa-chevron-up" : "fa-chevron-down"}`}></i>
          </button>
          <div
            style={{
              maxHeight: financeOpen ? "500px" : "0",
              overflow: "hidden",
              transition: "max-height 0.3s ease",
            }}
          >
            <ul className="nav flex-column ms-3 mt-2">
              <li className="nav-item">
                <Link to="/payments" className={linkClass("/payments")}>Payments</Link>
              </li>
            </ul>
          </div>
        </li>

        {/* Settings */}
        <li className="nav-item mt-3">
          <Link to="/settings" className={linkClass("/settings")}>
            <i className="fas fa-cogs me-2"></i> Settings
          </Link>
        </li>

      </ul>
    </div>
  );
}
