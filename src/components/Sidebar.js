import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const user = JSON.parse(localStorage.getItem("ss_current_user"));

  return (
    <aside className="sidebar-container">

      {/* Header / Logo */}
      <div className="sidebar-header">
        <div className="logo">🎓</div>
        <div>
          <h2>Student Smart ID</h2>
          <p>Government Engineering College, Talakal, Koppal</p>
        </div>
      </div>

      {/* User Box */}
      <div className="user-box">
        <div className="avatar">
          {user?.fullName?.charAt(0)?.toUpperCase()}
        </div>
        <div>
          <div className="uname">{user?.fullName}</div>
          <div className="role">{user?.role}</div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="menu">
        <NavLink to="/dashboard" end> 📊 Dashboard </NavLink>
        <NavLink to="/dashboard/register-students"> 👤 Register Student </NavLink>
        <NavLink to="/dashboard/registered-students"> 📁 Registered Students </NavLink>
        <NavLink to="/dashboard/id-cards"> 🪪 ID Cards </NavLink>
        <NavLink to="/dashboard/qr-codes"> 🔲 QR Codes </NavLink>
        <NavLink to="/dashboard/scanner"> 📷 Scanner </NavLink>
        <NavLink to="/dashboard/attendance"> 📅 Attendance </NavLink>
        <NavLink to="/dashboard/reports"> 📈 Reports </NavLink>
        <NavLink to="/dashboard/access-logs"> 📋 Access Logs </NavLink>
      </nav>

      {/* Logout Button */}
      <button
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("ss_current_user");
          window.location.href = "/login";
        }}
      >
        Logout
      </button>
    </aside>
  );
}
