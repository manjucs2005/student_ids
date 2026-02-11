import React from "react";
import { QRCodeSVG } from "qrcode.react";
import "./Overview.css";

export default function Overview() {
  const students = JSON.parse(localStorage.getItem("ss_students_v2") || "[]");
  const attendance = JSON.parse(localStorage.getItem("ss_attendance_v2") || "[]");
  const logs = JSON.parse(localStorage.getItem("ss_access_v2") || "[]");
  const qrCodes = students.length; // Each student = 1 QR

  const user = JSON.parse(localStorage.getItem("ss_current_user"));

  // Todays Attendance Count
  const todayKey = new Date().toISOString().split("T")[0];
  const todaysEntries = attendance.filter(a => a.date === todayKey).length;

  return (
    <div className="overview-container">

      <h2 className="title">Dashboard Overview</h2>
      <p className="welcome">Welcome back, <strong>{user?.fullName}</strong></p>

      {/* STAT CARDS */}
      <div className="stats-grid">

        <div className="stat-card blue">
          <div className="stat-icon">👥</div>
          <div>
            <h3>{students.length}</h3>
            <p>Total Students</p>
          </div>
        </div>

        <div className="stat-card green">
          <div className="stat-icon">🟢</div>
          <div>
            <h3>{todaysEntries}</h3>
            <p>Today's Entries</p>
          </div>
        </div>

        <div className="stat-card purple">
          <div className="stat-icon">📊</div>
          <div>
            <h3>{attendance.length}</h3>
            <p>Total Attendance Records</p>
          </div>
        </div>

        <div className="stat-card orange">
          <div className="stat-icon">🔲</div>
          <div>
            <h3>{qrCodes}</h3>
            <p>QR Codes Generated</p>
          </div>
        </div>

        <div className="stat-card red">
          <div className="stat-icon">⚠</div>
          <div>
            <h3>0</h3>
            <p>Active Alerts</p>
          </div>
        </div>
      </div>

      {/* RECENT ACTIVITY */}
      <h3 className="section-title">Recent Activity</h3>

      <div className="activity-box">
        {logs.length === 0 && <p className="empty">No logs available.</p>}

        {logs.slice(0, 10).map(log => (
          <div key={log.id} className="activity-item">
            <div className="activity-icon">
              {log.type === "ENTRY" ? "➡️" :
               log.type === "EXIT" ? "⬅️" :
               log.type === "SCAN" ? "📷" : "📁"}
            </div>

            <div className="activity-info">
              <h4>{log.type}</h4>
              <p>{log.note}</p>
              <span className="time">{new Date(log.time).toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
