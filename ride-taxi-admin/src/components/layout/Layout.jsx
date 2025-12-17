import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Breadcrumbs from "./Breadcrumbs";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="d-flex min-vh-100 bg-light position-relative w-100">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="d-lg-none position-fixed top-0 start-0 w-100 h-100 bg-dark"
          style={{ opacity: 0.5, zIndex: 1040 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`sidebar-transition vh-100 shadow position-fixed position-lg-static ${
          sidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
        style={{
          width: "250px",
          background: "linear-gradient(180deg, #4e54c8, #8f94fb)",
          zIndex: 1050,
        }}
      >
        <Sidebar closeSidebar={() => setSidebarOpen(false)} />
      </aside>

      {/* MAIN CONTENT */}
      <div
        className="flex-grow-1 d-flex flex-column w-100"
        style={{
          marginLeft: sidebarOpen ? "250px" : "0",
          transition: "margin 0.3s ease",
        }}
      >
        {/* Topbar */}
        <Topbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Page Content */}
        <main className="flex-grow-1 p-4 overflow-auto w-100">
          <div className="container-fluid">

            {/* Breadcrumbs */}
            <Breadcrumbs />

            {/* Card wrapper for pages */}
            <div className="card border-0 shadow-sm w-100">
              <div className="card-body">{children}</div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
