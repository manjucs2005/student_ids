// src/pages/Dashboard/StudentDashboard/AttendancePage.js
import React, { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx"; // npm i xlsx
// optional email: npm i emailjs-com
// import emailjs from "emailjs-com";
import "./AttendancePage.css";

function parseTimeStringToMinutes(t) {
  // expects locale time like "9:10:23 AM" or "09:10:23" - be forgiving
  if (!t) return null;
  try {
    const dt = new Date("1970-01-01 " + t);
    if (!isNaN(dt.getTime())) return dt.getHours() * 60 + dt.getMinutes();
  } catch {}
  // fallback: try HH:MM
  const m = t.match(/(\d{1,2}):(\d{2})/);
  if (m) return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  return null;
}

export default function AttendancePage() {
  const [attendance, setAttendance] = useState([]);
  const [students, setStudents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [monthYear, setMonthYear] = useState(() => {
    // default: current month-year "YYYY-MM"
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  // Settings for late/early thresholds
  const ENTRY_DEADLINE_MIN = 9 * 60 + 15; // 9:15am -> late if entry after this
  const ONTIME_ENTRY_MIN = 9 * 60; // 9:00am
  const EXIT_ONTIME_MIN = 16 * 60; // 4:00pm

  useEffect(() => {
    setAttendance(JSON.parse(localStorage.getItem("ss_attendance_v2") || "[]"));
    setStudents(JSON.parse(localStorage.getItem("ss_students_v2") || "[]"));
    setAlerts(JSON.parse(localStorage.getItem("ss_alerts_v2") || "[]"));
  }, []);

  // helper: find student
  const getStudent = (id) => students.find((s) => s.id === id) || null;

  // Live counters for today
  const todayKey = new Date().toISOString().split("T")[0];
  const liveCounters = useMemo(() => {
    const todays = attendance.filter((a) => a.date === todayKey);
    const present = new Set(todays.map((t) => t.studentId));
    const totalPresent = present.size;
    const totalStudents = students.length;
    // late / early
    let late = 0,
      earlyExit = 0;
    todays.forEach((r) => {
      const entryMin = parseTimeStringToMinutes(r.entryTime);
      const exitMin = parseTimeStringToMinutes(r.exitTime);
      if (entryMin !== null && entryMin > ENTRY_DEADLINE_MIN) late++;
      if (exitMin !== null && exitMin < EXIT_ONTIME_MIN) earlyExit++;
    });
    const totalAbsent = Math.max(0, totalStudents - totalPresent);
    return { totalPresent, totalAbsent, late, earlyExit, totalStudents };
  }, [attendance, students]);

  // monthly summary per student
  function getMonthlySummaryForStudent(studentId, yyyy, mm) {
    // yyyy: 2025, mm: 1..12
    const monthStr = `${yyyy}-${String(mm).padStart(2, "0")}`;
    // get all dates in that month where attendance exists or absent
    const monthRecords = attendance.filter((r) => {
      return r.studentId === studentId && r.date.startsWith(monthStr);
    });

    // count presence days
    const presentDays = new Set(monthRecords.map((r) => r.date));
    // build list of days in month
    const d = new Date(yyyy, mm, 0); // last day
    const daysInMonth = d.getDate();

    // present count
    const presentCount = presentDays.size;
    // absent count = days in month - presentCount (note: weekends/holidays not accounted)
    const absentCount = daysInMonth - presentCount;

    // late & early
    let lateCount = 0,
      earlyCount = 0;
    monthRecords.forEach((r) => {
      const entryMin = parseTimeStringToMinutes(r.entryTime);
      const exitMin = parseTimeStringToMinutes(r.exitTime);
      if (entryMin !== null && entryMin > ENTRY_DEADLINE_MIN) lateCount++;
      if (exitMin !== null && exitMin < EXIT_ONTIME_MIN) earlyCount++;
    });

    // percentage
    const attendancePercentage =
      daysInMonth > 0 ? Math.round((presentCount / daysInMonth) * 100) : 0;

    return {
      daysInMonth,
      presentCount,
      absentCount,
      lateCount,
      earlyCount,
      attendancePercentage,
    };
  }

  // class-wise overview (branch/year)
  const classOverview = useMemo(() => {
    const groups = {};
    students.forEach((s) => {
      const key = `${s.branch || "Unknown"}|${s.year || "N/A"}`;
      if (!groups[key]) groups[key] = { branch: s.branch, year: s.year, students: [] };
      groups[key].students.push(s);
    });

    // compute present today per group
    Object.values(groups).forEach((g) => {
      g.presentToday = g.students.filter((st) =>
        attendance.some((a) => a.studentId === st.id && a.date === todayKey)
      ).length;
      g.total = g.students.length;
      g.absentToday = g.total - g.presentToday;
    });

    return groups;
  }, [students, attendance]);

  // Heatmap for selected month-year (monthYear e.g. "2025-11")
  function getHeatmapData(monthYearStr) {
    const [yyyy, mm] = monthYearStr.split("-").map(Number);
    const first = new Date(yyyy, mm - 1, 1);
    const days = [];
    const lastDay = new Date(yyyy, mm, 0).getDate();
    for (let d = 1; d <= lastDay; d++) {
      const date = `${yyyy}-${String(mm).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const count = attendance.filter((a) => a.date === date).length;
      days.push({ date, day: d, count });
    }
    return days;
  }

  // Export attendance as XLSX
  function exportToExcel() {
    const workbook = XLSX.utils.book_new();
    const sheetData = attendance.map((r) => {
      const s = getStudent(r.studentId) || {};
      return {
        Date: r.date,
        Student: r.name,
        USN: r.usn,
        Branch: s.branch || "",
        Year: s.year || "",
        Entry: r.entryTime || "",
        Exit: r.exitTime || "",
        Status: computeStatus(r),
      };
    });

    const ws = XLSX.utils.json_to_sheet(sheetData);
    XLSX.utils.book_append_sheet(workbook, ws, "Attendance");
    XLSX.writeFile(workbook, `attendance_${monthYear}.xlsx`);
  }

  // compute status label for a record
  function computeStatus(r) {
    const entryMin = parseTimeStringToMinutes(r.entryTime);
    const exitMin = parseTimeStringToMinutes(r.exitTime);
    if (entryMin == null && exitMin == null) return "Absent";
    if (entryMin != null && entryMin > ENTRY_DEADLINE_MIN) return "Late";
    if (exitMin != null && exitMin < EXIT_ONTIME_MIN) return "Early Exit";
    return "On Time";
  }

  // auto-calc absentees for today and store
  function autoCalculateAbsentees() {
    const presentIds = new Set(
      attendance.filter((a) => a.date === todayKey).map((a) => a.studentId)
    );
    const absents = students
      .filter((s) => !presentIds.has(s.id))
      .map((s) => ({ studentId: s.id, name: s.fullName, usn: s.usn, date: todayKey }));

    localStorage.setItem("ss_absents_v2", JSON.stringify(absents));
    alert(`Calculated ${absents.length} absent students for ${todayKey}`);
  }

  // scan for alerts (e.g., double entry, exit before entry, exit already marked)
  function scanForAlerts() {
    const newAlerts = [];
    // double entry same day: two records with both entryTime but no exitTime? or duplicate entry times
    const grouped = {};
    attendance.forEach((a) => {
      const key = `${a.studentId}|${a.date}`;
      grouped[key] = grouped[key] || [];
      grouped[key].push(a);
    });

    for (const key in grouped) {
      const recs = grouped[key];
      // double entry (more than one record for same student/date)
      if (recs.length > 1) {
        newAlerts.push({
          id: Date.now() + Math.floor(Math.random() * 9999),
          type: "DUPLICATE_RECORD",
          text: `Multiple attendance records for ${recs[0].name} on ${recs[0].date}`,
          time: new Date().toISOString(),
        });
      }
      // check entry/exit sequence
      recs.forEach((r) => {
        if (!r.entryTime && r.exitTime) {
          newAlerts.push({
            id: Date.now() + Math.floor(Math.random() * 9999),
            type: "EXIT_BEFORE_ENTRY",
            text: `${r.name} has exit but no entry on ${r.date}`,
            time: new Date().toISOString(),
          });
        }
        if (r.entryTime && r.exitTime) {
          // nothing
        }
      });
    }

    // save to localStorage and local state
    const merged = [...newAlerts, ...alerts];
    localStorage.setItem("ss_alerts_v2", JSON.stringify(merged));
    setAlerts(merged);
    alert(`Scanned alerts. Found ${newAlerts.length} new alert(s).`);
  }

  // delete an attendance record (optional)
  function deleteRecord(id) {
    if (!window.confirm("Delete this attendance record?")) return;
    const updated = attendance.filter((a) => a.id !== id);
    setAttendance(updated);
    localStorage.setItem("ss_attendance_v2", JSON.stringify(updated));
  }

  // reset counters / recalc status fields - optional helper
  function recalcStatuses() {
    const updated = attendance.map((r) => ({ ...r, status: computeStatus(r) }));
    setAttendance(updated);
    localStorage.setItem("ss_attendance_v2", JSON.stringify(updated));
    alert("Recalculated statuses for attendance.");
  }

  // view detailed student report
  function openStudentReport(studentId) {
    localStorage.setItem("ss_selected_student", studentId);
    window.location.href = "/dashboard/profile"; // your profile/report route
  }

  // UI pieces
  const heatmap = getHeatmapData(monthYear);
  const [summaryStudentId, setSummaryStudentId] = useState(null);
  const [summaryData, setSummaryData] = useState(null);

  useEffect(() => {
    if (summaryStudentId) {
      const [yyyy, mm] = monthYear.split("-").map(Number);
      setSummaryData(getMonthlySummaryForStudent(summaryStudentId, yyyy, mm));
    } else {
      setSummaryData(null);
    }
  }, [summaryStudentId, monthYear, attendance]);

  return (
    <div className="attendance-page advanced">
      <header className="attendance-header">
        <div>
          <h2>Attendance Dashboard</h2>
          <p className="sub">Live counts, monthly summaries, heatmap, exports & alerts</p>
        </div>

        <div className="attendance-actions">
          <button onClick={exportToExcel} className="btn primary">Export Excel</button>
          <button onClick={autoCalculateAbsentees} className="btn">Calc Absentees</button>
          <button onClick={scanForAlerts} className="btn warn">Scan Alerts</button>
          <button onClick={recalcStatuses} className="btn">Recalc Status</button>
        </div>
      </header>

      {/* LIVE COUNTERS */}
      <section className="counters">
        <div className="counter-card">
          <div className="count">{liveCounters.totalPresent}</div>
          <div className="label">Present Today</div>
          <div className="muted">{liveCounters.totalStudents} total students</div>
        </div>

        <div className="counter-card">
          <div className="count">{liveCounters.totalAbsent}</div>
          <div className="label">Absent Today</div>
          <div className="muted">Auto-calculated absentees available</div>
        </div>

        <div className="counter-card">
          <div className="count">{liveCounters.late}</div>
          <div className="label">Late</div>
          <div className="muted">Entries after 9:15 AM</div>
        </div>

        <div className="counter-card">
          <div className="count">{liveCounters.earlyExit}</div>
          <div className="label">Early Exit</div>
          <div className="muted">Exit before 4:00 PM</div>
        </div>
      </section>

      {/* CLASS OVERVIEW */}
      <section className="class-overview">
        <h3>Class / Group Overview (Today)</h3>
        <div className="groups">
          {Object.entries(classOverview).map(([k, g]) => (
            <div className="group-card" key={k}>
              <div className="g-title">{g.branch || "Unknown"} — Year {g.year || "N/A"}</div>
              <div className="g-numbers">
                <span>{g.presentToday} present</span> · <span>{g.absentToday} absent</span>
                <div className="muted">{g.total} total</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HEATMAP */}
      <section className="heatmap-section">
        <h3>Attendance Heatmap ({monthYear})</h3>
        <div className="heatmap-controls">
          <input
            type="month"
            value={monthYear}
            onChange={(e) => setMonthYear(e.target.value)}
          />
          <div className="legend">
            <span className="box green" /> present
            <span className="box red" /> absent
            <span className="box gray" /> none
          </div>
        </div>

        <div className="heatmap-grid">
          {heatmap.map((d) => (
            <div
              key={d.date}
              className={`heatcell ${d.count > 0 ? "present" : "absent"}`}
              title={`${d.date} — ${d.count} scans`}
            >
              <div className="day">{d.day}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SUMMARY / REPORT */}
      <section className="summary-section">
        <h3>Monthly Summary per Student</h3>

        <div className="summary-controls">
          <select value={summaryStudentId || ""} onChange={(e) => setSummaryStudentId(e.target.value || null)}>
            <option value="">Select student to view summary</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.fullName} — {s.usn}
              </option>
            ))}
          </select>

          {summaryData && (
            <div className="summary-card">
              <div><strong>Month days:</strong> {summaryData.daysInMonth}</div>
              <div><strong>Present:</strong> {summaryData.presentCount}</div>
              <div><strong>Absent:</strong> {summaryData.absentCount}</div>
              <div><strong>Late:</strong> {summaryData.lateCount}</div>
              <div><strong>Early Exit:</strong> {summaryData.earlyCount}</div>
              <div><strong>Attendance %:</strong> {summaryData.attendancePercentage}%</div>

              <div className="report-actions">
                <button className="btn" onClick={() => openStudentReport(summaryStudentId)}>Open Profile / Detailed Report</button>
                <button className="btn primary" onClick={() => {
                  // quick export specific student's monthly attendance
                  const [yyyy, mm] = monthYear.split("-").map(Number);
                  const rows = attendance.filter(a => a.studentId === summaryStudentId && a.date.startsWith(`${yyyy}-${String(mm).padStart(2,'0')}`))
                    .map(r => ({ Date: r.date, Entry: r.entryTime, Exit: r.exitTime, Status: computeStatus(r) }));
                  const ws = XLSX.utils.json_to_sheet(rows);
                  const wb = XLSX.utils.book_new();
                  XLSX.utils.book_append_sheet(wb, ws, "Report");
                  XLSX.writeFile(wb, `report_${summaryStudentId}_${monthYear}.xlsx`);
                }}>Export Student Month</button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ALERTS & ATTENDANCE TABLE */}
      <section className="alerts-section">
        <h3>Alerts</h3>
        <div className="alerts-list">
          {alerts.length === 0 ? <div className="muted">No alerts</div> : alerts.map(a => (
            <div key={a.id} className="alert-item">
              <div className="alert-type">{a.type}</div>
              <div className="alert-text">{a.text}</div>
              <div className="alert-time">{new Date(a.time).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="table-section">
        <h3>Attendance Records</h3>
        <div className="attendance-table">
          <table>
            <thead>
              <tr>
                <th>Photo</th>
                <th>Student</th>
                <th>USN</th>
                <th>Date</th>
                <th>Entry</th>
                <th>Exit</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {attendance.length === 0 && (
                <tr><td colSpan="8" style={{ textAlign: "center" }}>No records</td></tr>
              )}

              {attendance.map((r) => {
                const s = getStudent(r.studentId);
                return (
                  <tr key={r.id}>
                    <td><img src={s?.profileImage || "/placeholder.png"} alt="p" className="att-photo" /></td>
                    <td>{r.name}</td>
                    <td>{r.usn}</td>
                    <td>{r.date}</td>
                    <td>{r.entryTime || "-"}</td>
                    <td>{r.exitTime || "-"}</td>
                    <td>{computeStatus(r)}</td>
                    <td>
                      <button className="btn sm" onClick={() => openStudentReport(r.studentId)}>View</button>
                      <button className="btn sm danger" onClick={() => deleteRecord(r.id)}>Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
