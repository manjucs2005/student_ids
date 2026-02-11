import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userId: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleReset = (e) => {
    e.preventDefault();

    setMessage("");

    if (form.newPassword !== form.confirmPassword) {
      return setMessage("❌ Passwords do not match!");
    }

    let users = JSON.parse(localStorage.getItem("ss_users_v1") || "[]");

    const userIndex = users.findIndex((u) => u.userId === form.userId);

    if (userIndex === -1) {
      return setMessage("❌ User ID not found!");
    }

    // Update password
    users[userIndex].password = form.newPassword;

    localStorage.setItem("ss_users_v1", JSON.stringify(users));

    setMessage("✅ Password reset successful!");

    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-header">
          <h1>Reset Password</h1>
          <p>Enter your User ID to reset your password</p>
        </div>

        <form className="auth-form" onSubmit={handleReset}>
          {message && <div className="auth-toast">{message}</div>}

          <div className="auth-form-group">
            <label>User ID</label>
            <input
              name="userId"
              value={form.userId}
              onChange={handleInput}
              placeholder="Enter your User ID"
              required
            />
          </div>

          <div className="auth-form-group">
            <label>New Password</label>
            <input
              type="password"
              name="newPassword"
              value={form.newPassword}
              onChange={handleInput}
              placeholder="Enter new password"
              required
            />
          </div>

          <div className="auth-form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleInput}
              placeholder="Re-enter new password"
              required
            />
          </div>

          <button className="auth-btn" type="submit">
            Reset Password
          </button>

          <button
            type="button"
            className="auth-secondary-btn"
            onClick={() => navigate("/login")}
          >
            Back to Login
          </button>
        </form>

      </div>
    </div>
  );
}
