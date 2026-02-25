import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/bills.css";

const billStats = [
  { label: "Total Bills", value: "₹81,500", sub: "8 bills total", icon: "💰" },
  { label: "Pending", value: "₹39,000", sub: "5 bills pending", icon: "📅", color: "#ff9800" },
  { label: "Overdue", value: "₹12,000", sub: "1 bills overdue", icon: "⚡", color: "#e53935" },
  { label: "Paid", value: "₹30,500", sub: "2 bills paid", icon: "📄", color: "#2ecc40" },
];

const bills = [
  {
    type: "Electricity",
    description: "Monthly Electricity Bill - Main Building",
    vendor: "City Power Corp",
    amount: "₹15,000",
    due: "2/15/2024",
    status: "Pending",
  },
  {
    type: "Water",
    description: "Water Supply - January",
    vendor: "Municipal Water Board",
    amount: "₹5,500",
    due: "2/10/2024",
    status: "Paid",
  },
  {
    type: "Maintenance",
    description: "HVAC System Maintenance",
    vendor: "CoolAir Services",
    amount: "₹8,500",
    due: "2/20/2024",
    status: "Pending",
  },
  {
    type: "Supplies",
    description: "Laboratory Equipment Supplies",
    vendor: "EduSupply Inc",
    amount: "₹12,000",
    due: "1/25/2024",
    status: "Overdue",
  },
  {
    type: "Electricity",
    description: "Electricity Bill - Sports Complex",
    vendor: "City Power Corp",
    amount: "₹7,500",
    due: "2/19/2024",
    status: "Pending",
  },
];

const billTypes = ["All Types", "Electricity", "Water", "Maintenance", "Supplies", "Other"];
const billStatus = ["All Status", "Pending", "Paid", "Overdue"];

const Bills = () => (
  <div>
    <Sidebar />
    <div className="header">
      <Header />
    </div>
    <div className="bills-content">
      <div className="bills-header">
        <div>
          <h2>Bills Management</h2>
          <p>Manage all school bills and payments</p>
        </div>
        <button className="bills-add-btn">+ Add New Bill</button>
      </div>
      <div className="bills-stats-row">
        {billStats.map((stat, idx) => (
          <div className="bills-stat-card" key={idx}>
            <div className="bills-stat-value" style={stat.color ? { color: stat.color } : {}}>{stat.value}</div>
            <div className="bills-stat-label">{stat.label}</div>
            <div className="bills-stat-sub">{stat.sub}</div>
            <div className="bills-stat-icon">{stat.icon}</div>
          </div>
        ))}
      </div>
      <div className="bills-table-section">
        <div className="bills-table-title">All Bills</div>
        <div className="bills-table-filters">
          <input className="bills-search" type="text" placeholder="Search bills..." />
          <select className="bills-filter">
            {billTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
          <select className="bills-filter">
            {billStatus.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
        <table className="bills-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Description</th>
              <th>Vendor</th>
              <th>Amount</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bills.map((bill, idx) => (
              <tr key={idx}>
                <td>
                  <span className={`bills-type-icon bills-type-${bill.type.toLowerCase()}`}></span>
                  {bill.type}
                </td>
                <td>{bill.description}</td>
                <td>{bill.vendor}</td>
                <td>{bill.amount}</td>
                <td>{bill.due}</td>
                <td>
                  <span className={`bills-status ${bill.status.toLowerCase()}`}>{bill.status}</span>
                </td>
                <td>
                  <span className="bills-action">{bill.status === "Paid" ? "View" : "Mark Paid"}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default Bills;