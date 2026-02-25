import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import "../styles/fees.css";

const feeStats = [
  { label: "Total Fees", value: "₹2,65,000", sub: "Annual total", icon: "💰" },
  { label: "Collected Fees", value: "₹2,06,000", sub: "78% collected", icon: "✅", color: "#10b981" },
  { label: "Pending Fees", value: "₹59,000", sub: "22% pending", icon: "⚠️", color: "#ef476f" },
];

const feeCategories = [
  {
    title: "Tuition Fees",
    total: 150000,
    paid: 150000,
    pending: 0,
    desc: "Annual tuition and academic fees",
    icon: "📚",
    color: "#4361ee",
  },
  {
    title: "Book Fees",
    total: 15000,
    paid: 10000,
    pending: 5000,
    desc: "Course books and study materials",
    icon: "📖",
    color: "#f72585",
  },
  {
    title: "Bus Fees",
    total: 12000,
    paid: 6000,
    pending: 6000,
    desc: "Transportation service charges",
    icon: "🚌",
    color: "#4cc9f0",
  },
  {
    title: "Hostel Fees",
    total: 80000,
    paid: 40000,
    pending: 40000,
    desc: "Accommodation and mess charges",
    icon: "🏠",
    color: "#f8961e",
  },
  {
    title: "Miscellaneous Fees",
    total: 8000,
    paid: 0,
    pending: 8000,
    desc: "Lab, library, and other charges",
    icon: "🔧",
    color: "#7209b7",
  },
];

const classes = [
  "Class 1-A", "Class 1-B", "Class 2-A", "Class 2-B",
  "Class 3-A", "Class 3-B", "Class 4-A", "Class 4-B",
  "Class 5-A", "Class 5-B", "Class 6-A", "Class 6-B",
];

const studentsData = {
  "Class 1-A": [
    { id: 1, name: "Alice Johnson", rollNo: "001", pendingFees: 2500, status: "partial" },
    { id: 2, name: "Bob Smith", rollNo: "002", pendingFees: 0, status: "paid" },
    { id: 3, name: "Charlie Brown", rollNo: "003", pendingFees: 5000, status: "pending" },
  ],
  "Class 1-B": [
    { id: 4, name: "Diana Prince", rollNo: "004", pendingFees: 1500, status: "partial" },
    { id: 5, name: "Ethan Hunt", rollNo: "005", pendingFees: 0, status: "paid" },
  ],
  "Class 2-A": [
    { id: 6, name: "Fiona Gallagher", rollNo: "006", pendingFees: 3000, status: "pending" },
    { id: 7, name: "George Miller", rollNo: "007", pendingFees: 0, status: "paid" },
  ],
};

const Fees = () => {
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState([]);

  const handleClassChange = (e) => {
    const className = e.target.value;
    setSelectedClass(className);
    setStudents(studentsData[className] || []);
    setSearchTerm("");
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNo.includes(searchTerm)
  );

  const totalPendingInClass = students.reduce((sum, student) => sum + student.pendingFees, 0);
  const paidCount = students.filter(s => s.status === "paid").length;
  const pendingCount = students.filter(s => s.status === "pending" || s.status === "partial").length;

  const getStatusBadge = (status) => {
    switch(status) {
      case 'paid':
        return { text: 'Paid', class: 'status-paid', icon: '✅' };
      case 'pending':
        return { text: 'Pending', class: 'status-pending', icon: '⚠️' };
      case 'partial':
        return { text: 'Partial', class: 'status-partial', icon: '🟡' };
      default:
        return { text: 'Unknown', class: '', icon: '' };
    }
  };

  return (
    <div>
      <Sidebar />
      <div className="header">
        <Header />
      </div>
      <div className="fees-content">
        
        {/* Header */}
        <div className="fees-header">
          <div>
            <h2>Fees Management</h2>
            <p>Comprehensive fee tracking and collection system</p>
          </div>
          <div className="fees-date">
            📅 {new Date().toLocaleDateString('en-US', { 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric' 
            })}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="fees-stats-row">
          {feeStats.map((stat, idx) => (
            <div className="fees-stat-card" key={idx}>
              <div className="fees-stat-value" style={stat.color ? { color: stat.color } : {}}>
                {stat.value}
              </div>
              <div className="fees-stat-label">{stat.label}</div>
              <div className="fees-stat-sub">{stat.sub}</div>
              <div className="fees-stat-icon">{stat.icon}</div>
            </div>
          ))}
          <div 
            className="fees-stat-card clickable" 
            onClick={() => navigate("/pending-fees")}
            style={{ cursor: 'pointer', borderLeft: '4px solid #ef476f' }}
          >
            <div className="fees-stat-value" style={{ color: '#ef476f' }}>View All</div>
            <div className="fees-stat-label">Pending Fees</div>
            <div className="fees-stat-sub">Click to see details →</div>
            <div className="fees-stat-icon">👆</div>
          </div>
        </div>

        {/* Class Selection & Search */}
        <div className="fees-controls-section">
          <div className="fees-controls-header">
            <h3 className="fees-section-title">Student Fee Status</h3>
            {selectedClass && (
              <div className="fees-class-stats">
                <span>Total: {students.length}</span>
                <span className="paid">Paid: {paidCount}</span>
                <span className="pending">Pending: {pendingCount}</span>
                <span className="total-pending">₹{totalPendingInClass.toLocaleString()}</span>
              </div>
            )}
          </div>

          <div className="fees-controls-row">
            <div className="fees-select-wrapper">
              <label>Select Class</label>
              <select 
                className="fees-select"
                value={selectedClass} 
                onChange={handleClassChange}
              >
                <option value="">Choose a class</option>
                {classes.map((cls, index) => (
                  <option key={index} value={cls}>{cls}</option>
                ))}
              </select>
            </div>

            {selectedClass && (
              <div className="fees-search-wrapper">
                <label>Search Student</label>
                <div className="fees-search-group">
                  <span className="fees-search-icon">🔍</span>
                  <input
                    type="text"
                    className="fees-search-input"
                    placeholder="Search by name or roll number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button className="fees-clear-search" onClick={() => setSearchTerm("")}>
                      ✕
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Students Table */}
          {selectedClass && (
            <div className="fees-table-section">
              <table className="fees-table">
                <thead>
                  <tr>
                    <th>Roll No.</th>
                    <th>Student Name</th>
                    <th>Class</th>
                    <th>Pending Fees</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => {
                      const status = getStatusBadge(student.status);
                      return (
                        <tr key={student.id}>
                          <td className="fees-roll-no">{student.rollNo}</td>
                          <td className="fees-student-name">{student.name}</td>
                          <td>{selectedClass}</td>
                          <td className={`fees-amount ${student.pendingFees > 0 ? 'has-pending' : ''}`}>
                            ₹{student.pendingFees.toLocaleString()}
                          </td>
                          <td>
                            <span className={`fees-status-badge ${status.class}`}>
                              {status.icon} {status.text}
                            </span>
                          </td>
                          <td>
                            <div className="fees-action-buttons">
                              <button 
                                className="fees-action-btn view"
                                onClick={() => navigate(`/student-fees/${student.id}`)}
                                title="View Details"
                              >
                                👁️
                              </button>
                              {student.pendingFees > 0 && (
                                <button 
                                  className="fees-action-btn collect"
                                  onClick={() => navigate(`/collect-fees/${student.id}`)}
                                  title="Collect Payment"
                                >
                                  💰
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="6" className="fees-no-data">
                        <div className="fees-empty-state">
                          <span className="fees-empty-icon">👥</span>
                          <p>No students found</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Fee Categories */}
        <div className="fees-categories-section">
          <h3 className="fees-section-title">Fee Categories</h3>
          <div className="fees-categories-grid">
            {feeCategories.map((category, index) => {
              const percentPaid = Math.round((category.paid / category.total) * 100);
              return (
                <div key={index} className="fees-category-card">
                  <div className="fees-category-header" style={{ background: `${category.color}10` }}>
                    <span className="fees-category-icon" style={{ color: category.color }}>
                      {category.icon}
                    </span>
                    <h4 className="fees-category-title">{category.title}</h4>
                  </div>
                  <div className="fees-category-body">
                    <p className="fees-category-desc">{category.desc}</p>
                    
                    <div className="fees-amount-grid">
                      <div className="fees-amount-item">
                        <span className="fees-amount-label">Total</span>
                        <span className="fees-amount-value">₹{category.total.toLocaleString()}</span>
                      </div>
                      <div className="fees-amount-item">
                        <span className="fees-amount-label">Paid</span>
                        <span className="fees-amount-value paid">₹{category.paid.toLocaleString()}</span>
                      </div>
                      <div className="fees-amount-item">
                        <span className="fees-amount-label">Pending</span>
                        <span className="fees-amount-value pending">₹{category.pending.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="fees-progress-section">
                      <div className="fees-progress-header">
                        <span className="fees-progress-label">Collection Progress</span>
                        <span className="fees-progress-percent">{percentPaid}%</span>
                      </div>
                      <div className="fees-progress-bar">
                        <div 
                          className="fees-progress-fill"
                          style={{ 
                            width: `${percentPaid}%`,
                            background: category.color 
                          }}
                        ></div>
                      </div>
                    </div>

                    <button className="fees-manage-btn" style={{ color: category.color }}>
                      <span className="fees-btn-icon">✏️</span>
                      Manage Category
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Fees;