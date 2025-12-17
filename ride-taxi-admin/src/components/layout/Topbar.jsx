import React from "react";

export default function Topbar({ toggleSidebar }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4 py-2">
      {/* Hamburger toggle for mobile */}
      <button
        className="btn btn-outline-primary d-lg-none me-3"
        onClick={toggleSidebar}
      >
        <i className="fas fa-bars"></i>
      </button>

      {/* Brand */}
      <span className="navbar-brand mb-0 h4 text-primary fw-bold">Ride Taxi Admin</span>

      {/* Search bar */}
      <form className="d-none d-md-flex ms-4 flex-grow-1">
        <input
          className="form-control form-control-sm"
          type="search"
          placeholder="Search..."
          aria-label="Search"
        />
      </form>

      {/* Right side icons */}
      <div className="ms-auto d-flex align-items-center">
        {/* Notifications */}
        <button className="btn btn-light me-3 position-relative">
          <i className="fas fa-bell"></i>
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            3
            <span className="visually-hidden">unread messages</span>
          </span>
        </button>

        {/* User dropdown */}
        <div className="dropdown">
          <button
            className="btn btn-light rounded-circle"
            type="button"
            data-bs-toggle="dropdown"
          >
            <i className="fas fa-user"></i>
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            <li><a className="dropdown-item" href="#">Profile</a></li>
            <li><a className="dropdown-item" href="#">Settings</a></li>
            <li><hr className="dropdown-divider" /></li>
            <li><a className="dropdown-item text-danger" href="#">Logout</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
