import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import FacultySidebar from "./FacultySidebar";

// Re-use student pages for viewing only
import Overview from "../pages/Dashboard/StudentDashboard/Overview";
import RegisteredStudentsPage from "../pages/Dashboard/StudentDashboard/RegisteredStudentsPage";
import IDCardsPage from "../pages/Dashboard/StudentDashboard/IDCardsPage";
import ScannerPage from "../pages/Dashboard/StudentDashboard/ScannerPage";
import AttendancePage from "../pages/Dashboard/StudentDashboard/AttendancePage";
import ReportsPage from "../pages/Dashboard/StudentDashboard/ReportsPage";
import AccessLogsPage from "../pages/Dashboard/StudentDashboard/AccessLogsPage";

import "../pages/Dashboard/StudentDashboard/Dashboard.css";

export default function FacultyDashboardApp() {
  const user = JSON.parse(localStorage.getItem("ss_current_user"));

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "faculty") return <Navigate to="/" replace />;

  return (
    <div className="dashboard-layout">
      <FacultySidebar />

      <div className="dashboard-main">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/registered-students" element={<RegisteredStudentsPage />} />
          <Route path="/id-cards" element={<IDCardsPage />} />
          <Route path="/scanner" element={<ScannerPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/access-logs" element={<AccessLogsPage />} />
        </Routes>
      </div>
    </div>
  );
}
