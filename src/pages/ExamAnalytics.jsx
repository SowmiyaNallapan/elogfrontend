import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/examanalytics.css";

// Stats data (shown in all tabs)
const stats = [
  { label: "School Average", value: "72%", icon: "📊", change: "+5%" },
  { label: "Pass Rate", value: "84%", icon: "🏅", change: "+12%" },
  { label: "Exams Conducted", value: "5", icon: "📘", change: "This term" },
  { label: "Improvement", value: "+8%", icon: "📈", change: "vs last term" },
];

// Class vs School data
const classVsSchoolData = [
  { subject: "Mathematics", classAvg: 78, schoolAvg: 72, difference: "+6" },
  { subject: "Science", classAvg: 82, schoolAvg: 75, difference: "+7" },
  { subject: "English", classAvg: 71, schoolAvg: 70, difference: "+1" },
  { subject: "History", classAvg: 68, schoolAvg: 65, difference: "+3" },
  { subject: "Geography", classAvg: 74, schoolAvg: 69, difference: "+5" },
];

// Subject Analysis data
const subjectAnalysisData = [
  { subject: "Mathematics", total: 85, pass: 72, fail: 13, passRate: 84.7, topScore: 98, lowScore: 45 },
  { subject: "Science", total: 85, pass: 78, fail: 7, passRate: 91.8, topScore: 100, lowScore: 52 },
  { subject: "English", total: 85, pass: 68, fail: 17, passRate: 80.0, topScore: 95, lowScore: 38 },
  { subject: "History", total: 85, pass: 64, fail: 21, passRate: 75.3, topScore: 92, lowScore: 35 },
  { subject: "Geography", total: 85, pass: 70, fail: 15, passRate: 82.4, topScore: 96, lowScore: 42 },
];

// Weak Areas data
const weakAreasData = [
  { subject: "Mathematics", topic: "Algebra", avgScore: 58, studentsStruggling: 32, priority: "High" },
  { subject: "Mathematics", topic: "Trigonometry", avgScore: 62, studentsStruggling: 28, priority: "Medium" },
  { subject: "Science", topic: "Chemical Equations", avgScore: 55, studentsStruggling: 35, priority: "High" },
  { subject: "English", topic: "Grammar", avgScore: 61, studentsStruggling: 25, priority: "Medium" },
  { subject: "History", topic: "World Wars", avgScore: 52, studentsStruggling: 38, priority: "High" },
  { subject: "Geography", topic: "Map Work", avgScore: 59, studentsStruggling: 29, priority: "Medium" },
];

// Top Performers data
const topPerformersData = [
  { rank: 1, name: "Olivia Martin", class: "10-A", percentage: 96.5, subjects: 5, grade: "A+" },
  { rank: 2, name: "Alex Thompson", class: "10-A", percentage: 94.2, subjects: 5, grade: "A+" },
  { rank: 3, name: "Sophia Lee", class: "10-A", percentage: 92.8, subjects: 5, grade: "A+" },
  { rank: 4, name: "Michael Brown", class: "10-A", percentage: 89.5, subjects: 5, grade: "A" },
  { rank: 5, name: "William Davis", class: "10-B", percentage: 87.3, subjects: 5, grade: "A" },
  { rank: 6, name: "Isabella Garcia", class: "10-B", percentage: 85.1, subjects: 5, grade: "B+" },
  { rank: 7, name: "Emma Wilson", class: "10-A", percentage: 82.6, subjects: 5, grade: "B+" },
  { rank: 8, name: "James Taylor", class: "10-B", percentage: 78.4, subjects: 5, grade: "B" },
];

const classes = ["Class 10-A", "Class 10-B", "Class 9-A", "Class 9-B"];
const exams = ["Final Examination", "Midterm Examination", "Quarterly Exam"];

const ExamAnalytics = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedClass, setSelectedClass] = useState("Class 10-A");
  const [selectedExam, setSelectedExam] = useState("Final Examination");

  const tabs = [
    "Class vs School",
    "Subject Analysis",
    "Weak Areas",
    "Top Performers"
  ];

  return (
    <div>
      <Sidebar />
      <div className="header">
        <Header />
      </div>
      <div className="analytics-content">
        
        {/* Header */}
        <div className="analytics-header">
          <div>
            <h2>Exam Analytics</h2>
            <p>Comprehensive analysis of student performance</p>
          </div>
          <div className="analytics-filters">
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              {classes.map(cls => (
                <option key={cls}>{cls}</option>
              ))}
            </select>
            <select
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
            >
              {exams.map(exam => (
                <option key={exam}>{exam}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats Cards - Common for all tabs */}
        <div className="analytics-stats-row">
          {stats.map((stat, idx) => (
            <div className="analytics-stat-card" key={idx}>
              <div className="analytics-stat-icon">{stat.icon}</div>
              <div className="analytics-stat-value">{stat.value}</div>
              <div className="analytics-stat-label">{stat.label}</div>
              <div className="analytics-stat-change">{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="analytics-tabs">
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
        
        {/* Tab 1: Class vs School */}
        {activeTab === 0 && (
          <div className="analytics-tab-content">
            <div className="analytics-main-row">
              <div className="analytics-card">
                <div className="analytics-card-title">Subject-wise Comparison</div>
                <div className="analytics-card-desc">
                  Class {selectedClass} average vs School average by subject
                </div>
                
                {/* Bar Chart Visualization */}
                <div className="bar-chart-container">
                  {classVsSchoolData.map((item, idx) => (
                    <div key={idx} className="bar-chart-row">
                      <div className="bar-label">{item.subject}</div>
                      <div className="bar-group">
                        <div className="bar-wrapper">
                          <div 
                            className="bar class-bar" 
                            style={{ width: `${item.classAvg}%` }}
                          >
                            <span className="bar-value">{item.classAvg}%</span>
                          </div>
                        </div>
                        <div className="bar-wrapper">
                          <div 
                            className="bar school-bar" 
                            style={{ width: `${item.schoolAvg}%` }}
                          >
                            <span className="bar-value">{item.schoolAvg}%</span>
                          </div>
                        </div>
                      </div>
                      <div className="bar-difference">
                        <span className={item.difference.includes('+') ? 'positive' : 'negative'}>
                          {item.difference}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="analytics-legend">
                  <span className="legend-item">
                    <span className="legend-dot class-dot"></span> Class Average
                  </span>
                  <span className="legend-item">
                    <span className="legend-dot school-dot"></span> School Average
                  </span>
                </div>
              </div>

              <div className="analytics-card">
                <div className="analytics-card-title">Performance Overview</div>
                <div className="analytics-card-desc">
                  Key metrics for {selectedClass}
                </div>
                
                <div className="metrics-grid">
                  <div className="metric-item">
                    <div className="metric-label">Class Average</div>
                    <div className="metric-value">74.6%</div>
                    <div className="metric-trend positive">↑ 5.2%</div>
                  </div>
                  <div className="metric-item">
                    <div className="metric-label">Above School Avg</div>
                    <div className="metric-value">4/5</div>
                    <div className="metric-sub">subjects</div>
                  </div>
                  <div className="metric-item">
                    <div className="metric-label">Highest Subject</div>
                    <div className="metric-value">Science</div>
                    <div className="metric-sub">82%</div>
                  </div>
                  <div className="metric-item">
                    <div className="metric-label">Lowest Subject</div>
                    <div className="metric-value">History</div>
                    <div className="metric-sub">68%</div>
                  </div>
                </div>

                <div className="comparison-summary">
                  <div className="summary-badge good">
                    ✅ Performing above school average in 4 subjects
                  </div>
                  <div className="summary-badge warning">
                    ⚠️ History needs improvement (3% below school avg)
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Subject Analysis */}
        {activeTab === 1 && (
          <div className="analytics-tab-content">
            <div className="analytics-card full-width">
              <div className="analytics-card-title">Subject-wise Performance Analysis</div>
              <div className="analytics-card-desc">
                Detailed breakdown for {selectedExam} - {selectedClass}
              </div>
              
              <table className="analytics-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Total Students</th>
                    <th>Passed</th>
                    <th>Failed</th>
                    <th>Pass Rate</th>
                    <th>Top Score</th>
                    <th>Low Score</th>
                    <th>Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {subjectAnalysisData.map((item, idx) => (
                    <tr key={idx}>
                      <td className="subject-cell">{item.subject}</td>
                      <td>{item.total}</td>
                      <td className="passed-cell">{item.pass}</td>
                      <td className="failed-cell">{item.fail}</td>
                      <td>
                        <div className="progress-cell">
                          <div className="progress-bar">
                            <div 
                              className="progress-fill"
                              style={{ 
                                width: `${item.passRate}%`,
                                background: item.passRate >= 80 ? '#2ecc40' : item.passRate >= 60 ? '#ffb300' : '#ff4136'
                              }}
                            ></div>
                          </div>
                          <span className="progress-value">{item.passRate}%</span>
                        </div>
                      </td>
                      <td className="top-score">{item.topScore}</td>
                      <td className="low-score">{item.lowScore}</td>
                      <td>
                        <span className={`performance-badge ${item.passRate >= 80 ? 'excellent' : item.passRate >= 60 ? 'average' : 'poor'}`}>
                          {item.passRate >= 80 ? 'Excellent' : item.passRate >= 60 ? 'Average' : 'Needs Improvement'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="analytics-card">
              <div className="analytics-card-title">Subject Performance Distribution</div>
              <div className="analytics-card-desc">
                Pass/Fail ratio by subject
              </div>
              <div className="distribution-chart">
                {subjectAnalysisData.map((item, idx) => (
                  <div key={idx} className="distribution-item">
                    <div className="dist-subject">{item.subject}</div>
                    <div className="dist-bars">
                      <div className="dist-bar pass-bar" style={{ width: `${(item.pass/item.total)*100}%` }}>
                        {item.pass}
                      </div>
                      <div className="dist-bar fail-bar" style={{ width: `${(item.fail/item.total)*100}%` }}>
                        {item.fail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="analytics-legend">
                <span className="legend-item">
                  <span className="legend-dot pass-dot"></span> Pass
                </span>
                <span className="legend-item">
                  <span className="legend-dot fail-dot"></span> Fail
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Weak Areas */}
        {activeTab === 2 && (
          <div className="analytics-tab-content">
            <div className="analytics-card full-width">
              <div className="analytics-card-title">Topics Needing Improvement</div>
              <div className="analytics-card-desc">
                Areas where students are struggling the most
              </div>
              
              <table className="weak-areas-table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Topic</th>
                    <th>Average Score</th>
                    <th>Students Struggling</th>
                    <th>Priority</th>
                    <th>Action Required</th>
                  </tr>
                </thead>
                <tbody>
                  {weakAreasData.map((item, idx) => (
                    <tr key={idx}>
                      <td className="subject-cell">{item.subject}</td>
                      <td className="topic-cell">{item.topic}</td>
                      <td>
                        <div className="score-cell">
                          <div className="score-bar">
                            <div 
                              className="score-fill"
                              style={{ 
                                width: `${item.avgScore}%`,
                                background: item.avgScore >= 70 ? '#2ecc40' : item.avgScore >= 50 ? '#ffb300' : '#ff4136'
                              }}
                            ></div>
                          </div>
                          <span className="score-value">{item.avgScore}%</span>
                        </div>
                      </td>
                      <td className="struggling-cell">
                        <span className="struggling-count">{item.studentsStruggling}</span>
                        <span className="struggling-total">/85</span>
                      </td>
                      <td>
                        <span className={`priority-badge ${item.priority.toLowerCase()}`}>
                          {item.priority}
                        </span>
                      </td>
                      <td>
                        <button className="action-btn small">Plan Remedial</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="analytics-main-row">
              <div className="analytics-card">
                <div className="analytics-card-title">Priority Summary</div>
                <div className="priority-summary">
                  <div className="priority-item high">
                    <span className="priority-count">3</span>
                    <span className="priority-label">High Priority</span>
                  </div>
                  <div className="priority-item medium">
                    <span className="priority-count">3</span>
                    <span className="priority-label">Medium Priority</span>
                  </div>
                  <div className="priority-item low">
                    <span className="priority-count">0</span>
                    <span className="priority-label">Low Priority</span>
                  </div>
                </div>
                <div className="remedial-suggestion">
                  <h4>Suggested Actions:</h4>
                  <ul>
                    <li>Conduct extra classes for Algebra and Chemical Equations</li>
                    <li>Provide practice worksheets for World Wars topic</li>
                    <li>Schedule remedial sessions for struggling students</li>
                  </ul>
                </div>
              </div>

              <div className="analytics-card">
                <div className="analytics-card-title">At-Risk Students</div>
                <div className="at-risk-list">
                  <div className="at-risk-item">
                    <span className="student-name">James Taylor</span>
                    <span className="student-details">45% in Mathematics</span>
                  </div>
                  <div className="at-risk-item">
                    <span className="student-name">Emma Wilson</span>
                    <span className="student-details">52% in Science</span>
                  </div>
                  <div className="at-risk-item">
                    <span className="student-name">Michael Brown</span>
                    <span className="student-details">48% in History</span>
                  </div>
                </div>
                <button className="action-btn full-width">View All At-Risk Students</button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Top Performers */}
        {activeTab === 3 && (
          <div className="analytics-tab-content">
            <div className="analytics-main-row">
              <div className="analytics-card performers-card">
                <div className="analytics-card-title">🏆 Top 10 Students</div>
                <div className="analytics-card-desc">
                  Ranked by overall percentage
                </div>
                
                <table className="performers-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Student</th>
                      <th>Class</th>
                      <th>Percentage</th>
                      <th>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topPerformersData.map((student) => (
                      <tr key={student.rank}>
                        <td>
                          <span className={`rank-badge ${student.rank <= 3 ? 'top-three' : ''}`}>
                            #{student.rank}
                          </span>
                        </td>
                        <td className="performer-name">{student.name}</td>
                        <td>{student.class}</td>
                        <td>
                          <span className="percentage">{student.percentage}%</span>
                        </td>
                        <td>
                          <span className={`grade-badge ${student.grade}`}>
                            {student.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="analytics-card">
                <div className="analytics-card-title">Top Performer Highlights</div>
                
                <div className="highlight-card">
                  <div className="highlight-avatar">OM</div>
                  <div className="highlight-info">
                    <div className="highlight-name">Olivia Martin</div>
                    <div className="highlight-class">Class 10-A • Rank #1</div>
                    <div className="highlight-stats">
                      <span className="highlight-stat">96.5% Overall</span>
                      <span className="highlight-stat">5/5 A+ Grades</span>
                    </div>
                  </div>
                </div>

                <div className="subject-toppers">
                  <h4>Subject Toppers</h4>
                  <div className="topper-item">
                    <span className="topper-subject">Mathematics</span>
                    <span className="topper-name">Olivia Martin</span>
                    <span className="topper-score">98%</span>
                  </div>
                  <div className="topper-item">
                    <span className="topper-subject">Science</span>
                    <span className="topper-name">Alex Thompson</span>
                    <span className="topper-score">100%</span>
                  </div>
                  <div className="topper-item">
                    <span className="topper-subject">English</span>
                    <span className="topper-name">Sophia Lee</span>
                    <span className="topper-score">95%</span>
                  </div>
                  <div className="topper-item">
                    <span className="topper-subject">History</span>
                    <span className="topper-name">Michael Brown</span>
                    <span className="topper-score">92%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="analytics-card">
              <div className="analytics-card-title">Grade Distribution</div>
              <div className="grade-distribution">
                <div className="grade-bar">
                  <span className="grade-label">A+ (95-100)</span>
                  <div className="grade-progress">
                    <div className="grade-fill a-plus" style={{ width: '15%' }}>15%</div>
                  </div>
                </div>
                <div className="grade-bar">
                  <span className="grade-label">A (85-94)</span>
                  <div className="grade-progress">
                    <div className="grade-fill a" style={{ width: '25%' }}>25%</div>
                  </div>
                </div>
                <div className="grade-bar">
                  <span className="grade-label">B+ (75-84)</span>
                  <div className="grade-progress">
                    <div className="grade-fill b-plus" style={{ width: '30%' }}>30%</div>
                  </div>
                </div>
                <div className="grade-bar">
                  <span className="grade-label">B (60-74)</span>
                  <div className="grade-progress">
                    <div className="grade-fill b" style={{ width: '20%' }}>20%</div>
                  </div>
                </div>
                <div className="grade-bar">
                  <span className="grade-label">C (Below 60)</span>
                  <div className="grade-progress">
                    <div className="grade-fill c" style={{ width: '10%' }}>10%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ExamAnalytics;