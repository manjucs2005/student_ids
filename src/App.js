import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import StudentRegisterPage from "./pages/StudentRegisterPage";
import HODRegisterPage from "./pages/HODRegisterPage";
import ProfilePage from "./pages/ProfilePage";
import ForgotPasswordQuestion from "./pages/ForgotPasswordQuestion";


// Dashboards
import StudentDashboardApp from "./components/StudentDashboardApp";
import FacultyDashboardApp from "./components/FacultyDashboardApp";
import AdminDashboard from "./pages/Dashboard/AdminDashboard";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import RegisterPage from "./components/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";

import "./App.css";

// ----------------------
// App Routes
// ----------------------
const AppRoutes = () => (
  <Routes>
    {/* Public Pages */}
    <Route path="/" element={<Home />} />

    {/* Authentication */}
    <Route path="/login" element={<LoginForm />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
   <Route path="/forgot-question" element={<ForgotPasswordQuestion />} />



    {/* Extra Registration Pages */}
    <Route path="/register-student" element={<StudentRegisterPage />} />
    <Route path="/register-hod" element={<HODRegisterPage />} />

    {/* STUDENT DASHBOARD */}
    <Route path="/dashboard/*" element={<StudentDashboardApp />} />

    {/* FACULTY DASHBOARD */}
    <Route path="/faculty/*" element={<FacultyDashboardApp />} />

    {/* ADMIN DASHBOARD */}
    <Route path="/admin-dashboard" element={<AdminDashboard />} />

    {/* PROFILE PAGE */}
    <Route path="/profile" element={<ProfilePage />} />

    {/* Unknown Page */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

// ----------------------
// Main App Component
// ----------------------
const App = () => (
  <Router>
    <div className="app">
      <Header />
      <main className="container">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  </Router>
);

export default App;
