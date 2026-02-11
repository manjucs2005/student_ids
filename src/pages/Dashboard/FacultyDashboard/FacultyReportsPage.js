import React, { useEffect, useState } from "react";
import "./styles/FacultyReportsPage.css";

export default function FacultyReportsPage() {
  const students = JSON.parse(localStorage.getItem("ss_students_v2") || "[]");
  const attendance = JSON.parse(localStorage.getItem("ss_attendance_v2") || "[]");

  return (
    <div className="faculty-reports">
      <h2>Reports</h2>

      <div className="summary-box">
        <h3>Total Students: {students.length}</h3>
        <h3>Total Attendance Records: {attendance.length}</h3>
      </div>
    </div>
  );
}
