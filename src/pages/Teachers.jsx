import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/teachers.css";

const teachers = [
  {
    initials: "MC",
    name: "Prof. Michael Chen",
    email: "michael.chen@school.edu",
    subject: "Mathematics",
    classes: ["10-A", "10-B", "11-A"],
    contact: "+1 234-567-8910",
    status: "Active",
  },
  {
    initials: "ER",
    name: "Dr. Emily Roberts",
    email: "emily.roberts@school.edu",
    subject: "Science",
    classes: ["9-A", "9-B", "10-A"],
    contact: "+1 234-567-8911",
    status: "Active",
  },
  {
    initials: "JL",
    name: "Ms. Jennifer Lee",
    email: "jennifer.lee@school.edu",
    subject: "English",
    classes: ["8-A", "8-B", "9-A"],
    contact: "+1 234-567-8912",
    status: "Active",
  },
  {
    initials: "DW",
    name: "Mr. David Wilson",
    email: "david.wilson@school.edu",
    subject: "History",
    classes: ["10-A", "11-A", "12-A"],
    contact: "+1 234-567-8913",
    status: "On Leave",
  },
  {
    initials: "SJ",
    name: "Mrs. Sarah Johnson",
    email: "sarah.johnson@school.edu",
    subject: "Physics",
    classes: ["11-A", "11-B", "12-A"],
    contact: "+1 234-567-8914",
    status: "Active",
  },
];

const Teachers = () => (
  <div>
    <Sidebar />
    <div className="header">
      <Header />
    </div>
    <div className="teachers-content">
      <div className="teachers-header">
        <div>
          <h2>Teachers</h2>
          <p>Manage faculty members and their assignments</p>
        </div>
        <button className="teachers-add-btn">+ Add Teacher</button>
      </div>
      <div className="teachers-search-row">
        <input
          className="teachers-search"
          type="text"
          placeholder="Search by name or subject..."
        />
      </div>
      <div className="teachers-table-section">
        <div className="teachers-table-title">Faculty List ({teachers.length})</div>
        <table className="teachers-table">
          <thead>
            <tr>
              <th>Teacher</th>
              <th>Subject</th>
              <th>Classes</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((t, idx) => (
              <tr key={idx}>
                <td>
                  <span className="teachers-avatar">{t.initials}</span>
                  <div className="teachers-info">
                    <div className="teachers-name">{t.name}</div>
                    <div className="teachers-email">{t.email}</div>
                  </div>
                </td>
                <td>
                  <span className="teachers-subject">{t.subject}</span>
                </td>
                <td>
                  {t.classes.map((cls, i) => (
                    <span key={i} className="teachers-class">{cls}</span>
                  ))}
                </td>
                <td>{t.contact}</td>
                <td>
                  <span className={`teachers-status ${t.status.replace(" ", "-").toLowerCase()}`}>
                    {t.status}
                  </span>
                </td>
                <td>
                  <span className="teachers-actions">⋯</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default Teachers;