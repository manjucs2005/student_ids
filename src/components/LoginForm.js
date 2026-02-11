import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function LoginPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userId: "",
    password: ""
  });

  const [error, setError] = useState("");

  function handleInput(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleLogin(e) {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("ss_users_v1") || "[]");

    const user = users.find(
      (u) => u.userId === form.userId && u.password === form.password
    );

    if (!user) {
      return setError("❌ Invalid User ID or Password");
    }

    localStorage.setItem("ss_current_user", JSON.stringify(user));

    if (user.role === "student") {
      navigate("/dashboard");
    } else if (user.role === "faculty") {
      navigate("/faculty");
    } else if (user.role === "admin") {
      navigate("/admin-dashboard");
    } else {
      navigate("/");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-header">
          <div className="logo-large">🎓</div>
          <h1>Student Smart ID System</h1>
          <p>Government Engineering College, Talakal, Koppal</p>
        </div>

        <form className="auth-form" onSubmit={handleLogin}>
          {error && <div className="auth-error">{error}</div>}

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
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleInput}
              placeholder="Enter your password"
              required
            />
          </div>

          <button className="auth-btn" type="submit">Login</button>

          {/* Forgot password links */}
          <div className="auth-footer">
            <a href="/forgot-question">Forgot Password?</a>
          </div>

          <div className="auth-footer">
            <a href="/admin-reset">Admin Reset Panel</a>
          </div>

          <div className="auth-footer">
            <p>Don’t have an account? <a href="/register">Register here</a></p>
          </div>
        </form>

      </div>
    </div>
  );
}
