import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./Sidebar";

import Overview from "../pages/Dashboard/StudentDashboard/Overview";
import RegisterStudentPage from "../pages/Dashboard/StudentDashboard/RegisterStudentPage";
import RegisteredStudentsPage from "../pages/Dashboard/StudentDashboard/RegisteredStudentsPage";
import IDCardsPage from "../pages/Dashboard/StudentDashboard/IDCardsPage";
import QRCodesPage from "../pages/Dashboard/StudentDashboard/QRCodesPage";
import ScannerPage from "../pages/Dashboard/StudentDashboard/ScannerPage";
import AttendancePage from "../pages/Dashboard/StudentDashboard/AttendancePage";
import ReportsPage from "../pages/Dashboard/StudentDashboard/ReportsPage";
import AccessLogsPage from "../pages/Dashboard/StudentDashboard/AccessLogsPage";

import "../pages/Dashboard/StudentDashboard/Dashboard.css";

export default function StudentDashboardApp() {
  const currentUser = JSON.parse(localStorage.getItem("ss_current_user"));

  if (!currentUser) return <Navigate to="/login" replace />;

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/register-students" element={<RegisterStudentPage />} />
          <Route path="/registered-students" element={<RegisteredStudentsPage />} />
          <Route path="/id-cards" element={<IDCardsPage />} />
          <Route path="/qr-codes" element={<QRCodesPage />} />
          <Route path="/scanner" element={<ScannerPage />} />
         <Route path="/attendance" element={<AttendancePage />} />

          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/access-logs" element={<AccessLogsPage />} />
        </Routes>
      </div>
    </div>
  );
}
