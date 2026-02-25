import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/timetable.css";

const classes = [
  "Class 1-A", "Class 1-B", "Class 2-A", "Class 2-B",
  "Class 3-A", "Class 3-B", "Class 4-A", "Class 4-B",
  "Class 5-A", "Class 5-B", "Class 6-A", "Class 6-B",
];

const periods = [
  { id: 1, label: "Period 1", time: "08:30 - 09:15" },
  { id: 2, label: "Period 2", time: "09:15 - 10:00" },
  { id: 3, label: "Period 3", time: "10:00 - 10:45" },
  { id: 4, label: "Break", time: "10:45 - 11:05", isBreak: true },
  { id: 5, label: "Period 4", time: "11:05 - 11:50" },
  { id: 6, label: "Period 5", time: "11:50 - 12:35" },
  { id: 7, label: "Lunch", time: "12:35 - 01:15", isBreak: true },
  { id: 8, label: "Period 6", time: "01:15 - 02:00" },
  { id: 9, label: "Period 7", time: "02:00 - 02:45" },
  { id: 10, label: "Period 8", time: "02:45 - 03:30" },
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

// Timetable data showing which teacher goes to which class
const timetableData = {
  "Class 3-B": {
    Monday: {
      "Period 1": { subject: "Mathematics", teacher: "Prof. Chen", room: "201" },
      "Period 2": { subject: "Science", teacher: "Dr. Watson", room: "Lab-1" },
      "Period 3": { subject: "English", teacher: "Mr. Miller", room: "202" },
      "Period 4": { subject: "History", teacher: "Mrs. Davis", room: "203" },
      "Period 5": { subject: "Geography", teacher: "Mr. Wilson", room: "204" },
      "Period 6": { subject: "Physical Education", teacher: "Coach Brown", room: "Ground" },
      "Period 7": { subject: "Art", teacher: "Ms. Taylor", room: "Art Room" },
      "Period 8": { subject: "Computer Science", teacher: "Mr. Anderson", room: "Lab-2" },
    },
    Tuesday: {
      "Period 1": { subject: "Science", teacher: "Dr. Watson", room: "Lab-1" },
      "Period 2": { subject: "Mathematics", teacher: "Prof. Chen", room: "201" },
      "Period 3": { subject: "English", teacher: "Mr. Miller", room: "202" },
      "Period 4": { subject: "Geography", teacher: "Mr. Wilson", room: "204" },
      "Period 5": { subject: "History", teacher: "Mrs. Davis", room: "203" },
      "Period 6": { subject: "Art", teacher: "Ms. Taylor", room: "Art Room" },
      "Period 7": { subject: "Physical Education", teacher: "Coach Brown", room: "Ground" },
      "Period 8": { subject: "Computer Science", teacher: "Mr. Anderson", room: "Lab-2" },
    },
    Wednesday: {
      "Period 1": { subject: "English", teacher: "Mr. Miller", room: "202" },
      "Period 2": { subject: "Mathematics", teacher: "Prof. Chen", room: "201" },
      "Period 3": { subject: "Science", teacher: "Dr. Watson", room: "Lab-1" },
      "Period 4": { subject: "History", teacher: "Mrs. Davis", room: "203" },
      "Period 5": { subject: "Geography", teacher: "Mr. Wilson", room: "204" },
      "Period 6": { subject: "Computer Science", teacher: "Mr. Anderson", room: "Lab-2" },
      "Period 7": { subject: "Art", teacher: "Ms. Taylor", room: "Art Room" },
      "Period 8": { subject: "Physical Education", teacher: "Coach Brown", room: "Ground" },
    },
    Thursday: {
      "Period 1": { subject: "Mathematics", teacher: "Prof. Chen", room: "201" },
      "Period 2": { subject: "Science", teacher: "Dr. Watson", room: "Lab-1" },
      "Period 3": { subject: "English", teacher: "Mr. Miller", room: "202" },
      "Period 4": { subject: "Geography", teacher: "Mr. Wilson", room: "204" },
      "Period 5": { subject: "History", teacher: "Mrs. Davis", room: "203" },
      "Period 6": { subject: "Art", teacher: "Ms. Taylor", room: "Art Room" },
      "Period 7": { subject: "Computer Science", teacher: "Mr. Anderson", room: "Lab-2" },
      "Period 8": { subject: "Physical Education", teacher: "Coach Brown", room: "Ground" },
    },
    Friday: {
      "Period 1": { subject: "Science", teacher: "Dr. Watson", room: "Lab-1" },
      "Period 2": { subject: "Mathematics", teacher: "Prof. Chen", room: "201" },
      "Period 3": { subject: "English", teacher: "Mr. Miller", room: "202" },
      "Period 4": { subject: "History", teacher: "Mrs. Davis", room: "203" },
      "Period 5": { subject: "Geography", teacher: "Mr. Wilson", room: "204" },
      "Period 6": { subject: "Physical Education", teacher: "Coach Brown", room: "Ground" },
      "Period 7": { subject: "Computer Science", teacher: "Mr. Anderson", room: "Lab-2" },
      "Period 8": { subject: "Art", teacher: "Ms. Taylor", room: "Art Room" },
    },
  },
};

// Teacher schedule data (which periods they are free)
const teacherSchedule = {
  "Prof. Chen": {
    Monday: ["Period 4", "Period 5", "Period 6", "Period 7", "Period 8"],
    Tuesday: ["Period 3", "Period 5", "Period 6", "Period 8"],
    Wednesday: ["Period 1", "Period 5", "Period 6", "Period 7", "Period 8"],
    Thursday: ["Period 3", "Period 4", "Period 5", "Period 6", "Period 7", "Period 8"],
    Friday: ["Period 3", "Period 4", "Period 6", "Period 7", "Period 8"],
  },
  "Dr. Watson": {
    Monday: ["Period 1", "Period 4", "Period 5", "Period 6", "Period 7", "Period 8"],
    Tuesday: ["Period 2", "Period 3", "Period 5", "Period 6", "Period 7", "Period 8"],
    Wednesday: ["Period 2", "Period 5", "Period 6", "Period 7", "Period 8"],
    Thursday: ["Period 2", "Period 4", "Period 5", "Period 6", "Period 7", "Period 8"],
    Friday: ["Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 7", "Period 8"],
  },
  "Mr. Miller": {
    Monday: ["Period 4", "Period 5", "Period 6", "Period 7", "Period 8"],
    Tuesday: ["Period 4", "Period 5", "Period 6", "Period 7"],
    Wednesday: ["Period 2", "Period 4", "Period 5", "Period 6", "Period 7", "Period 8"],
    Thursday: ["Period 4", "Period 5", "Period 6", "Period 7", "Period 8"],
    Friday: ["Period 2", "Period 4", "Period 5", "Period 6", "Period 7", "Period 8"],
  },
  "Mrs. Davis": {
    Monday: ["Period 1", "Period 2", "Period 3", "Period 5", "Period 6", "Period 7", "Period 8"],
    Tuesday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 6", "Period 7", "Period 8"],
    Wednesday: ["Period 1", "Period 2", "Period 3", "Period 5", "Period 6", "Period 7", "Period 8"],
    Thursday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 6", "Period 7", "Period 8"],
    Friday: ["Period 1", "Period 2", "Period 3", "Period 5", "Period 6", "Period 7", "Period 8"],
  },
  "Mr. Wilson": {
    Monday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 6", "Period 7", "Period 8"],
    Tuesday: ["Period 1", "Period 2", "Period 3", "Period 5", "Period 6", "Period 7", "Period 8"],
    Wednesday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 6", "Period 7"],
    Thursday: ["Period 1", "Period 2", "Period 3", "Period 5", "Period 6", "Period 7", "Period 8"],
    Friday: ["Period 1", "Period 2", "Period 3", "Period 5", "Period 6", "Period 7", "Period 8"],
  },
  "Coach Brown": {
    Monday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 8"],
    Tuesday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 8"],
    Wednesday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 7"],
    Thursday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 8"],
    Friday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 8"],
  },
  "Ms. Taylor": {
    Monday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 8"],
    Tuesday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 6", "Period 7", "Period 8"],
    Wednesday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 8"],
    Thursday: ["Period 1", "Period 2", "Period 3", "Period 5", "Period 6", "Period 7", "Period 8"],
    Friday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 7"],
  },
  "Mr. Anderson": {
    Monday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 7"],
    Tuesday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 7"],
    Wednesday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 7", "Period 8"],
    Thursday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 7"],
    Friday: ["Period 1", "Period 2", "Period 3", "Period 4", "Period 5", "Period 6", "Period 8"],
  },
};

// All teachers list
const teachers = Object.keys(teacherSchedule);

const Timetable = () => {
  const [selectedClass, setSelectedClass] = useState("Class 3-B");
  const [selectedDay, setSelectedDay] = useState("Monday");
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const getPeriodContent = (periodLabel) => {
    const period = periods.find(p => p.label === periodLabel);
    if (period?.isBreak) {
      return { isBreak: true };
    }
    
    const classData = timetableData[selectedClass];
    if (!classData) return { isFree: true };
    
    const dayData = classData[selectedDay];
    if (!dayData) return { isFree: true };
    
    return dayData[periodLabel] || { isFree: true };
  };

  const isTeacherFree = (teacher, day, period) => {
    return teacherSchedule[teacher]?.[day]?.includes(period) || false;
  };

  return (
    <div>
      <Sidebar />
      <div className="header">
        <Header />
      </div>
      <div className="timetable-content">
        
        {/* Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">Timetable</h1>
            <p className="page-subtitle">Manage class schedules and teacher availability</p>
          </div>
          <div className="date-badge">{today}</div>
        </div>

        {/* Controls */}
        <div className="controls-row">
          <div className="selector-group">
            <label>Class</label>
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              {classes.map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>
          <div className="selector-group">
            <label>Day</label>
            <select 
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
            >
              {days.map((day) => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div className="timetable-grid">
          
          {/* Left Column - Class Schedule */}
          <div className="schedule-column">
            <div className="column-header">
              <h3>{selectedClass} - {selectedDay}</h3>
              <span className="badge">Class Schedule</span>
            </div>
            
            <div className="schedule-list">
              {periods.map((period) => {
                const content = getPeriodContent(period.label);
                
                if (period.isBreak) {
                  return (
                    <div key={period.id} className="schedule-item break">
                      <div className="period-info">
                        <span className="period-name">{period.label}</span>
                        <span className="period-time">{period.time}</span>
                      </div>
                      <div className="schedule-content">
                        <span className="break-indicator">☕ Break Time</span>
                      </div>
                    </div>
                  );
                }

                if (content.isFree) {
                  return (
                    <div key={period.id} className="schedule-item free">
                      <div className="period-info">
                        <span className="period-name">{period.label}</span>
                        <span className="period-time">{period.time}</span>
                      </div>
                      <div className="schedule-content">
                        <span className="free-indicator">○ Free Period</span>
                        <span className="no-teacher">No class scheduled</span>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={period.id} className="schedule-item">
                    <div className="period-info">
                      <span className="period-name">{period.label}</span>
                      <span className="period-time">{period.time}</span>
                    </div>
                    <div className="schedule-content">
                      <div className="subject-name">{content.subject}</div>
                      <div className="teacher-name">
                        <span className="teacher-icon">👤</span>
                        {content.teacher}
                      </div>
                      <div className="room-info">
                        <span className="room-icon">📍</span>
                        Room {content.room}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Teacher Availability */}
          <div className="teachers-column">
            <div className="column-header">
              <h3>Teacher Availability</h3>
              <span className="badge">{selectedDay}</span>
            </div>
            
            <div className="teachers-list">
              {teachers.map((teacher) => (
                <div key={teacher} className="teacher-card">
                  <div className="teacher-header">
                    <span className="teacher-avatar">{teacher.charAt(0)}</span>
                    <span className="teacher-name">{teacher}</span>
                  </div>
                  <div className="teacher-periods">
                    {periods.map((period) => {
                      if (period.isBreak) {
                        return (
                          <div key={period.id} className="period-marker break">
                            <span className="marker-tooltip">{period.label}</span>
                          </div>
                        );
                      }
                      
                      const isFree = isTeacherFree(teacher, selectedDay, period.label);
                      
                      return (
                        <div 
                          key={period.id} 
                          className={`period-marker ${isFree ? 'free' : 'busy'}`}
                          title={`${period.label}: ${isFree ? 'Free' : 'Busy'}`}
                        >
                          <span className="marker-tooltip">
                            {period.label}<br/>
                            {isFree ? '✓ Free' : '✗ Busy'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="teacher-summary">
                    {periods.filter(p => !p.isBreak).map(period => {
                      const isFree = isTeacherFree(teacher, selectedDay, period.label);
                      return !isFree ? (
                        <span key={period.id} className="busy-period" title={`Busy during ${period.label}`}>
                          {period.label.replace('Period ', 'P')}
                        </span>
                      ) : null;
                    })}
                    {periods.filter(p => !p.isBreak).every(p => isTeacherFree(teacher, selectedDay, p.label)) && (
                      <span className="fully-free">✨ Fully Free</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timetable;