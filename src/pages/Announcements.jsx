import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/announcements.css";

const pinned = [
  {
    title: "Final Exams Schedule Released",
    desc: "The final examination schedule for all classes has been published. Please check the exam portal for detailed timetables. Students are requested to reach the examination hall 15 minutes before the scheduled time.",
    author: "Dr. Sarah Johnson",
    type: "exam",
    date: "Mar 10, 2024",
  },
  {
    title: "Annual Sports Day",
    desc: "We are excited to announce that the Annual Sports Day will be held on March 25th, 2024. All students are encouraged to participate. Registration forms are available at the sports department.",
    author: "Mr. David Wilson",
    type: "event",
    date: "Mar 8, 2024",
  },
];

const recent = [
  {
    title: "Parent-Teacher Meeting",
    desc: "A parent-teacher meeting is scheduled for Grade 12 students on March 18th, 2024 at 10:00 AM. Parents are requested to attend to discuss their ward's academic progress.",
    author: "Principal Office",
    type: "general",
    date: "Mar 5, 2024",
  },
  {
    title: "Library Book Return Reminder",
    desc: "All students are reminded to return their library books before the end of the academic year. Late returns will attract a fine as per library rules.",
    author: "Library Department",
    type: "general",
    date: "Mar 3, 2024",
  },
  {
    title: "Bus Route 5 Timing Change",
    desc: "Due to road construction, Bus Route 5 timing has been changed from 7:00 AM to 7:30 AM effective from March 15th. Students on this route are requested to note the change.",
    author: "Transport Department",
    type: "urgent",
    date: "Mar 1, 2024",
  },
];

const Announcements = () => (
  <div>
    <Sidebar />
    <div className="header">
      <Header />
    </div>
    <div className="announcements-content">
      <div className="announcements-header">
        <h2>Announcements</h2>
        <p>Create and manage school announcements</p>
        <button className="announcements-add-btn">+ New Announcement</button>
      </div>
      <div className="announcements-section">
        <div className="announcements-section-title">
          <span role="img" aria-label="pin">📌</span> Pinned
        </div>
        <div className="announcements-pinned-list">
          {pinned.map((a, idx) => (
            <div className="announcement-card pinned" key={idx}>
              <div className="announcement-card-title">{a.title}</div>
              <div className="announcement-card-desc">{a.desc}</div>
              <div className="announcement-card-meta">
                <span className="announcement-card-author">👤 {a.author}</span>
                <span className={`announcement-card-type ${a.type}`}>{a.type}</span>
                <span className="announcement-card-date">📅 {a.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="announcements-section">
        <div className="announcements-section-title">
          <span role="img" aria-label="recent">🔔</span> Recent Announcements
        </div>
        <div className="announcements-recent-list">
          {recent.map((a, idx) => (
            <div className="announcement-card" key={idx}>
              <div className="announcement-card-title">{a.title}</div>
              <div className="announcement-card-desc">{a.desc}</div>
              <div className="announcement-card-meta">
                <span className="announcement-card-author">👤 {a.author}</span>
                <span className={`announcement-card-type ${a.type}`}>{a.type}</span>
                <span className="announcement-card-date">📅 {a.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Announcements;