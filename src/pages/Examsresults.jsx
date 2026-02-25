import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/examsresults.css";

// Exam schedule data - ONLY for Schedule tab
const exams = [
  {
    id: 1,
    name: "Midterm Examination",
    subject: "Mathematics",
    class: "10-A",
    date: "Mar 15, 2024",
    time: "9:00 AM",
    status: "upcoming",
  },
  {
    id: 2,
    name: "Unit Test 2",
    subject: "Science",
    class: "10-A",
    date: "Mar 18, 2024",
    time: "10:00 AM",
    status: "upcoming",
  },
  {
    id: 3,
    name: "Unit Test 1",
    subject: "English",
    class: "10-A",
    date: "Feb 28, 2024",
    time: "9:00 AM",
    status: "completed",
  },
  {
    id: 4,
    name: "Monthly Test",
    subject: "History",
    class: "10-B",
    date: "Feb 25, 2024",
    time: "11:00 AM",
    status: "completed",
  },
  {
    id: 5,
    name: "Lab Practical",
    subject: "Physics",
    class: "11-A",
    date: "Mar 10, 2024",
    time: "2:00 PM",
    status: "completed",
  },
];

// Results data - ONLY for Results tab
const results = [
  {
    id: 1,
    student: "Alex Thompson",
    roll: "STU001",
    class: "10-A",
    subject: "Mathematics",
    marks: 92,
    total: 100,
    grade: "A+",
    examName: "Midterm Examination",
    date: "Mar 15, 2024",
  },
  {
    id: 2,
    student: "Emma Wilson",
    roll: "STU002",
    class: "10-A",
    subject: "Mathematics",
    marks: 75,
    total: 100,
    grade: "B",
    examName: "Midterm Examination",
    date: "Mar 15, 2024",
  },
  {
    id: 3,
    student: "Michael Brown",
    roll: "STU003",
    class: "10-A",
    subject: "Mathematics",
    marks: 79,
    total: 100,
    grade: "B+",
    examName: "Midterm Examination",
    date: "Mar 15, 2024",
  },
  {
    id: 4,
    student: "Alex Thompson",
    roll: "STU001",
    class: "10-A",
    subject: "English",
    marks: 85,
    total: 100,
    grade: "A",
    examName: "Unit Test 1",
    date: "Feb 28, 2024",
  },
  {
    id: 5,
    student: "Emma Wilson",
    roll: "STU002",
    class: "10-A",
    subject: "English",
    marks: 72,
    total: 100,
    grade: "B",
    examName: "Unit Test 1",
    date: "Feb 28, 2024",
  },
  {
    id: 6,
    student: "Sophia Lee",
    roll: "STU004",
    class: "10-A",
    subject: "English",
    marks: 91,
    total: 100,
    grade: "A+",
    examName: "Unit Test 1",
    date: "Feb 28, 2024",
  },
];

const ExamsResults = () => {
  const [activeTab, setActiveTab] = useState("schedule");

  return (
    <div>
      <Sidebar />
      <div className="header">
        <Header />
      </div>
      <div className="exams-content">
        
        {/* Header */}
        <div className="exams-header">
          <div>
            <h2>Exams & Results</h2>
            <p>Manage exam schedules and view results</p>
          </div>
          {activeTab === "schedule" && (
            <button className="exams-schedule-btn">+ Schedule New Exam</button>
          )}
          {activeTab === "results" && (
            <button className="exams-upload-btn">📤 Upload Results</button>
          )}
        </div>

        {/* Tabs */}
        <div className="exams-tabs">
          <button
            className={activeTab === "schedule" ? "active" : ""}
            onClick={() => setActiveTab("schedule")}
          >
            Exam Schedule
          </button>
          <button
            className={activeTab === "results" ? "active" : ""}
            onClick={() => setActiveTab("results")}
          >
            Results
          </button>
        </div>

        {/* Exam Schedule Tab */}
        {activeTab === "schedule" && (
          <div className="exams-table-section">
            <h3 className="section-title">Upcoming & Completed Exams</h3>
            <table className="exams-table">
              <thead>
                <tr>
                  <th>Exam Name</th>
                  <th>Subject</th>
                  <th>Class</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam) => (
                  <tr key={exam.id}>
                    <td className="exam-name">{exam.name}</td>
                    <td>
                      <span className="subject-badge">{exam.subject}</span>
                    </td>
                    <td>{exam.class}</td>
                    <td>{exam.date}</td>
                    <td>{exam.time}</td>
                    <td>
                      <span className={`status-badge ${exam.status}`}>
                        {exam.status === "upcoming" ? "Upcoming" : "Completed"}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="action-btn view">View</button>
                        {exam.status === "upcoming" && (
                          <button className="action-btn edit">Edit</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Results Tab */}
        {activeTab === "results" && (
          <div className="results-table-section">
            <h3 className="section-title">Student Results</h3>
            
            {/* Filters */}
            <div className="filters-row">
              <select className="filter-select">
                <option>All Exams</option>
                <option>Midterm Examination</option>
                <option>Unit Test 1</option>
                <option>Monthly Test</option>
              </select>
              <select className="filter-select">
                <option>All Classes</option>
                <option>10-A</option>
                <option>10-B</option>
                <option>11-A</option>
              </select>
              <select className="filter-select">
                <option>All Subjects</option>
                <option>Mathematics</option>
                <option>English</option>
                <option>Science</option>
                <option>History</option>
              </select>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search student..."
              />
            </div>

            {/* Results Table */}
            <table className="results-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll No</th>
                  <th>Class</th>
                  <th>Exam</th>
                  <th>Subject</th>
                  <th>Marks</th>
                  <th>Grade</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result) => (
                  <tr key={result.id}>
                    <td className="student-name">{result.student}</td>
                    <td className="roll-no">{result.roll}</td>
                    <td>{result.class}</td>
                    <td>{result.examName}</td>
                    <td>
                      <span className="subject-badge">{result.subject}</span>
                    </td>
                    <td>
                      <span className="marks">{result.marks}/{result.total}</span>
                    </td>
                    <td>
                      <span className={`grade-badge ${result.grade}`}>
                        {result.grade}
                      </span>
                    </td>
                    <td>{result.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default ExamsResults;