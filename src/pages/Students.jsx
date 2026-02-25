import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/students.css";

const students = [
  {
    initials: "AT",
    name: "Alex Thompson",
    roll: "2024001",
    class: "10",
    section: "A",
    parent: "John Thompson",
    parentPhone: "+1 234-567-8901",
    status: "active",
  },
  {
    initials: "EW",
    name: "Emma Wilson",
    roll: "2024002",
    class: "10",
    section: "A",
    parent: "Sarah Wilson",
    parentPhone: "+1 234-567-8902",
    status: "active",
  },
  {
    initials: "JB",
    name: "James Brown",
    roll: "2024003",
    class: "10",
    section: "B",
    parent: "Michael Brown",
    parentPhone: "+1 234-567-8903",
    status: "active",
  },
  {
    initials: "SD",
    name: "Sophia Davis",
    roll: "2024004",
    class: "9",
    section: "A",
    parent: "Emily Davis",
    parentPhone: "+1 234-567-8904",
    status: "inactive",
  },
  {
    initials: "WJ",
    name: "William Johnson",
    roll: "2024005",
    class: "9",
    section: "B",
    parent: "Robert Johnson",
    parentPhone: "+1 234-567-8905",
    status: "active",
  },
  {
    initials: "OM",
    name: "Olivia Martinez",
    roll: "2024006",
    class: "8",
    section: "A",
    parent: "Carlos Martinez",
    parentPhone: "+1 234-567-8906",
    status: "active",
  },
];

const Students = () => (
  <div>
    <Sidebar />
    <div className="header">
      <Header />
    </div>
    <div className="students-content">
      <div className="students-header-row">
        <div>
          <h2>Students</h2>
          <p>Manage student records and information</p>
        </div>
        <button className="students-add-btn">+ Add Student</button>
      </div>
      <div className="students-search-row">
        <input
          className="students-search-input"
          type="text"
          placeholder="Search by name or roll number..."
        />
        <div className="students-filter">
          <span className="students-filter-icon">🔽</span>
          <select>
            <option>All Classes</option>
            <option>Class 10</option>
            <option>Class 9</option>
            <option>Class 8</option>
          </select>
        </div>
      </div>
      <div className="students-table-section">
        <div className="students-table-title">Student List ({students.length})</div>
        <table className="students-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll No</th>
              <th>Class</th>
              <th>Section</th>
              <th>Parent</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, idx) => (
              <tr key={idx}>
                <td>
                  <span className="students-avatar">{s.initials}</span>
                  {s.name}
                </td>
                <td>{s.roll}</td>
                <td>{s.class}</td>
                <td>{s.section}</td>
                <td>
                  {s.parent}
                  <br />
                  <span className="students-parent-phone">{s.parentPhone}</span>
                </td>
                <td>
                  <span className={`students-status ${s.status}`}>
                    {s.status}
                  </span>
                </td>
                <td>
                  <span className="students-actions">⋯</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default Students;