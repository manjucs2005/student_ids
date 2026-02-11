import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    userId: "",
    role: "student",
    password: "",
    confirmPassword: "",
    securityQuestion: "",
    securityAnswer: ""
  });

  const [toast, setToast] = useState("");

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  // Auto-generate User ID on first load
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      userId: generateUserId(prev.role)
    }));
  }, []);

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Generate User ID
  const generateUserId = (role) => {
    let prefix =
      role === "admin" ? "ADM" :
      role === "faculty" ? "FAC" :
      "STU";
    return prefix + Math.floor(1000 + Math.random() * 9000);
  };

  const handleRoleChange = (e) => {
    const newRole = e.target.value;
    setForm({
      ...form,
      role: newRole,
      userId: generateUserId(newRole)
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      return notify("❌ Passwords do not match!");
    }

    if (!form.securityQuestion || !form.securityAnswer) {
      return notify("❌ Please complete the security question.");
    }

    const users = JSON.parse(localStorage.getItem("ss_users_v1") || "[]");

    // Check duplicate User ID
    if (users.find((u) => u.userId === form.userId)) {
      return notify("❌ User ID already exists!");
    }

    // Create new user object
    const newUser = {
      id: Date.now(),
      fullName: form.fullName,
      userId: form.userId,
      role: form.role,
      password: form.password,
      securityQuestion: form.securityQuestion,
      securityAnswer: form.securityAnswer.toLowerCase()
    };

    users.push(newUser);
    localStorage.setItem("ss_users_v1", JSON.stringify(users));

    notify("✅ Registered Successfully!");

    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Register as Student, Faculty, or Admin</p>
        </div>

        <form className="auth-form" onSubmit={handleRegister}>

          <div className="auth-form-group">
            <label>Full Name</label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleInput}
              required
              placeholder="Enter full name"
            />
          </div>

          <div className="auth-form-group">
            <label>Select Role</label>
            <select name="role" value={form.role} onChange={handleRoleChange}>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="auth-form-group">
            <label>User ID</label>
            <input
              name="userId"
              value={form.userId}
              readOnly
              style={{ background: "#f2f4f8" }}
            />
          </div>

          <div className="auth-form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleInput}
              required
              placeholder="Enter password"
            />
          </div>

          <div className="auth-form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleInput}
              required
              placeholder="Re-enter password"
            />
          </div>

          {/* SECURITY QUESTION */}
          <div className="auth-form-group">
            <label>Security Question</label>
            <select
              name="securityQuestion"
              value={form.securityQuestion}
              onChange={handleInput}
              required
            >
              <option value="">-- Select a question --</option>
              <option value="pet">What is your pet’s name?</option>
              <option value="school">What was your first school name?</option>
              <option value="city">Which city were you born in?</option>
            </select>
          </div>

          <div className="auth-form-group">
            <label>Your Answer</label>
            <input
              name="securityAnswer"
              value={form.securityAnswer}
              onChange={handleInput}
              placeholder="Enter your answer"
              required
            />
          </div>

          <button className="auth-btn" type="submit">
            Register
          </button>

          <button
            type="button"
            className="auth-secondary-btn"
            onClick={() => navigate("/login")}
          >
            Back to Login
          </button>
        </form>

        {toast && <div className="auth-toast">{toast}</div>}
      </div>
    </div>
  );
}
