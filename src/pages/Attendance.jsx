import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/attendance.css";

// Sample data
const students = [
  {
    id: 1,
    name: "Alex Thompson",
    roll: "STU001",
    class: "10-A",
    status: "Present",
    absences: "0 days",
    attendance: 92,
  },
  {
    id: 2,
    name: "Emma Wilson",
    roll: "STU002",
    class: "10-A",
    status: "Absent",
    absences: "3 days",
    attendance: 68,
  },
  {
    id: 3,
    name: "Michael Brown",
    roll: "STU003",
    class: "10-A",
    status: "Present",
    absences: "0 days",
    attendance: 95,
  },
  {
    id: 4,
    name: "Sophia Lee",
    roll: "STU004",
    class: "10-A",
    status: "Late",
    absences: "0 days",
    attendance: 88,
  },
  {
    id: 5,
    name: "James Taylor",
    roll: "STU005",
    class: "10-A",
    status: "Absent",
    absences: "5 days",
    attendance: 45,
  },
  {
    id: 6,
    name: "Olivia Martin",
    roll: "STU006",
    class: "10-A",
    status: "Present",
    absences: "0 days",
    attendance: 98,
  },
  {
    id: 7,
    name: "William Davis",
    roll: "STU007",
    class: "10-A",
    status: "Present",
    absences: "0 days",
    attendance: 91,
  },
  {
    id: 8,
    name: "Isabella Garcia",
    roll: "STU008",
    class: "10-A",
    status: "Late",
    absences: "1 day",
    attendance: 82,
  },
];

// Alert data for Alerts tab
const alertData = [
  {
    id: 1,
    student: "Emma Wilson",
    roll: "STU002",
    class: "10-A",
    type: "Consecutive Absences",
    message: "Absent for 3 consecutive days",
    severity: "High",
  },
  {
    id: 2,
    student: "James Taylor",
    roll: "STU005",
    class: "10-A",
    type: "Low Attendance",
    message: "Overall attendance below 60% (45%)",
    severity: "Critical",
  },
  {
    id: 3,
    student: "Sophia Lee",
    roll: "STU004",
    class: "10-A",
    type: "Late Arrival",
    message: "Late 3 times this week",
    severity: "Medium",
  },
];

// Analytics data for Analytics tab
const analyticsData = {
  averageAttendance: "78%",
  atRiskStudents: 3,
  totalStudents: 8,
  classWiseData: [
    { class: "10-A", total: 8, present: 5, absent: 2, late: 1, percentage: 62.5 },
    { class: "10-B", total: 10, present: 8, absent: 1, late: 1, percentage: 80 },
    { class: "9-A", total: 12, present: 9, absent: 2, late: 1, percentage: 75 },
  ],
};

const Attendance = () => {
  const [activeTab, setActiveTab] = useState("records");

  // Calculate stats
  const totalStudents = students.length;
  const presentToday = students.filter(s => s.status === "Present").length;
  const absentToday = students.filter(s => s.status === "Absent").length;
  const lateToday = students.filter(s => s.status === "Late").length;

  return (
    <div>
      <Sidebar />
      <div className="header">
        <Header />
      </div>
      <div className="attendance-content">
        
        {/* Header */}
        <div className="attendance-header">
          <div>
            <h2>Smart Attendance</h2>
            <p>Track attendance and manage alerts</p>
          </div>
        </div>

        {/* Alert Banner */}
        <div className="attendance-alert">
          <span className="attendance-alert-icon">⚠️</span>
          <div>
            <strong>3 Critical Alerts Require Attention</strong>
            <br />
            <span>Students with 3+ consecutive absences or attendance below 60%</span>
          </div>
          <button className="attendance-alert-btn" onClick={() => setActiveTab("alerts")}>
            View Alerts
          </button>
        </div>

        {/* Stats Cards */}
        <div className="attendance-stats-row">
          <div className="attendance-stat">
            <div>
              <div className="attendance-stat-value">{totalStudents}</div>
              <div className="attendance-stat-label">Total Students</div>
            </div>
          </div>
          <div className="attendance-stat">
            <div>
              <div className="attendance-stat-value">{presentToday}</div>
              <div className="attendance-stat-label">Present Today</div>
            </div>
          </div>
          <div className="attendance-stat">
            <div>
              <div className="attendance-stat-value">{absentToday}</div>
              <div className="attendance-stat-label">Absent Today</div>
            </div>
          </div>
          <div className="attendance-stat">
            <div>
              <div className="attendance-stat-value">{lateToday}</div>
              <div className="attendance-stat-label">Late Today</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="attendance-tabs">
          <button 
            className={activeTab === "records" ? "active" : ""}
            onClick={() => setActiveTab("records")}
          >
            Attendance Records
          </button>
          <button 
            className={activeTab === "alerts" ? "active" : ""}
            onClick={() => setActiveTab("alerts")}
          >
            Alerts
          </button>
          <button 
            className={activeTab === "analytics" ? "active" : ""}
            onClick={() => setActiveTab("analytics")}
          >
            Analytics
          </button>
        </div>

        {/* Search Bar - Only for Records Tab */}
        {activeTab === "records" && (
          <div className="attendance-search-row">
            <input 
              className="attendance-search" 
              type="text" 
              placeholder="Search students, classes..." 
            />
          </div>
        )}

        {/* Tab Content */}
        
        {/* Attendance Records Tab */}
        {activeTab === "records" && (
          <div className="attendance-table-section">
            <div className="attendance-table-header">
              <div className="attendance-table-title">Daily Attendance</div>
              <div className="attendance-table-date">Attendance records for 2024-01-15</div>
            </div>
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Status</th>
                  <th>Consecutive Absences</th>
                  <th>Overall Attendance</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, idx) => (
                  <tr key={idx}>
                    <td>
                      <div className="attendance-student-name">{student.name}</div>
                      <div className="attendance-student-roll">{student.roll}</div>
                    </td>
                    <td>{student.class}</td>
                    <td>
                      <span className={`attendance-status ${student.status.toLowerCase()}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      {student.status === "Absent" ? (
                        <span className="attendance-absent-days">⚠️ {student.absences}</span>
                      ) : (
                        student.absences
                      )}
                    </td>
                    <td>
                      <div className="attendance-progress-container">
                        <div className="attendance-progress-bar">
                          <div
                            className="attendance-progress"
                            style={{
                              width: `${student.attendance}%`,
                              background: student.attendance >= 75 ? "#2ecc40" : "#ff4136",
                            }}
                          ></div>
                        </div>
                        <span className={`attendance-percentage ${student.attendance >= 75 ? 'good' : 'bad'}`}>
                          {student.attendance}%
                        </span>
                      </div>
                    </td>
                    <td>
                      <button className="attendance-edit-btn">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Alerts Tab */}
        {activeTab === "alerts" && (
          <div className="alerts-section">
            <h3>Attendance Alerts</h3>
            <div className="alerts-list">
              {alertData.map((alert) => (
                <div key={alert.id} className={`alert-item ${alert.severity.toLowerCase()}`}>
                  <div className="alert-header">
                    <span className="alert-student">{alert.student}</span>
                    <span className={`alert-severity ${alert.severity.toLowerCase()}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <div className="alert-details">
                    <span className="alert-roll">{alert.roll} • {alert.class}</span>
                    <span className="alert-message">{alert.type}: {alert.message}</span>
                  </div>
                  <div className="alert-actions">
                    <button className="alert-btn">View</button>
                    <button className="alert-btn">Dismiss</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="analytics-section">
            
            {/* Summary Cards */}
            <div className="analytics-summary">
              <div className="analytics-card">
                <div className="analytics-card-value">{analyticsData.averageAttendance}</div>
                <div className="analytics-card-label">Average Attendance</div>
              </div>
              <div className="analytics-card">
                <div className="analytics-card-value">{analyticsData.atRiskStudents}</div>
                <div className="analytics-card-label">At-Risk Students</div>
              </div>
              <div className="analytics-card">
                <div className="analytics-card-value">{analyticsData.totalStudents}</div>
                <div className="analytics-card-label">Total Students</div>
              </div>
            </div>

            {/* Class-wise Table */}
            <div className="analytics-table-container">
              <h4>Class-wise Attendance Summary</h4>
              <table className="analytics-data-table">
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Total</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Late</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {analyticsData.classWiseData.map((item, idx) => (
                    <tr key={idx}>
                      <td className="analytics-class">{item.class}</td>
                      <td>{item.total}</td>
                      <td className="present-text">{item.present}</td>
                      <td className="absent-text">{item.absent}</td>
                      <td className="late-text">{item.late}</td>
                      <td>
                        <div className="analytics-progress">
                          <div className="analytics-progress-bar">
                            <div 
                              className="analytics-progress-fill"
                              style={{ 
                                width: `${item.percentage}%`,
                                background: item.percentage >= 75 ? "#2ecc40" : "#ff4136"
                              }}
                            ></div>
                          </div>
                          <span className="analytics-percentage">{item.percentage}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Attendance;