import React, { useEffect, useState } from "react";
import "./styles/FacultyAttendancePage.css";

export default function FacultyAttendancePage() {
  const [attendance, setAttendance] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    setAttendance(JSON.parse(localStorage.getItem("ss_attendance_v2") || "[]"));
    setStudents(JSON.parse(localStorage.getItem("ss_students_v2") || "[]"));
  }, []);

  const getStu = (id) => students.find((s) => s.id === id);

  return (
    <div className="faculty-attendance">
      <h2>Attendance Records</h2>

      <div className="fa-table">
        <table>
          <thead>
            <tr>
              <th>Photo</th>
              <th>Name</th>
              <th>USN</th>
              <th>Date</th>
              <th>Entry</th>
              <th>Exit</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((rec) => {
              const stu = getStu(rec.studentId);
              return (
                <tr key={rec.id}>
                  <td><img src={stu?.profileImage} className="fa-photo" /></td>
                  <td>{rec.name}</td>
                  <td>{rec.usn}</td>
                  <td>{rec.date}</td>
                  <td>{rec.entryTime}</td>
                  <td>{rec.exitTime || "-"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
