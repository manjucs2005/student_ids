import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "./StudentRegisterPage.css";

const StudentRegisterPage = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: "",
    usn: "",
    branch: "",
    year: "",
    dob: "",
    mobile: "",
    email: "",
    aadharNo: "",
    admissionDate: "",
    bloodGroup: "",
    profileImage: null, // base64 stored
  });

  const [preview, setPreview] = useState(null);
  const { user, registerUser } = useAuth();

  // Start camera when page loads
  useEffect(() => {
    startCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
    } catch (err) {
      alert("Camera access denied!");
    }
  };

  // Capture picture
  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/png");

    setPreview(imageData);
    setFormData({ ...formData, profileImage: imageData });
  };

  // Handle form text fields
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.profileImage) {
      alert("Please capture student's photo!");
      return;
    }

    const data = {
      ...formData,
      id: Date.now(),
      userId: user?.userId,
      registrationDate: new Date().toLocaleDateString(),
    };

    registerUser(data);
    alert("Student Registered Successfully!");

    // Reset
    setFormData({
      fullName: "",
      usn: "",
      branch: "",
      year: "",
      dob: "",
      mobile: "",
      email: "",
      aadharNo: "",
      admissionDate: "",
      bloodGroup: "",
      profileImage: null,
    });
    setPreview(null);
  };

  return (
    <div className="sr-container">
      <form className="sr-form" onSubmit={handleSubmit}>
        <h2>Student Registration</h2>

        {/* Camera + Preview */}
        <div className="sr-camera">
          {!preview ? (
            <video ref={videoRef} autoPlay className="sr-video" />
          ) : (
            <img src={preview} alt="Captured" className="sr-captured" />
          )}

          <canvas ref={canvasRef} style={{ display: "none" }}></canvas>

          <button
            type="button"
            className="sr-capture-btn"
            onClick={capturePhoto}
          >
            {preview ? "Retake Photo" : "Capture Photo"}
          </button>
        </div>

        {/* Form Fields */}
        <div className="sr-grid">
          <input type="text" name="fullName" placeholder="Full Name *" value={formData.fullName} onChange={handleChange} required />

          <input type="text" name="usn" placeholder="USN *" value={formData.usn} onChange={handleChange} required />

          <select name="branch" value={formData.branch} onChange={handleChange} required>
            <option value="">Select Branch *</option>
            <option value="CSE">Computer Science</option>
            <option value="ECE">Electronics</option>
            <option value="ME">Mechanical</option>
            <option value="CE">Civil</option>
          </select>

          <select name="year" value={formData.year} onChange={handleChange} required>
            <option value="">Select Year *</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>

          <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />

          <input type="tel" name="mobile" placeholder="Mobile Number *" value={formData.mobile} onChange={handleChange} required />

          <input type="email" name="email" placeholder="Email *" value={formData.email} onChange={handleChange} required />

          <input type="text" name="aadharNo" placeholder="Aadhar Number *" value={formData.aadharNo} onChange={handleChange} required />

          <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}>
            <option value="">Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>

          <input type="date" name="admissionDate" value={formData.admissionDate} onChange={handleChange} required />
        </div>

        <button type="submit" className="sr-btn">Register Student</button>
      </form>
    </div>
  );
};

export default StudentRegisterPage;
