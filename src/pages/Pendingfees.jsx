import React, { useState, useMemo } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/pendingfees.css";

const pendingStats = [
  { label: "Due Amount", value: "₹20,000", sub: "Total pending", icon: "💰" },
  { label: "Overdue Payments", value: "2", sub: "Immediate action", icon: "⚠️", color: "#ff9800" },
  { label: "Collection Rate", value: "67%", sub: "This month", icon: "📊" },
];

const pendingData = [
  {
    className: "Class 1-A",
    parentName: "John Johnson",
    contact: "+1 234-567-8901",
    dueAmount: "₹2,500",
    dueDate: "15 Mar 2024",
    status: "Pending",
  },
  {
    className: "Class 2-B",
    parentName: "David Smith",
    contact: "+1 234-567-8902",
    dueAmount: "₹3,200",
    dueDate: "28 Feb 2024",
    status: "Overdue",
  },
  {
    className: "Class 3-A",
    parentName: "Kevin Lee",
    contact: "+1 234-567-8903",
    dueAmount: "₹1,800",
    dueDate: "20 Mar 2024",
    status: "Pending",
  },
  {
    className: "Class 4-C",
    parentName: "Chris Brown",
    contact: "+1 234-567-8904",
    dueAmount: "₹4,100",
    dueDate: "10 Mar 2024",
    status: "Partial",
  },
  {
    className: "Class 5-A",
    parentName: "Sarah Wilson",
    contact: "+1 234-567-8905",
    dueAmount: "₹2,800",
    dueDate: "18 Mar 2024",
    status: "Pending",
  },
  {
    className: "Class 6-B",
    parentName: "Robert Taylor",
    contact: "+1 234-567-8906",
    dueAmount: "₹5,600",
    dueDate: "25 Feb 2024",
    status: "Overdue",
  },
];

const PendingFees = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = useMemo(() => {
    if (!searchQuery) return pendingData;
    
    const query = searchQuery.toLowerCase();
    return pendingData.filter(
      item =>
        item.className.toLowerCase().includes(query) ||
        item.parentName.toLowerCase().includes(query) ||
        item.contact.includes(query)
    );
  }, [searchQuery]);

  return (
    <div>
      <Sidebar />
      <div className="header">
        <Header />
      </div>
      <div className="pending-content">
        
        {/* Header */}
        <div className="pending-header">
          <div>
            <h2>Fees</h2>
            <p>Manage outstanding fee payments</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="pending-stats-row">
          {pendingStats.map((stat, idx) => (
            <div className="pending-stat-card" key={idx}>
              <div className="pending-stat-value" style={stat.color ? { color: stat.color } : {}}>
                {stat.value}
              </div>
              <div className="pending-stat-label">{stat.label}</div>
              <div className="pending-stat-sub">{stat.sub}</div>
              <div className="pending-stat-icon">{stat.icon}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="pending-search-section">
          <input 
            className="pending-search" 
            type="text" 
            placeholder="Search by name, roll number, or parent..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="pending-table-section">
          <table className="pending-table">
            <thead>
              <tr>
                <th>CLASS</th>
                <th>PARENT NAME</th>
                <th>CONTACT</th>
                <th>DUE AMOUNT</th>
                <th>DUE DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, idx) => (
                <tr key={idx}>
                  <td className="pending-class">{item.className}</td>
                  <td className="pending-parent">{item.parentName}</td>
                  <td>{item.contact}</td>
                  <td className="pending-amount">{item.dueAmount}</td>
                  <td>{item.dueDate}</td>
                  <td>
                    <span className={`pending-status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button className="pending-action">Collect</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default PendingFees;