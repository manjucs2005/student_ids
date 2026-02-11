import React, { useState, useEffect } from "react";
import "./ReportsPage.css";

export default function ReportsPage() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  useEffect(() => {
    const stu = JSON.parse(localStorage.getItem("ss_students_v2") || "[]");
    const att = JSON.parse(localStorage.getItem("ss_attendance_v2") || "[]");
    setStudents(stu);
    setAttendance(att);
  }, []);

  // Get student details by ID
  const getStudent = (id) => {
    return students.find((s) => s.id === id);
  };

  // Apply search + date filters
  const filteredAttendance = attendance.filter((item) => {
    const student = getStudent(item.studentId);

    if (!student) return false;

    const matchSearch =
      student.fullName.toLowerCase().includes(search.toLowerCase()) ||
      student.usn.toLowerCase().includes(search.toLowerCase());

    const matchDate = dateFilter ? item.date === dateFilter : true;

    return matchSearch && matchDate;
  });

  return (
    <div className="reports-container">
      <h2>Attendance Reports</h2>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name or USN..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />
      </div>

      {/* Attendance Table */}
      <div className="report-table">
        <table>
          <thead>
            <tr>
              <th>Photo</th>
              <th>Name</th>
              <th>USN</th>
              <th>Date</th>
              <th>Entry Time</th>
              <th>Exit Time</th>
            </tr>
          </thead>

          <tbody>
            {filteredAttendance.length === 0 && (
              <tr>
                <td colSpan="6" className="empty-text">
                  No attendance records found
                </td>
              </tr>
            )}

            {filteredAttendance.map((item) => {
              const stu = getStudent(item.studentId);
              if (!stu) return null;

              return (
                <tr key={item.id}>
                  <td>
                    <img
                      src={stu.profileImage}
                      alt="student"
                      className="small-photo"
                    />
                  </td>

                  <td>{stu.fullName}</td>
                  <td>{stu.usn}</td>
                  <td>{item.date}</td>
                  <td>{item.entryTime || "—"}</td>
                  <td>{item.exitTime || "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
