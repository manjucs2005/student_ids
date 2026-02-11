// src/pages/Dashboard/FacultyDashboard/FacultySidebar.js

import React from "react";
import { NavLink } from "react-router-dom";
import "./FacultySidebar.css";

export default function FacultySidebar() {
  const user = JSON.parse(localStorage.getItem("ss_current_user"));

  return (
    <aside className="faculty-sidebar">
      <div className="fs-header">
        <div className="fs-logo">🎓</div>
        <div>
          <h2>Faculty Panel</h2>
          <p>{user?.fullName}</p>
        </div>
      </div>

      <nav className="fs-menu">
        <NavLink to="/faculty" end> 📊 Overview </NavLink>
        <NavLink to="/faculty/registered-students"> 📁 Students List </NavLink>
        <NavLink to="/faculty/id-cards"> 🪪 Student ID Cards </NavLink>
        
        <NavLink to="/faculty/scanner"> 📷 Scan Attendance </NavLink>
        <NavLink to="/faculty/attendance"> 📅 Attendance Records </NavLink>
        <NavLink to="/faculty/reports"> 📈 Reports </NavLink>
        <NavLink to="/faculty/access-logs"> 📋 Access Logs </NavLink>
      </nav>

      <button
        className="fs-logout"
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
