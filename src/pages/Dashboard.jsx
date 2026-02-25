import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/layout.css";
import "../styles/dashboard.css";

const statCards = [
  {
    title: "Total Students",
    value: "2,450",
    icon: "👥",
    color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    growth: "+12% from last month",
    growthColor: "#4caf50",
    bgPattern: "👤",
  },
  {
    title: "Total Teachers",
    value: "156",
    icon: "👨‍🏫",
    color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    growth: "+4% from last month",
    growthColor: "#4caf50",
    bgPattern: "📧",
  },
  {
    title: "Active Classes",
    value: "48",
    icon: "📚",
    color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    bgPattern: "📘",
  },
  {
    title: "Active Buses",
    value: "24",
    icon: "🚌",
    color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    bgPattern: "🚌",
  },
  {
    title: "Pending Bills",
    value: "₹48,500",
    icon: "💰",
    color: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    bgPattern: "💳",
  },
  {
    title: "Monthly Payroll",
    value: "₹12.5L",
    icon: "💵",
    color: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    bgPattern: "💲",
  },
  {
    title: "Fee Collection",
    value: "₹8.2L",
    icon: "💳",
    color: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    growth: "+8% from last month",
    growthColor: "#4caf50",
    bgPattern: "💳",
  },
];

const events = [
  {
    title: "Final Exams Begin",
    date: "Mar 15",
    time: "9:00 AM",
    type: "Exam",
    color: "#ff6b6b",
    icon: "📝",
  },
  {
    title: "Parent-Teacher Meeting",
    date: "Mar 18",
    time: "10:00 AM",
    type: "Meeting",
    color: "#4ecdc4",
    icon: "👥",
  },
  {
    title: "Science Fair",
    date: "Mar 22",
    time: "11:00 AM",
    type: "Event",
    color: "#45b7d1",
    icon: "🔬",
  },
  {
    title: "Sports Day",
    date: "Mar 25",
    time: "1:00 PM",
    type: "Event",
    color: "#96ceb4",
    icon: "⚽",
  },
];

const recentActivities = [
  { action: "New student enrolled", time: "5 minutes ago", icon: "🎓" },
  { action: "Fee payment received", time: "1 hour ago", icon: "💰" },
  { action: "Teacher meeting scheduled", time: "3 hours ago", icon: "📅" },
  { action: "Exam results published", time: "5 hours ago", icon: "📊" },
];

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="header">
        <Header />
      </div>
      <div className="dashboard-content">
        {/* Welcome Section */}
        <div className="dashboard-header animate-slideDown">
          <div className="header-left">
            <h2>
              Welcome back, <span className="highlight">Admin!</span>
            </h2>
            <p>Here's what's happening with your school today.</p>
          </div>
          <div className="header-right">
            <div className="date-badge">
              <span className="date-icon">📅</span>
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-stats">
          {statCards.slice(0, 4).map((card, idx) => (
            <div
              key={idx}
              className="dashboard-stat-card animate-popIn"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="stat-card-inner" style={{ background: card.color }}>
                <div className="stat-bg-pattern">{card.bgPattern}</div>
                <div className="stat-content">
                  <div className="stat-header">
                    <span className="stat-icon">{card.icon}</span>
                    <span className="stat-title">{card.title}</span>
                  </div>
                  <div className="stat-value">{card.value}</div>
                  {card.growth && (
                    <div className="stat-growth" style={{ color: card.growthColor }}>
                      <span className="growth-arrow">↑</span> {card.growth}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Second Row Stats */}
        <div className="dashboard-stats">
          {statCards.slice(4).map((card, idx) => (
            <div
              key={idx}
              className="dashboard-stat-card animate-popIn"
              style={{ animationDelay: `${(idx + 4) * 0.1}s` }}
            >
              <div className="stat-card-inner" style={{ background: card.color }}>
                <div className="stat-bg-pattern">{card.bgPattern}</div>
                <div className="stat-content">
                  <div className="stat-header">
                    <span className="stat-icon">{card.icon}</span>
                    <span className="stat-title">{card.title}</span>
                  </div>
                  <div className="stat-value">{card.value}</div>
                  {card.growth && (
                    <div className="stat-growth" style={{ color: card.growthColor }}>
                      <span className="growth-arrow">↑</span> {card.growth}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Row */}
        <div className="dashboard-main-row">
          {/* Performance Chart */}
          <div className="dashboard-chart animate-slideUp">
            <div className="chart-header">
              <h3 className="chart-title">
                <span className="title-icon">📊</span>
                Academic Performance Overview
              </h3>
              <div className="chart-legend">
                <span className="legend-item">
                  <span className="legend-dot" style={{ background: '#1976d2' }}></span>
                  This Year
                </span>
                <span className="legend-item">
                  <span className="legend-dot" style={{ background: '#82b1ff' }}></span>
                  Last Year
                </span>
              </div>
            </div>
            <div className="dashboard-chart-area">
              <svg width="100%" height="200" viewBox="0 0 400 200">
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1976d2" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#1976d2" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#82b1ff" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#82b1ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map(i => (
                  <line
                    key={i}
                    x1="40"
                    y1={40 + i * 40}
                    x2="360"
                    y2={40 + i * 40}
                    stroke="#e0e0e0"
                    strokeWidth="1"
                    strokeDasharray="5,5"
                  />
                ))}
                
                {/* Area for current year */}
                <path
                  d="M40,160 L90,140 L140,100 L190,120 L240,80 L290,100 L340,70 L360,60 L360,200 L40,200 Z"
                  fill="url(#grad1)"
                />
                
                {/* Area for last year */}
                <path
                  d="M40,180 L90,160 L140,140 L190,150 L240,120 L290,130 L340,100 L360,90 L360,200 L40,200 Z"
                  fill="url(#grad2)"
                />
                
                {/* Line for current year */}
                <polyline
                  points="40,160 90,140 140,100 190,120 240,80 290,100 340,70 360,60"
                  fill="none"
                  stroke="#1976d2"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                
                {/* Line for last year */}
                <polyline
                  points="40,180 90,160 140,140 190,150 240,120 290,130 340,100 360,90"
                  fill="none"
                  stroke="#82b1ff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="5,5"
                />
                
                {/* Data points for current year */}
                {[
                  [40,160], [90,140], [140,100], [190,120],
                  [240,80], [290,100], [340,70], [360,60]
                ].map((point, i) => (
                  <circle
                    key={i}
                    cx={point[0]}
                    cy={point[1]}
                    r="4"
                    fill="#1976d2"
                    stroke="white"
                    strokeWidth="2"
                  />
                ))}
                
                {/* X-axis labels */}
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'].map((month, i) => (
                  <text
                    key={i}
                    x={40 + i * 45.7}
                    y="185"
                    textAnchor="middle"
                    fill="#666"
                    fontSize="12"
                  >
                    {month}
                  </text>
                ))}
              </svg>
            </div>
          </div>

          {/* Events Section */}
          <div className="dashboard-events animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <h3 className="events-title">
              <span className="title-icon">📅</span>
              Upcoming Events
            </h3>
            <div className="events-list">
              {events.map((event, idx) => (
                <div key={idx} className="dashboard-event animate-slideRight" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="event-date-badge" style={{ background: event.color }}>
                    <span className="event-day">{event.date.split(' ')[1]}</span>
                    <span className="event-month">{event.date.split(' ')[0]}</span>
                  </div>
                  <div className="dashboard-event-details">
                    <div className="dashboard-event-title">{event.title}</div>
                    <div className="dashboard-event-meta">
                      <span className="meta-icon">⏰</span> {event.time}
                    </div>
                    <span className="dashboard-event-type" style={{ background: event.color + '20', color: event.color }}>
                      {event.type}
                    </span>
                  </div>
                  <span className="event-icon">{event.icon}</span>
                </div>
              ))}
            </div>
            <button className="view-all-btn">
              View All Events
              <span className="btn-icon">→</span>
            </button>
          </div>
        </div>

        {/* Recent Activities Section */}
        <div className="dashboard-activities animate-slideUp" style={{ animationDelay: '0.3s' }}>
          <h3 className="activities-title">
            <span className="title-icon">⚡</span>
            Recent Activities
          </h3>
          <div className="activities-list">
            {recentActivities.map((activity, idx) => (
              <div key={idx} className="activity-item">
                <span className="activity-icon">{activity.icon}</span>
                <div className="activity-content">
                  <span className="activity-action">{activity.action}</span>
                  <span className="activity-time">{activity.time}</span>
                </div>
                <span className="activity-status"></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;