import React from "react";
import "./ParentDashboard.css";
import {
  FaHome,
  FaChartBar,
  FaCheckSquare,
  FaBell,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
  FaMoneyBill
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ParentDashboard() {
  const navigate = useNavigate();

  // Navigate to different pages
  const handleClick = (path) => {
    navigate(path);
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <div className="sidebar">
        <ul>
          <li onClick={() => handleClick("/")}>
            <FaHome /> Dashboard
          </li>
          <li onClick={() => handleClick("/student-performance")}>
            <FaChartBar /> Student Performance
          </li>
          <li onClick={() => handleClick("/attendance")}>
            <FaCheckSquare /> Attendance
          </li>
          <li onClick={() => handleClick("/fee-details")}>
            <FaMoneyBill /> Fee Details
          </li>
          <li onClick={() => handleClick("/notifications")}>
            <FaBell /> Notifications
          </li>
          <li onClick={() => handleClick("/feedback")}>
            <FaEnvelope /> Feedback
          </li>
          <li onClick={() => handleClick("/settings")}>
            <FaCog /> Settings
          </li>
          <li onClick={() => handleClick("/logout")}>
            <FaSignOutAlt /> Logout
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1 className="title">Welcome to Learnlytics</h1>
        <p className="quote">
          “Parents are not only their first teacher but their entire life’s teacher.”
        </p>
      </div>
    </div>
  );
}

export default ParentDashboard;
