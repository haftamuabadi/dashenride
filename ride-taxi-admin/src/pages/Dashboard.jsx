import React from "react";
import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const { data } = useApp();

  const cards = [
    { title: "Drivers", value: data.drivers.length, icon: "fas fa-users", color: "primary" },
    { title: "Customers", value: data.customers.length, icon: "fas fa-user-friends", color: "success" },
    { title: "Payments", value: data.payments.length, icon: "fas fa-dollar-sign", color: "warning" },
  ];

  return (
    <div className="container-fluid py-4">
      <h2 className="h3 text-primary fw-bold mb-4">Dashboard</h2>

      <div className="row g-4">
        {cards.map((card, index) => (
          <div key={index} className="col-md-4">
            <div className="card shadow-sm border-0">
              <div className="card-body d-flex align-items-center">
                <div
                  className={`rounded-circle bg-${card.color} text-white d-flex align-items-center justify-content-center me-3`}
                  style={{ width: "50px", height: "50px" }}
                >
                  <i className={`${card.icon} fa-lg`}></i>
                </div>
                <div>
                  <h5 className="card-title mb-1">{card.title}</h5>
                  <p className="card-text fs-4 fw-bold mb-0">{card.value}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
