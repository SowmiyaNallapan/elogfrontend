import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddLog from "./pages/AddLog";
import ViewLogs from "./pages/ViewLogs";
import Profile from "./pages/Profile";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Classes from "./pages/Classes";
import Attendance from "./pages/Attendance";
import Timetable from "./pages/Timetable";
import ExamsResults from "./pages/Examsresults";
import Transport from "./pages/Transport";
import ExamAnalytics from "./pages/ExamAnalytics";
import Bills from "./pages/Bills";
import Salaries from "./pages/Salaries";
import Announcements from "./pages/Announcements";
import Settings from "./pages/Settings";
import Fees from "./pages/Fees";
import Pendingfees from "./pages/Pendingfees";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/add-log" element={<AddLog />} />
      <Route path="/view-logs" element={<ViewLogs />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/students" element={<Students />} />
      <Route path="/teachers" element={<Teachers />} />
      <Route path="/classes" element={<Classes />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/timetable" element={<Timetable />} />
      <Route path="/exams-results" element={<ExamsResults />} />
      <Route path="/exam-analytics" element={<ExamAnalytics />} />
      <Route path="/transport" element={<Transport />} />
      <Route path="/bills" element={<Bills />} />
      <Route path="/salaries" element={<Salaries />} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/fees" element={<Fees />} />
      <Route path="/pending-fees" element={<Pendingfees />} />

    </Routes>
  );
}

export default App;