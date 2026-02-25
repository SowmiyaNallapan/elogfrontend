import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/classes.css";

const classes = [
  {
    grade: "Grade 12 - A",
    teacher: { initials: "ER", name: "Dr. Emily Roberts" },
    room: "301",
    students: 35,
    subjects: ["Math", "Physics", "Chemistry"],
  },
  {
    grade: "Grade 12 - B",
    teacher: { initials: "MC", name: "Prof. Michael Chen" },
    room: "302",
    students: 32,
    subjects: ["Math", "Biology", "Chemistry"],
  },
  {
    grade: "Grade 11 - A",
    teacher: { initials: "SJ", name: "Mrs. Sarah Johnson" },
    room: "201",
    students: 38,
    subjects: ["Math", "Physics", "Computer Science"],
  },
  {
    grade: "Grade 11 - B",
    teacher: { initials: "DW", name: "Mr. David Wilson" },
    room: "202",
    students: 36,
    subjects: ["Math", "History", "Economics"],
  },
  {
    grade: "Grade 10 - A",
    teacher: { initials: "JL", name: "Ms. Jennifer Lee" },
    room: "101",
    students: 40,
    subjects: ["Math", "Science", "English"],
  },
  {
    grade: "Grade 10 - B",
    teacher: { initials: "ER", name: "Dr. Emily Roberts" },
    room: "102",
    students: 39,
    subjects: ["Math", "Science", "Hindi"],
  },
];

const Classes = () => (
  <div>
    <Sidebar />
    <div className="header">
      <Header />
    </div>
    <div className="classes-content">
      <div className="classes-header">
        <div>
          <h2>Classes</h2>
          <p>Manage class schedules and assignments</p>
        </div>
        <button className="classes-add-btn">+ Add Class</button>
      </div>
      <div className="classes-search-row">
        <input
          className="classes-search"
          type="text"
          placeholder="Search classes or teachers..."
        />
      </div>
      <div className="classes-grid">
        {classes.map((cls, idx) => (
          <div className="class-card" key={idx}>
            <div className="class-card-header">
              <div className="class-card-title">{cls.grade}</div>
              <div className="class-card-room">Room {cls.room}</div>
            </div>
            <div className="class-card-teacher">
              <span className="class-card-avatar">{cls.teacher.initials}</span>
              <div>
                <div className="class-card-teacher-name">{cls.teacher.name}</div>
                <div className="class-card-teacher-role">Class Teacher</div>
              </div>
            </div>
            <div className="class-card-info">
              <span>👥 {cls.students} Students</span>
              <span>📚 {cls.subjects.length} Subjects</span>
            </div>
            <div className="class-card-subjects">
              {cls.subjects.map((subj, i) => (
                <span key={i} className="class-card-subject">{subj}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Classes;