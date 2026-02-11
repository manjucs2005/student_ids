import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function ForgotPasswordQuestion() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState(null);

  const [answer, setAnswer] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [msg, setMsg] = useState("");

  const handleUserIdSubmit = (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("ss_users_v1") || "[]");

    const foundUser = users.find((u) => u.userId === userId);

    if (!foundUser) {
      return setMsg("❌ User ID not found!");
    }

    setUser(foundUser);
    setStep(2);
  };

  const handleVerifyAnswer = (e) => {
    e.preventDefault();

    if (answer.toLowerCase() !== user.securityAnswer) {
      return setMsg("❌ Incorrect answer. Try again!");
    }

    setStep(3);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (newPass !== confirmPass) {
      return setMsg("❌ Passwords do not match!");
    }

    let users = JSON.parse(localStorage.getItem("ss_users_v1") || "[]");
    let updated = users.map((u) =>
      u.userId === userId ? { ...u, password: newPass } : u
    );

    localStorage.setItem("ss_users_v1", JSON.stringify(updated));

    setMsg("✅ Password reset successful!");
    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Password Recovery</h1>

        {msg && <div className="auth-toast">{msg}</div>}

        {/* STEP 1: Enter User ID */}
        {step === 1 && (
          <form onSubmit={handleUserIdSubmit} className="auth-form">
            <label>User ID</label>
            <input
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter your User ID"
              required
            />
            <button className="auth-btn">Next</button>
          </form>
        )}

        {/* STEP 2: Security Question */}
        {step === 2 && (
          <form onSubmit={handleVerifyAnswer} className="auth-form">
            <p>
              <b>Security Question:</b>  
              {user.securityQuestion === "pet" && "What is your pet’s name?"}
              {user.securityQuestion === "school" && "What was your first school name?"}
              {user.securityQuestion === "city" && "Which city were you born in?"}
            </p>

            <input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Your answer"
              required
            />
            <button className="auth-btn">Verify</button>
          </form>
        )}

        {/* STEP 3: Reset Password */}
        {step === 3 && (
          <form onSubmit={handleResetPassword} className="auth-form">
            <label>New Password</label>
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              required
            />

            <button className="auth-btn">Reset Password</button>
          </form>
        )}

        <button
          className="auth-secondary-btn"
          onClick={() => navigate("/login")}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}
