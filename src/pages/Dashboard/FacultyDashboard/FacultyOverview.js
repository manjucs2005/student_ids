import React, { useState, useEffect } from "react";
import "./styles/FacultyOverview.css";

export default function FacultyOverview() {
  const students = JSON.parse(localStorage.getItem("ss_students_v2") || "[]");
  const attendance = JSON.parse(localStorage.getItem("ss_attendance_v2") || "[]");

  const [search, setSearch] = useState("");

  const filtered = students.filter((s) =>
    s.fullName.toLowerCase().includes(search.toLowerCase()) ||
    s.usn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="faculty-overview">
      <h2>Faculty Dashboard Overview</h2>

      <input
        className="search-input"
        placeholder="Search students by name, USN..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="fo-stats">
        <div className="fo-card blue">
          <h3>{students.length}</h3>
          <p>Total Students</p>
        </div>

        <div className="fo-card green">
          <h3>{attendance.length}</h3>
          <p>Total Attendance Records</p>
        </div>
      </div>

      <h3>Search Results</h3>
      <div className="fo-results">
        {filtered.length === 0 ? (
          <p>No matches found</p>
        ) : (
          filtered.map((s) => (
            <div key={s.id} className="fo-student">
              <img src={s.profileImage} />
              <div>
                <h4>{s.fullName}</h4>
                <p>USN: {s.usn}</p>
                <p>Branch: {s.branch}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
