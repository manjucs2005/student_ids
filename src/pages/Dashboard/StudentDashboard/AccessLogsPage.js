import React from "react";

export default function AccessLogsPage() {
  const logs = JSON.parse(localStorage.getItem("ss_access_v2") || "[]");

  return (
    <div className="page">
      <h2>Access Logs</h2>

      <div className="activity-list">
        {logs.map(log => (
          <div className="activity-item" key={log.id}>
            <span>{log.type}</span>
            <p>{log.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
