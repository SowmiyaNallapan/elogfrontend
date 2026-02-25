import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/layout.css";

const sidebarSections = [
  {
    heading: "Accounts",
    icon: "💳",
    items: [
      { icon: "💳", label: "Bills", path: "/bills" },
      { icon: "💰", label: "Salaries", path: "/salaries" },
      { icon: "💰", label: "Fees", path: "/fees" },
    ],
  },
  {
    heading: "Academics",
    icon: "🎓",
    items: [
      { icon: "🎓", label: "Students", path: "/students" },
      { icon: "🧑‍🏫", label: "Teachers", path: "/teachers" },
      { icon: "🏫", label: "Classes", path: "/classes" },
      { icon: "🗓️", label: "Attendance", path: "/attendance" },
      { icon: "📅", label: "Timetable", path: "/timetable" },
      { icon: "📝", label: "Exam Results", path: "/exams-results" },
      { icon: "📊", label: "Exam Analytics", path: "/exam-analytics" },
    ],
  },
  {
    heading: "Bus Details",
    icon: "🚌",
    items: [
      { icon: "🚌", label: "Transport", path: "/transport" },
    ],
  },
];

const alwaysVisible = [
  { icon: "🏠", label: "Dashboard", path: "/dashboard" },
];

const bottomMenu = [
  { icon: "📢", label: "Announcements", path: "/announcements" },
  { icon: "👤", label: "My Profile", path: "/profile" },
  { icon: "⚙️", label: "Settings", path: "/settings" },
  { icon: "⚙️", label: "Others", path: "/others" },

];

const Sidebar = () => {
  const [openSection, setOpenSection] = useState(null);

  const handleSectionClick = (heading) => {
    setOpenSection(openSection === heading ? null : heading);
  };

  return (
    <div className="sidebar" style={{ overflowY: "auto", maxHeight: "100vh" }}>
      <div className="logo" style={{ marginBottom: 40 }}>
        <div
          style={{
            background: "#fff",
            borderRadius: "50%",
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 8px auto",
          }}
        >
          <span style={{ fontSize: 28, color: "#1f4fd8" }}>🎓</span>
        </div>
        <div style={{ fontWeight: 700, fontSize: 18, letterSpacing: 1 }}>
          EduManage
        </div>
        <div style={{ fontSize: 12, color: "#b3c6ff" }}>School ERP</div>
      </div>

      {/* Dashboard */}
      <ul>
        {alwaysVisible.map((item) => (
          <li key={item.label}>
            <NavLink
              to={item.path}
              className={({ isActive }) => (isActive ? "active" : "")}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontWeight: isActive ? 600 : 400,
                background: isActive ? "#fff" : "none",
                color: isActive ? "#1f4fd8" : "#fff",
                borderRadius: isActive ? 8 : 0,
                padding: isActive ? "8px 12px" : "0",
                boxShadow: isActive
                  ? "0 2px 8px rgba(31,79,216,0.08)"
                  : "none",
                textDecoration: "none",
                fontSize: 16,
              })}
            >
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Sections */}
      {sidebarSections.map((section) => (
        <div key={section.heading} className="sidebar-section">
          <div
            className="sidebar-heading"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontWeight: 400,
              color: "#fff",
              fontSize: 16,
              cursor: "pointer",
              padding: "8px 12px",
              borderRadius: 8,
              margin: "2px 0",
              background:
                openSection === section.heading ? "#223e8c" : "none",
              transition: "background 0.2s",
            }}
            onClick={() => handleSectionClick(section.heading)}
          >
            <span style={{ fontSize: 20 }}>{section.icon}</span>
            {section.heading}
            <span style={{ fontSize: 14, marginLeft: "auto" }}>
              {openSection === section.heading ? "▼" : "▶"}
            </span>
          </div>

          {openSection === section.heading && (
            <ul>
              {section.items.map((item) => (
                <li key={item.label}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      isActive ? "active" : ""
                    }
                    style={({ isActive }) => ({
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      fontWeight: isActive ? 600 : 400,
                      background: isActive ? "#fff" : "none",
                      color: isActive ? "#1f4fd8" : "#fff",
                      borderRadius: isActive ? 8 : 0,
                      padding: isActive ? "8px 12px" : "0",
                      boxShadow: isActive
                        ? "0 2px 8px rgba(31,79,216,0.08)"
                        : "none",
                      textDecoration: "none",
                      fontSize: 16,
                    })}
                  >
                    <span style={{ fontSize: 20 }}>{item.icon}</span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {/* Bottom menu */}
      <ul>
        {bottomMenu.map((item) => (
          <li key={item.label}>
            <NavLink
              to={item.path}
              className={({ isActive }) => (isActive ? "active" : "")}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontWeight: isActive ? 600 : 400,
                background: isActive ? "#fff" : "none",
                color: isActive ? "#1f4fd8" : "#fff",
                borderRadius: isActive ? 8 : 0,
                padding: isActive ? "8px 12px" : "0",
                boxShadow: isActive
                  ? "0 2px 8px rgba(31,79,216,0.08)"
                  : "none",
                textDecoration: "none",
                fontSize: 16,
              })}
            >
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* User card – unchanged */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: 20,
          right: 20,
          background: "#223e8c",
          borderRadius: 10,
          padding: "12px 10px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#fff",
            color: "#1f4fd8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          DS
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 15 }}>
            Admin
          </div>
          <div style={{ fontSize: 12, color: "#b3c6ff" }}>Admin</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
