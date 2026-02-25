import React from "react";
import "../styles/header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-search">
        <input
          type="text"
          placeholder="Search students, classes, exams..."
        />
      </div>
      <div className="header-actions">
        <span className="header-icon" title="Notifications">🔔</span>
        <span className="header-icon" title="Settings">⚙️</span>
        <div className="header-profile">
          <span className="header-profile-avatar">DSJ</span>
          <span className="header-profile-name">DSJ</span>
        </div>
      </div>
    </div>
  );
};

export default Header;