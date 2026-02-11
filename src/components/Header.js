import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const Header = () => {
  // Load user from localStorage (NO AuthContext)
  const user = JSON.parse(localStorage.getItem("ss_current_user"));
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("ss_current_user");
    window.location.href = "/login";
  };

  const isActiveLink = (path) => {
    return location.pathname === path ? "active" : "";
  };

  // Services dropdown items
  const servicesItems = [
    { path: "/register-faculty", label: "Students IDs" },
    { path: "/staff-ids", label: "Student QRs" }
  ];

  return (
    <header className="header">
      <div className="header-container">

        {/* Logo Section */}
        <Link to="/" className="logo">
          <div className="logo-icon">
            <div className="logo-shield">🛡️</div>
            <div className="logo-id">ID</div>
          </div>
          <div className="logo-text">
            <span className="logo-main">SmartID</span>
            <span className="logo-sub">Student Identity System</span>
          </div>
        </Link>

        {/* Navigation Menu */}
        <nav className="nav">

          <Link to="/" className={`nav-link ${isActiveLink("/")}`}>
            <span className="nav-icon">🏠</span>
            Home
          </Link>

          {/* Services Dropdown */}
          <div className="dropdown">
            <button className="dropdown-btn">
              <span className="nav-icon">🎫</span>
              Services
              <span className="dropdown-arrow">▼</span>
            </button>

            <div className="dropdown-content">
              {servicesItems.map((item) => (
                <Link key={item.path} to={item.path} className="dropdown-link">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Dashboard Dropdown */}
          <div className="dropdown">
            <button className="dropdown-btn">
              <span className="nav-icon">📊</span>
              Dashboard
              <span className="dropdown-arrow">▼</span>
            </button>

            <div className="dropdown-content">

              {/* Student Dashboard */}
              <Link to="/dashboard" className="dropdown-link">
                Students Dashboard
              </Link>

              {/* Faculty Dashboard */}
              <Link to="/faculty" className="dropdown-link">
                Faculty Dashboard
              </Link>

              {/* Admin Dashboard */}
              <Link to="/admin-dashboard" className="dropdown-link">
                Admin Dashboard
              </Link>
            </div>
          </div>

          {/* User Section */}
          {user ? (
            <div className="user-section">

              <div className="dropdown profile-dropdown">
                <button className="profile-btn">
                  {user.profileImage ? (
                    <img src={user.profileImage} alt="Profile" className="user-avatar" />
                  ) : (
                    <div className="avatar-placeholder">
                      {(user.fullName || user.name)?.charAt(0)?.toUpperCase()}
                    </div>
                  )}

                  <span className="user-name">
                    {user.fullName || user.name}
                  </span>

                  <span className="dropdown-arrow">▼</span>
                </button>

                <div className="dropdown-content profile-dropdown-content">
                  <Link to="/profile" className="dropdown-link">
                    <span className="dropdown-icon">👤</span>
                    My Profile
                  </Link>

                  <Link to="/settings" className="dropdown-link">
                    <span className="dropdown-icon">⚙️</span>
                    Settings
                  </Link>

                  <div className="dropdown-divider" />

                  <button
                    onClick={handleLogout}
                    className="dropdown-link logout-dropdown"
                  >
                    <span className="dropdown-icon">🚪</span>
                    Logout
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="auth-section">
              <Link to="/login" className="login-btn">
                <span className="nav-icon">🔑</span>
                Login
              </Link>

              <Link to="/profile">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
                  alt="Profile Icon"
                  style={{ width: "34px", height: "34px", borderRadius: "50%" }}
                />
              </Link>
            </div>
          )}

        </nav>
      </div>
    </header>
  );
};

export default Header;
