import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/profile.css";

const Profile = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    "Personal Info",
    "Professional Info",
    "Emergency Contact"
  ];

  return (
    <div>
      <Sidebar />
      <div className="header">
        <Header />
      </div>
      <div className="profile-content">
        
        {/* Profile Banner - Common for all tabs */}
        <div className="profile-banner">
          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">
              <span className="avatar-initials">SJ</span>
            </div>
          </div>
          <div className="profile-banner-info">
            <h2>Admin</h2>
            <div className="profile-badge-container">
              <span className="profile-role">Administrator</span>
              <span className="profile-email">admin@school.edu</span>
            </div>
            <div className="profile-meta">
              <span className="profile-meta-item">📅 Joined: Jan 2020</span>
              <span className="profile-meta-item">🏫 Employee ID: EMP001</span>
            </div>
          </div>
          <button className="profile-edit-btn">✏️ Edit Profile</button>
        </div>

        {/* Tabs */}
        <div className="profile-tabs">
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              className={activeTab === idx ? "active" : ""}
              onClick={() => setActiveTab(idx)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        
        {/* Tab 1: Personal Info */}
        {activeTab === 0 && (
          <div className="profile-section">
            <h3>Personal Information</h3>
            <p className="profile-section-desc">
              Your basic personal details and contact information
            </p>
            
            <div className="profile-info-grid">
              <div className="info-card">
                <label>Full Name</label>
                <div className="info-value">Admin







                  
                </div>
                <div className="info-note">As per government ID</div>
              </div>
              
              <div className="info-card">
                <label>Email Address</label>
                <div className="info-value">admin@school.edu</div>
                <div className="info-note">Primary email</div>
              </div>
              
              <div className="info-card">
                <label>Phone Number</label>
                <div className="info-value">+1 234-567-8901</div>
                <div className="info-note">Verified</div>
              </div>
              
              <div className="info-card">
                <label>Date of Birth</label>
                <div className="info-value">March 15, 1985</div>
                <div className="info-note">39 years</div>
              </div>
              
              <div className="info-card">
                <label>Gender</label>
                <div className="info-value">Female</div>
              </div>
              
              <div className="info-card">
                <label>Marital Status</label>
                <div className="info-value">Married</div>
              </div>
              
              <div className="info-card full-width">
                <label>Address</label>
                <div className="info-value">123 Admin Street, Education City, EC 12345</div>
                <div className="info-note">Residential address</div>
              </div>
              
              <div className="info-card full-width">
                <label>Bio / About</label>
                <div className="info-value bio-text">
                  Dedicated school administrator with over 15 years of experience in education management. 
                  Passionate about improving educational outcomes and supporting teachers and students.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Professional Info */}
        {activeTab === 1 && (
          <div className="profile-section">
            <h3>Professional Information</h3>
            <p className="profile-section-desc">
              Your employment details and professional qualifications
            </p>
            
            {/* Employment Summary */}
            <div className="professional-summary">
              <div className="summary-card">
                <div className="summary-icon">🏢</div>
                <div className="summary-content">
                  <div className="summary-label">Department</div>
                  <div className="summary-value">School Administration</div>
                </div>
              </div>
              <div className="summary-card">
                <div className="summary-icon">⏳</div>
                <div className="summary-content">
                  <div className="summary-label">Years of Experience</div>
                  <div className="summary-value">15+ Years</div>
                </div>
              </div>
              <div className="summary-card">
                <div className="summary-icon">📋</div>
                <div className="summary-content">
                  <div className="summary-label">Employee ID</div>
                  <div className="summary-value">EMP001</div>
                </div>
              </div>
              <div className="summary-card">
                <div className="summary-icon">📅</div>
                <div className="summary-content">
                  <div className="summary-label">Join Date</div>
                  <div className="summary-value">January 15, 2020</div>
                </div>
              </div>
            </div>

            {/* Professional Details Grid */}
            <h4 className="subsection-title">Employment Details</h4>
            <div className="profile-info-grid">
              <div className="info-card">
                <label>Designation</label>
                <div className="info-value">School Administrator</div>
              </div>
              
              <div className="info-card">
                <label>Employee Type</label>
                <div className="info-value">Full Time</div>
              </div>
              
              <div className="info-card">
                <label>Reporting To</label>
                <div className="info-value">Board of Directors</div>
              </div>
              
              <div className="info-card">
                <label>Work Location</label>
                <div className="info-value">Main Campus</div>
              </div>
              
              <div className="info-card">
                <label>Work Shift</label>
                <div className="info-value">Morning (8:00 AM - 4:00 PM)</div>
              </div>
              
              <div className="info-card">
                <label>Weekly Off</label>
                <div className="info-value">Saturday & Sunday</div>
              </div>
            </div>

            {/* Qualifications */}
            <h4 className="subsection-title">Qualifications & Certifications</h4>
            <div className="qualifications-list">
              <div className="qualification-item">
                <div className="qualification-year">2010</div>
                <div className="qualification-details">
                  <div className="qualification-degree">Ph.D. in Education Administration</div>
                  <div className="qualification-institute">Stanford University</div>
                </div>
              </div>
              <div className="qualification-item">
                <div className="qualification-year">2005</div>
                <div className="qualification-details">
                  <div className="qualification-degree">Master of Education (M.Ed)</div>
                  <div className="qualification-institute">Columbia University</div>
                </div>
              </div>
              <div className="qualification-item">
                <div className="qualification-year">2003</div>
                <div className="qualification-details">
                  <div className="qualification-degree">Bachelor of Education (B.Ed)</div>
                  <div className="qualification-institute">University of California</div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <h4 className="subsection-title">Certifications</h4>
            <div className="certifications-grid">
              <div className="certification-card">
                <span className="cert-icon">📜</span>
                <div className="cert-info">
                  <div className="cert-name">School Leadership Certificate</div>
                  <div className="cert-issuer">Harvard Graduate School of Education</div>
                  <div className="cert-date">Issued: 2022</div>
                </div>
              </div>
              <div className="certification-card">
                <span className="cert-icon">📜</span>
                <div className="cert-info">
                  <div className="cert-name">Advanced Educational Management</div>
                  <div className="cert-issuer">Cambridge Assessment</div>
                  <div className="cert-date">Issued: 2020</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Emergency Contact */}
        {activeTab === 2 && (
          <div className="profile-section">
            <h3>Emergency Contact Information</h3>
            <p className="profile-section-desc">
              Contact details for emergency situations
            </p>

            {/* Primary Emergency Contact */}
            <div className="emergency-contact-card primary">
              <h4>Primary Emergency Contact</h4>
              <div className="emergency-contact-grid">
                <div className="contact-item">
                  <label>Name</label>
                  <div className="contact-value">Michael Johnson</div>
                </div>
                <div className="contact-item">
                  <label>Relationship</label>
                  <div className="contact-value">Spouse</div>
                </div>
                <div className="contact-item">
                  <label>Phone Number</label>
                  <div className="contact-value">+1 234-567-8910</div>
                </div>
                <div className="contact-item">
                  <label>Alternate Phone</label>
                  <div className="contact-value">+1 234-567-8911</div>
                </div>
                <div className="contact-item full-width">
                  <label>Email</label>
                  <div className="contact-value">michael.johnson@email.com</div>
                </div>
              </div>
            </div>

            {/* Secondary Emergency Contact */}
            <div className="emergency-contact-card secondary">
              <h4>Secondary Emergency Contact</h4>
              <div className="emergency-contact-grid">
                <div className="contact-item">
                  <label>Name</label>
                  <div className="contact-value">Sarah Wilson</div>
                </div>
                <div className="contact-item">
                  <label>Relationship</label>
                  <div className="contact-value">Sister</div>
                </div>
                <div className="contact-item">
                  <label>Phone Number</label>
                  <div className="contact-value">+1 234-567-8912</div>
                </div>
                <div className="contact-item full-width">
                  <label>Email</label>
                  <div className="contact-value">sarah.wilson@email.com</div>
                </div>
              </div>
            </div>

            {/* Medical Information */}
            <div className="medical-info-card">
              <h4>Medical Information</h4>
              <div className="medical-info-grid">
                <div className="medical-item">
                  <label>Blood Type</label>
                  <div className="medical-value">O+</div>
                </div>
                <div className="medical-item">
                  <label>Allergies</label>
                  <div className="medical-value">Penicillin, Peanuts</div>
                </div>
                <div className="medical-item full-width">
                  <label>Existing Conditions</label>
                  <div className="medical-value">None</div>
                </div>
                <div className="medical-item full-width">
                  <label>Medications</label>
                  <div className="medical-value">None</div>
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="additional-notes">
              <label>Additional Notes for Emergency Responders</label>
              <div className="notes-text">
                In case of emergency, please contact primary contact first. 
                Secondary contact should be notified if primary is unreachable.
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;