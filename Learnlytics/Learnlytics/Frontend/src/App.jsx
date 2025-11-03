import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Signup from "./components/Signup";
import Login from "./components/Login";
import StudentDashboard from "./components/StudentDashboard";
import TeacherDashboard from "./components/TeacherDashboard";
import ParentDashboard from "./components/ParentDashboard";
import AdminDashboard from "./components/AdminDashboard";
// import StudentPerformance from "./components/StudentPerformance";
import StudentPerformance from "./components/StudentPerformance";
import FeeDetails from "./components/FeeDetails";
import ParentFeedback from "./components/ParentFeedback";
import ParentAttendance from "./components/ParentAttendance"; 
import ParentSettingsDashboard from "./components/ParentSettingsDashboard";
import ParentNotificationDashboard from "./components/ParentNotificationDashboard";
import ParentLogoutDashboard from "./components/ParentLogoutDashboard";
import StudentProfile from "./components/StudentProfile";
import AttendanceDashboard from "./components/AttendanceDashboard";
import AnnouncementDashboard from "./components/AnnouncementDashboard";
import StudyMaterial from "./components/Studymaterial";
import Courseschedule from "./components/Courseschedule";
import Feedback from "./components/Feedback";
import AcademicPerformance from "./components/AcademicPerformance"; 
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="/parent-dashboard" element={<ParentDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/student-performance" element={<StudentPerformance />} />
       <Route path="/fee-details" element={<FeeDetails />} />
        <Route path="/feedback" element={<ParentFeedback />} />
        <Route path="/attendance" element={<ParentAttendance />} />
        <Route path="/settings" element={<ParentSettingsDashboard />} />
        <Route path="/notifications" element={<ParentNotificationDashboard />} />
        <Route path="/logout" element={<ParentLogoutDashboard />} />
         <Route path="/student-profile" element={<StudentProfile />} />
        <Route path="/attendance-dashboard" element={<AttendanceDashboard />} />
        <Route path="/announcement-dashboard" element={<AnnouncementDashboard />} />
        <Route path="/course-schedule" element={<Courseschedule />} />
         <Route path="/study-material" element={<StudyMaterial />} />
         <Route path="/feedback" element={<Feedback />} />
         <Route path="/academic-performance" element={<AcademicPerformance />} />
        
      </Routes>
    </Router>
  );
}

export default App;




