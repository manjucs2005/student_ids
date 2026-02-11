import React, { useEffect, useState } from "react";
import "./RegisteredStudentsPage.css";

export default function RegisteredStudentsPage() {
  const [students, setStudents] = useState([]);

  // Load students on page open
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("ss_students_v2") || "[]");
    setStudents(saved);
  }, []);

  // DELETE STUDENT FUNCTION
  const deleteStudent = (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    // Remove from students
    const updatedStudents = students.filter((s) => s.id !== id);
    setStudents(updatedStudents);
    localStorage.setItem("ss_students_v2", JSON.stringify(updatedStudents));

    // Remove attendance
    const attendance = JSON.parse(localStorage.getItem("ss_attendance_v2") || "[]");
    const newAttendance = attendance.filter((a) => a.studentId !== id);
    localStorage.setItem("ss_attendance_v2", JSON.stringify(newAttendance));

    // Remove access logs
    const logs = JSON.parse(localStorage.getItem("ss_access_v2") || "[]");
    const newLogs = logs.filter((l) => l.studentId !== id);
    localStorage.setItem("ss_access_v2", JSON.stringify(newLogs));

    // Remove selected student profile if any
    const selected = localStorage.getItem("ss_selected_student");
    if (selected == id) localStorage.removeItem("ss_selected_student");

    alert("Student deleted successfully!");
  };

  return (
    <div className="registered-page">
      <div className="section-header">
        <h2>Registered Students</h2>
        <p>All students enrolled into the Smart ID System</p>
      </div>

      {students.length === 0 ? (
        <div className="empty-box">
          <h3>No Students Found</h3>
          <p>Please register new students.</p>
        </div>
      ) : (
        <div className="students-grid">
          {students.map((stu) => (
            <div className="student-card" key={stu.id}>
              
              <img
                src={stu.profileImage || "/placeholder.png"}
                alt="Student"
                className="student-photo"
              />

              <div className="student-info">
                <h3>{stu.fullName}</h3>
                <p><strong>USN:</strong> {stu.usn}</p>
                <p><strong>Branch:</strong> {stu.branch || "-"}</p>
                <p><strong>Year:</strong> {stu.year || "-"}</p>
                <p><strong>Mobile:</strong> {stu.mobile || "-"}</p>
                <p><strong>Email:</strong> {stu.email || "-"}</p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="action-buttons">
                <button
                  className="view-btn"
                  onClick={() => {
                    localStorage.setItem("ss_selected_student", stu.id);
                    window.location.href = "/dashboard/profile";
                  }}
                >
                  View Profile
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(stu.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
