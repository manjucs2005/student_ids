import React, { useState, useRef, useEffect } from "react";
import "./RegisterStudentPage.css";

const PLACEHOLDER_IMG = "/placeholder.png";

// Simple UID generator (no utils needed)
function uid() {
  return Date.now() + Math.floor(Math.random() * 1000000);
}

export default function RegisterStudentPage() {
  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("ss_students_v2") || "[]")
  );

  const [form, setForm] = useState({
    fullName: "",
    usn: "",
    branch: "",
    year: "",
    dob: "",
    aadharNo: "",
    mobile: "",
    email: "",
    bloodGroup: "",
    profileImage: null,
  });

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  /** Start Camera */
  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.log("Camera error:", err);
      }
    }
    startCamera();
  }, []);

  /** Capture image */
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return alert("Camera not ready");

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const img = canvas.toDataURL("image/png");
    setForm(prev => ({ ...prev, profileImage: img }));
  };

  /** Input handler */
  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  /** Register Student */
  const registerStudent = () => {
    if (!form.fullName || !form.usn || !form.profileImage) {
      return alert("Full Name, USN & Photo are required!");
    }

    const newStudent = {
      id: uid(),
      ...form,
      createdAt: new Date().toISOString(),
    };

    const updated = [newStudent, ...students];
    setStudents(updated);
    localStorage.setItem("ss_students_v2", JSON.stringify(updated));

    alert("Student Registered Successfully!");

    setForm({
      fullName: "",
      usn: "",
      branch: "",
      year: "",
      dob: "",
      aadharNo: "",
      mobile: "",
      email: "",
      bloodGroup: "",
      profileImage: null,
    });
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2>Register New Student</h2>
        <p>Fill details to create student smart ID</p>
      </div>

      <div className="register-grid">

        {/* Camera Section */}
        <div className="camera-card">
          <h3>Capture Photo</h3>

          <video ref={videoRef} autoPlay muted className="cam-video" />
          <canvas ref={canvasRef} style={{ display: "none" }} />

          <button className="primary-btn" onClick={capturePhoto}>
            📸 Capture Photo
          </button>

          <div className="photo-preview">
            <img src={form.profileImage || PLACEHOLDER_IMG} alt="preview" />
          </div>
        </div>

        {/* Form Section */}
        <div className="form-card">

          <div className="form-group">
            <label>Full Name *</label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
            />
          </div>

          <div className="form-group">
            <label>USN *</label>
            <input
              name="usn"
              value={form.usn}
              onChange={handleChange}
              placeholder="Enter USN"
            />
          </div>

          <div className="form-group">
            <label>Branch</label>
            <select name="branch" value={form.branch} onChange={handleChange}>
              <option value="">Select Branch</option>
              <option>Computer Science</option>
              <option>Electronics</option>
              <option>Mechanical</option>
              <option>Civil</option>
            </select>
          </div>

          <div className="form-group">
            <label>Year</label>
            <select name="year" value={form.year} onChange={handleChange}>
              <option value="">Select Year</option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Aadhar Number</label>
            <input
              name="aadharNo"
              value={form.aadharNo}
              onChange={handleChange}
              placeholder="12-digit Aadhar"
            />
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Enter mobile number"
            />
          </div>

          <div className="form-group">
            <label>Email ID</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
            />
          </div>

          <div className="form-group">
            <label>Blood Group</label>
            <input
              name="bloodGroup"
              value={form.bloodGroup}
              onChange={handleChange}
              placeholder="e.g., O+"
            />
          </div>

          <button className="primary-btn" onClick={registerStudent}>
            👤 Register Student
          </button>

        </div>
      </div>
    </div>
  );
}
