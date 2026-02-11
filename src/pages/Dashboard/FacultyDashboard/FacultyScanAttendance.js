// src/pages/Dashboard/FacultyDashboard/FacultyScanAttendance.js

import React, { useEffect, useRef, useState } from "react";
import "./styles/FacultyScanAttendance.css";

export default function FacultyScanAttendance() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [status, setStatus] = useState("Ready to scan");
  const [matched, setMatched] = useState(null);
  const [search, setSearch] = useState("");

  const students = JSON.parse(localStorage.getItem("ss_students_v2") || "[]");
  const attendance = JSON.parse(localStorage.getItem("ss_attendance_v2") || "[]");

  // Start camera
  useEffect(() => {
    async function start() {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
    }
    start();
  }, []);

  // Capture image
  const capture = () => {
    const v = videoRef.current;
    const c = canvasRef.current;
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d").drawImage(v, 0, 0);
    return c.toDataURL("image/png");
  };

  // Basic match (still using substring matching from student version)
  const matchFace = (img) => {
    for (let stu of students) {
      if (stu.profileImage?.substring(50, 140) === img.substring(50, 140)) {
        return stu;
      }
    }
    return null;
  };

  const markAttendance = (stu) => {
    const today = new Date().toISOString().split("T")[0];
    const existing = attendance.find(a => a.studentId === stu.id && a.date === today);

    if (!existing) {
      attendance.unshift({
        id: Date.now(),
        studentId: stu.id,
        name: stu.fullName,
        usn: stu.usn,
        date: today,
        entryTime: new Date().toLocaleTimeString(),
        exitTime: null
      });
      setStatus("Entry Marked ✔");
    } else if (!existing.exitTime) {
      existing.exitTime = new Date().toLocaleTimeString();
      setStatus("Exit Marked ✔");
    } else {
      setStatus("Attendance already completed");
    }

    localStorage.setItem("ss_attendance_v2", JSON.stringify(attendance));
  };

  const scanFace = () => {
    const img = capture();
    setStatus("Scanning...");
    const match = matchFace(img);

    if (match) {
      setMatched(match);
      markAttendance(match);
    } else {
      setStatus("No match found ❌");
    }
  };

  const filtered = students.filter(
    (s) =>
      s.fullName.toLowerCase().includes(search.toLowerCase()) ||
      s.usn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="faculty-scan">
      <h2>Scan Attendance</h2>

      <input
        className="search-bar"
        placeholder="Search student manually..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="search-results">
        {filtered.map(stu => (
          <div
            key={stu.id}
            className="search-card"
            onClick={() => {
              setMatched(stu);
              markAttendance(stu);
            }}
          >
            <img src={stu.profileImage} alt="" />
            <div>
              <h4>{stu.fullName}</h4>
              <p>USN: {stu.usn}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="scan-box">
        <video ref={videoRef} autoPlay muted className="scan-video" />
        <canvas ref={canvasRef} style={{ display: "none" }} />

        <button className="scan-btn" onClick={scanFace}>Scan Face</button>
        <p className="status">{status}</p>
      </div>

      {matched && (
        <div className="match-card">
          <img src={matched.profileImage} alt="student" />
          <h3>{matched.fullName}</h3>
          <p>USN: {matched.usn}</p>
          <p>Branch: {matched.branch}</p>
          <p>Year: {matched.year}</p>
        </div>
      )}
    </div>
  );
}
