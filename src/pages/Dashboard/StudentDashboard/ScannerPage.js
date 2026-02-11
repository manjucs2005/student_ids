import React, { useEffect, useRef, useState } from "react";
import { Scanner as QRScanner } from "@yudiel/react-qr-scanner";
import "./ScannerPage.css";

export default function ScannerPage() {
  const [mode, setMode] = useState("qr"); // qr | face
  const [status, setStatus] = useState("Ready to scan...");
  const [matchedStudent, setMatchedStudent] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const students = JSON.parse(localStorage.getItem("ss_students_v2") || "[]");
  let attendance = JSON.parse(localStorage.getItem("ss_attendance_v2") || "[]");

  /* ---------------------------------------------------
        CAMERA START (FACE MODE)
  --------------------------------------------------- */
  useEffect(() => {
    if (mode === "face") {
      navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      });
    }
  }, [mode]);

  /* ---------------------------------------------------
        CAPTURE FACE FRAME
  --------------------------------------------------- */
  const captureFace = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = 150;
    canvas.height = 150;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, 150, 150);

    return canvas.toDataURL("image/png");
  };

  /* ---------------------------------------------------
        FACE IMAGE COMPARISON (PIXEL BASED)
  --------------------------------------------------- */
  const compareFaces = (img1, img2) =>
    new Promise((resolve) => {
      const c1 = document.createElement("canvas");
      const c2 = document.createElement("canvas");
      const ctx1 = c1.getContext("2d");
      const ctx2 = c2.getContext("2d");

      const face1 = new Image();
      const face2 = new Image();

      face1.src = img1;
      face2.src = img2;

      face1.onload = () => {
        face2.onload = () => {
          c1.width = c2.width = 30;
          c1.height = c2.height = 30;

          ctx1.drawImage(face1, 0, 0, 30, 30);
          ctx2.drawImage(face2, 0, 0, 30, 30);

          const d1 = ctx1.getImageData(0, 0, 30, 30).data;
          const d2 = ctx2.getImageData(0, 0, 30, 30).data;

          let match = 0;

          for (let i = 0; i < d1.length; i += 4) {
            const diff =
              Math.abs(d1[i] - d2[i]) +
              Math.abs(d1[i + 1] - d2[i + 1]) +
              Math.abs(d1[i + 2] - d2[i + 2]);

            if (diff < 60) match++;
          }

          resolve((match / (30 * 30)) * 100);
        };
      };
    });

  /* ---------------------------------------------------
        FIND STUDENT BY FACE
  --------------------------------------------------- */
  const findByFace = async (captured) => {
    for (let stu of students) {
      if (!stu.profileImage) continue;

      let similarity = await compareFaces(captured, stu.profileImage);

      if (similarity > 65) {
        return stu;
      }
    }
    return null;
  };

  /* ---------------------------------------------------
        MARK ATTENDANCE
  --------------------------------------------------- */
  const markAttendance = (stu) => {
    const today = new Date().toISOString().split("T")[0];

    const record = attendance.find(
      (a) => a.studentId === stu.id && a.date === today
    );

    if (!record) {
      attendance.unshift({
        id: Date.now(),
        date: today,
        studentId: stu.id,
        name: stu.fullName,
        entryTime: new Date().toLocaleTimeString(),
        exitTime: null,
      });
      setStatus("ENTRY MARKED ✔");
    } else if (!record.exitTime) {
      record.exitTime = new Date().toLocaleTimeString();
      setStatus("EXIT MARKED ✔");
    } else {
      setStatus("Already marked entry & exit today");
    }

    localStorage.setItem("ss_attendance_v2", JSON.stringify(attendance));
  };

  /* ---------------------------------------------------
        QR SCAN HANDLER
  --------------------------------------------------- */
  const handleQRScan = (r) => {
    if (!r || !r[0]?.rawValue) return;

    try {
      const { id } = JSON.parse(r[0].rawValue);

      const stu = students.find((s) => s.id === id);

      if (stu) {
        setMatchedStudent(stu);
        markAttendance(stu);
      } else {
        setStatus("QR NOT MATCHED ❌");
      }
    } catch {
      setStatus("INVALID QR ❌");
    }
  };

  /* ---------------------------------------------------
        FACE SCAN HANDLER
  --------------------------------------------------- */
  const handleFaceScan = async () => {
    setStatus("Scanning face...");

    const captured = captureFace();
    const student = await findByFace(captured);

    if (student) {
      setMatchedStudent(student);
      markAttendance(student);
    } else {
      setMatchedStudent(null);
      setStatus("Face not matched ❌");
    }
  };

  return (
    <div className="scanner-container">
      <h2>Smart Scanner</h2>

      {/* MODE TABS */}
      <div className="scanner-tabs">
        <button className={mode === "qr" ? "active" : ""} onClick={() => setMode("qr")}>
          QR Scan
        </button>

        <button className={mode === "face" ? "active" : ""} onClick={() => setMode("face")}>
          Face Scan
        </button>
      </div>

      <div className="scanner-box">
        {/* QR MODE */}
        {mode === "qr" && (
          <QRScanner
            onScan={(r) => handleQRScan(r)}
            allowMultiple={false}
            style={{ width: "100%" }}
          />
        )}

        {/* FACE MODE */}
        {mode === "face" && (
          <div>
            <video ref={videoRef} autoPlay muted className="scanner-video" />
            <canvas ref={canvasRef} style={{ display: "none" }} />
            <button className="scan-btn" onClick={handleFaceScan}>
              Scan Face
            </button>
          </div>
        )}

        <p className="scan-status">{status}</p>
      </div>

      {/* SHOW MATCHED STUDENT */}
      {matchedStudent && (
        <div className="student-card">
          <img
            src={matchedStudent.profileImage}
            alt="Student"
            className="student-photo"
          />
          <div>
            <h3>{matchedStudent.fullName}</h3>
            <p><b>USN:</b> {matchedStudent.usn}</p>
            <p><b>Branch:</b> {matchedStudent.branch}</p>
            <p><b>Year:</b> {matchedStudent.year}</p>
          </div>
        </div>
      )}
    </div>
  );
}
