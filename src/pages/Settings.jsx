import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/settings.css";

const Settings = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    "Account",
    "Notifications",
    "Security",
    "Appearance"
  ];

  return (
    <div>
      <Sidebar />
      <div className="header">
        <Header />
      </div>
      <div className="settings-content">
        
        {/* Header */}
        <div className="settings-header">
          <div>
            <h2>Settings</h2>
            <p>Manage your account settings and preferences</p>
          </div>
          <div className="settings-actions">
            <button className="settings-reset-btn">Reset to Default</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="settings-tabs">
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
        
        {/* Tab 1: Account */}
        {activeTab === 0 && (
          <div className="settings-tab-content">
            {/* Account Information */}
            <div className="settings-section">
              <h3>Account Information</h3>
              <p className="section-desc">Update your basic account details</p>
              
              <div className="settings-grid">
                <div className="input-group">
                  <label>Display Name</label>
                  <input type="text" value="Dr. Sarah Johnson" />
                  <span className="input-hint">This will be visible to others</span>
                </div>
                
                <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" value="admin@school.edu" />
                  <span className="input-hint">Primary email for notifications</span>
                </div>
                
                <div className="input-group">
                  <label>Phone Number</label>
                  <input type="tel" value="+1 234-567-8900" />
                  <span className="input-hint">For account recovery and alerts</span>
                </div>
                
                <div className="input-group">
                  <label>Language</label>
                  <select className="settings-select">
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>
              </div>
              
              <button className="settings-save-btn">Save Changes</button>
            </div>

            {/* Timezone & Locale */}
            <div className="settings-section">
              <h3>Timezone & Locale</h3>
              <p className="section-desc">Set your regional preferences</p>
              
              <div className="settings-grid">
                <div className="input-group">
                  <label>Timezone</label>
                  <select className="settings-select">
                    <option>(UTC+05:30) Chennai, Kolkata, Mumbai</option>
                    <option>(UTC+00:00) London, Dublin</option>
                    <option>(UTC-05:00) New York, Toronto</option>
                    <option>(UTC-08:00) Los Angeles, Vancouver</option>
                  </select>
                </div>
                
                <div className="input-group">
                  <label>Date Format</label>
                  <select className="settings-select">
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
                
                <div className="input-group">
                  <label>Time Format</label>
                  <select className="settings-select">
                    <option>12-hour (AM/PM)</option>
                    <option>24-hour</option>
                  </select>
                </div>
                
                <div className="input-group">
                  <label>First Day of Week</label>
                  <select className="settings-select">
                    <option>Monday</option>
                    <option>Sunday</option>
                    <option>Saturday</option>
                  </select>
                </div>
              </div>
              
              <button className="settings-save-btn">Update Preferences</button>
            </div>

            {/* Account Preferences */}
            <div className="settings-section">
              <h3>Account Preferences</h3>
              <p className="section-desc">Customize your account experience</p>
              
              <div className="preferences-list">
                <div className="preference-item">
                  <div className="preference-info">
                    <div className="preference-title">Auto-save drafts</div>
                    <div className="preference-desc">Automatically save form entries as drafts</div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" checked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                
                <div className="preference-item">
                  <div className="preference-info">
                    <div className="preference-title">Show online status</div>
                    <div className="preference-desc">Let others see when you're active</div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" checked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                
                <div className="preference-item">
                  <div className="preference-info">
                    <div className="preference-title">Reduce motion</div>
                    <div className="preference-desc">Minimize animations across the interface</div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Notifications */}
        {activeTab === 1 && (
          <div className="settings-tab-content">
            {/* Email Notifications */}
            <div className="settings-section">
              <h3>Email Notifications</h3>
              <p className="section-desc">Choose what emails you receive</p>
              
              <div className="notifications-list">
                <div className="notification-group">
                  <h4>Attendance Updates</h4>
                  <div className="notification-item">
                    <div className="notification-info">
                      <div className="notification-title">Daily attendance summary</div>
                      <div className="notification-desc">Receive daily report of student attendance</div>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" checked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="notification-item">
                    <div className="notification-info">
                      <div className="notification-title">Absentee alerts</div>
                      <div className="notification-desc">Get notified when students are absent</div>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" checked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="notification-group">
                  <h4>Fee Related</h4>
                  <div className="notification-item">
                    <div className="notification-info">
                      <div className="notification-title">Payment confirmations</div>
                      <div className="notification-desc">When fees are successfully paid</div>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" checked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="notification-item">
                    <div className="notification-info">
                      <div className="notification-title">Due date reminders</div>
                      <div className="notification-desc">Before fee payment deadlines</div>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" checked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="notification-group">
                  <h4>Academic Updates</h4>
                  <div className="notification-item">
                    <div className="notification-info">
                      <div className="notification-title">Exam schedule changes</div>
                      <div className="notification-desc">When exam dates are modified</div>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" checked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  <div className="notification-item">
                    <div className="notification-info">
                      <div className="notification-title">Results published</div>
                      <div className="notification-desc">When new results are available</div>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" checked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Push Notifications */}
            <div className="settings-section">
              <h3>Push Notifications</h3>
              <p className="section-desc">Configure in-app notifications</p>
              
              <div className="notifications-list">
                <div className="notification-item">
                  <div className="notification-info">
                    <div className="notification-title">Browser notifications</div>
                    <div className="notification-desc">Receive notifications in your browser</div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" checked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                
                <div className="notification-item">
                  <div className="notification-info">
                    <div className="notification-title">Sound alerts</div>
                    <div className="notification-desc">Play sound for new notifications</div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                
                <div className="notification-item">
                  <div className="notification-info">
                    <div className="notification-title">Desktop notifications</div>
                    <div className="notification-desc">Show notifications on desktop</div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" checked />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>

            {/* Notification Schedule */}
            <div className="settings-section">
              <h3>Quiet Hours</h3>
              <p className="section-desc">Mute notifications during specific times</p>
              
              <div className="quiet-hours">
                <div className="quiet-hours-toggle">
                  <span>Enable quiet hours</span>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                
                <div className="quiet-hours-time">
                  <div className="time-input">
                    <label>From</label>
                    <input type="time" value="22:00" />
                  </div>
                  <div className="time-input">
                    <label>To</label>
                    <input type="time" value="07:00" />
                  </div>
                </div>
              </div>
              
              <button className="settings-save-btn">Save Notification Settings</button>
            </div>
          </div>
        )}

        {/* Tab 3: Security */}
        {activeTab === 2 && (
          <div className="settings-tab-content">
            {/* Change Password */}
            <div className="settings-section">
              <h3>Change Password</h3>
              <p className="section-desc">Update your password regularly for security</p>
              
              <div className="password-grid">
                <div className="input-group">
                  <label>Current Password</label>
                  <input type="password" placeholder="Enter current password" />
                </div>
                
                <div className="input-group">
                  <label>New Password</label>
                  <input type="password" placeholder="Enter new password" />
                  <span className="password-strength">
                    <span className="strength-bar"></span>
                    <span className="strength-bar"></span>
                    <span className="strength-bar"></span>
                    <span className="strength-text">Medium strength</span>
                  </span>
                </div>
                
                <div className="input-group">
                  <label>Confirm New Password</label>
                  <input type="password" placeholder="Confirm new password" />
                </div>
              </div>
              
              <button className="settings-save-btn">Update Password</button>
            </div>

            {/* Two-Factor Authentication */}
            <div className="settings-section">
              <h3>Two-Factor Authentication</h3>
              <p className="section-desc">Add an extra layer of security to your account</p>
              
              <div className="twofa-status">
                <div className="status-info">
                  <span className="status-badge disabled">Disabled</span>
                  <span className="status-text">Two-factor authentication is currently off</span>
                </div>
                <button className="settings-secondary-btn">Enable 2FA</button>
              </div>
              
              <div className="backup-codes">
                <h4>Backup Codes</h4>
                <p>Generate backup codes for account recovery</p>
                <button className="settings-secondary-btn" disabled>Generate Codes</button>
                <span className="disabled-note">Enable 2FA first</span>
              </div>
            </div>

            {/* Active Sessions */}
            <div className="settings-section">
              <h3>Active Sessions</h3>
              <p className="section-desc">Manage devices where you're logged in</p>
              
              <div className="sessions-list">
                <div className="session-item current">
                  <div className="session-device">
                    <span className="device-icon">💻</span>
                    <div className="device-info">
                      <div className="device-name">Current Session</div>
                      <div className="device-details">Chrome on Windows • IP: 192.168.1.100</div>
                    </div>
                  </div>
                  <div className="session-time">Active now</div>
                </div>
                
                <div className="session-item">
                  <div className="session-device">
                    <span className="device-icon">📱</span>
                    <div className="device-info">
                      <div className="device-name">iPhone 14 Pro</div>
                      <div className="device-details">Safari • IP: 192.168.1.105</div>
                    </div>
                  </div>
                  <div className="session-time">Last active 2 hours ago</div>
                  <button className="session-revoke">Revoke</button>
                </div>
                
                <div className="session-item">
                  <div className="session-device">
                    <span className="device-icon">💻</span>
                    <div className="device-info">
                      <div className="device-name">MacBook Pro</div>
                      <div className="device-details">Chrome • IP: 192.168.1.110</div>
                    </div>
                  </div>
                  <div className="session-time">Last active yesterday</div>
                  <button className="session-revoke">Revoke</button>
                </div>
              </div>
              
              <button className="settings-secondary-btn">Sign out all other devices</button>
            </div>

            {/* Login History */}
            <div className="settings-section">
              <h3>Recent Login Activity</h3>
              <p className="section-desc">Last 5 login attempts</p>
              
              <table className="login-history">
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Device</th>
                    <th>Location</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Mar 18, 2024 • 09:30 AM</td>
                    <td>Chrome / Windows</td>
                    <td>New York, USA</td>
                    <td><span className="login-status success">Successful</span></td>
                  </tr>
                  <tr>
                    <td>Mar 17, 2024 • 08:45 PM</td>
                    <td>Safari / iPhone</td>
                    <td>New York, USA</td>
                    <td><span className="login-status success">Successful</span></td>
                  </tr>
                  <tr>
                    <td>Mar 16, 2024 • 10:15 AM</td>
                    <td>Chrome / MacBook</td>
                    <td>New York, USA</td>
                    <td><span className="login-status failed">Failed</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Appearance */}
        {activeTab === 3 && (
          <div className="settings-tab-content">
            {/* Theme */}
            <div className="settings-section">
              <h3>Theme</h3>
              <p className="section-desc">Choose your preferred color theme</p>
              
              <div className="theme-options">
                <div className="theme-option active">
                  <div className="theme-preview light"></div>
                  <span className="theme-name">Light</span>
                </div>
                <div className="theme-option">
                  <div className="theme-preview dark"></div>
                  <span className="theme-name">Dark</span>
                </div>
                <div className="theme-option">
                  <div className="theme-preview system"></div>
                  <span className="theme-name">System</span>
                </div>
              </div>
            </div>

            {/* Color Scheme */}
            <div className="settings-section">
              <h3>Color Scheme</h3>
              <p className="section-desc">Customize the accent color</p>
              
              <div className="color-options">
                <div className="color-option" style={{ background: '#1976d2' }}>
                  <span className="color-check">✓</span>
                </div>
                <div className="color-option" style={{ background: '#4caf50' }}></div>
                <div className="color-option" style={{ background: '#f44336' }}></div>
                <div className="color-option" style={{ background: '#ff9800' }}></div>
                <div className="color-option" style={{ background: '#9c27b0' }}></div>
                <div className="color-option" style={{ background: '#607d8b' }}></div>
              </div>
            </div>

            {/* Layout Preferences */}
            <div className="settings-section">
              <h3>Layout Preferences</h3>
              <p className="section-desc">Customize how content is displayed</p>
              
              <div className="preferences-list">
                <div className="preference-item">
                  <div className="preference-info">
                    <div className="preference-title">Compact mode</div>
                    <div className="preference-desc">Show more content with less spacing</div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                
                <div className="preference-item">
                  <div className="preference-info">
                    <div className="preference-title">Dense tables</div>
                    <div className="preference-desc">Reduce table row height</div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
                
                <div className="preference-item">
                  <div className="preference-info">
                    <div className="preference-title">Show sidebar icons only</div>
                    <div className="preference-desc">Collapse sidebar to icons</div>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>

            {/* Font Settings */}
            <div className="settings-section">
              <h3>Font Settings</h3>
              <p className="section-desc">Adjust text display preferences</p>
              
              <div className="font-settings">
                <div className="input-group">
                  <label>Font Size</label>
                  <select className="settings-select">
                    <option>Small</option>
                    <option selected>Medium</option>
                    <option>Large</option>
                    <option>Extra Large</option>
                  </select>
                </div>
                
                <div className="input-group">
                  <label>Font Family</label>
                  <select className="settings-select">
                    <option>Inter (Default)</option>
                    <option>Roboto</option>
                    <option>Open Sans</option>
                    <option>System Default</option>
                  </select>
                </div>
              </div>
              
              <button className="settings-save-btn">Apply Appearance Settings</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Settings;