import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/salaries.css";

const salaryStats = [
  { label: "Total Payroll", value: "₹474,900", sub: "This month", icon: "💰" },
  { label: "Teacher Salaries", value: "₹241,000", sub: "3 teachers", icon: "🧑‍🏫" },
  { label: "Staff Salaries", value: "₹233,900", sub: "6 staff", icon: "👥" },
  { label: "Pending Payments", value: "₹114,700", sub: "2 pending", icon: "📅", color: "#ff9800" },
];

const salaryTabs = ["All Staff", "Teachers", "Non-Technical", "Lab Staff", "Drivers"];

const salaries = [
  {
    name: "Prof. Michael Chen",
    id: "T001",
    role: "Teacher",
    dept: "Mathematics",
    base: "₹75,000",
    allowance: "+₹15,000",
    deduction: "-₹8,000",
    net: "₹82,000",
    status: "Paid",
  },
  {
    name: "Dr. Emily Watson",
    id: "T002",
    role: "Teacher",
    dept: "Science",
    base: "₹80,000",
    allowance: "+₹18,000",
    deduction: "-₹9,000",
    net: "₹89,000",
    status: "Paid",
  },
  {
    name: "Mr. James Miller",
    id: "T003",
    role: "Teacher",
    dept: "English",
    base: "₹65,000",
    allowance: "+₹12,000",
    deduction: "-₹7,000",
    net: "₹70,000",
    status: "Pending",
  },
];

const Salaries = () => (
  <div>
    <Sidebar />
    <div className="header">
      <Header />
    </div>
    <div className="salaries-content">
      <div className="salaries-header">
        <div>
          <h2>Salary Management</h2>
          <p>Manage salaries for all staff members</p>
        </div>
      </div>
      <div className="salaries-stats-row">
        {salaryStats.map((stat, idx) => (
          <div className="salaries-stat-card" key={idx}>
            <div className="salaries-stat-value" style={stat.color ? { color: stat.color } : {}}>{stat.value}</div>
            <div className="salaries-stat-label">{stat.label}</div>
            <div className="salaries-stat-sub">{stat.sub}</div>
            <div className="salaries-stat-icon">{stat.icon}</div>
          </div>
        ))}
      </div>
      <div className="salaries-table-section">
        <div className="salaries-table-tabs">
          {salaryTabs.map((tab, idx) => (
            <button key={tab} className={idx === 0 ? "active" : ""}>{tab}</button>
          ))}
        </div>
        <div className="salaries-table-title">All Salary Records</div>
        <div className="salaries-table-filters">
          <input className="salaries-search" type="text" placeholder="Search by name or ID..." />
          <select className="salaries-filter">
            <option>All Roles</option>
            <option>Teacher</option>
            <option>Staff</option>
          </select>
          <select className="salaries-filter">
            <option>All Status</option>
            <option>Paid</option>
            <option>Pending</option>
          </select>
        </div>
        <table className="salaries-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Role</th>
              <th>Department</th>
              <th>Base</th>
              <th>Allowances</th>
              <th>Deductions</th>
              <th>Net Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {salaries.map((sal, idx) => (
              <tr key={idx}>
                <td>
                  <div className="salaries-emp-name">{sal.name}</div>
                  <div className="salaries-emp-id">{sal.id}</div>
                </td>
                <td>{sal.role}</td>
                <td>{sal.dept}</td>
                <td>{sal.base}</td>
                <td className="salaries-allowance">{sal.allowance}</td>
                <td className="salaries-deduction">{sal.deduction}</td>
                <td>{sal.net}</td>
                <td>
                  <span className={`salaries-status ${sal.status.toLowerCase()}`}>{sal.status}</span>
                </td>
                <td>
                  <span className="salaries-action">👁️</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default Salaries;