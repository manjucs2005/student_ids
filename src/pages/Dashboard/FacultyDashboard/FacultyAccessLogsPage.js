// src/pages/Dashboard/FacultyDashboard/FacultyAccessLogsPage.js

import React, { useState } from "react";
import "./styles/FacultyAccessLogsPage.css";

export default function FacultyAccessLogsPage() {
  const logs = JSON.parse(localStorage.getItem("ss_access_v2") || "[]");

  const [search, setSearch] = useState("");

  const filtered = logs.filter(
    (log) =>
      log.note.toLowerCase().includes(search.toLowerCase()) ||
      log.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="faculty-logs">
      <h2>Access Logs</h2>

      <input
        className="log-search"
        placeholder="Search logs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="logs-box">
        {filtered.map((log) => (
          <div className="log-item" key={log.id}>
            <h4>{log.type}</h4>
            <p>{log.note}</p>
            <span className="log-time">{log.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
