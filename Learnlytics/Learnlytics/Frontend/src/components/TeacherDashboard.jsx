
import { useState } from "react";

import "./TeacherDashboard.css";

const ExamPapersContent = ({ classList }) => {
  const [selectedClass, setSelectedClass] = useState(classList[0]);
  const students = [
    { rollNo: 1, name: "Amit Sharma" },
    { rollNo: 2, name: "Priya Patel" },
    { rollNo: 3, name: "Rohan Singh" },
    { rollNo: 4, name: "Sneha Das" },
    { rollNo: 5, name: "Vikram Rao" },
    { rollNo: 6, name: "Kavya Nair" },
    { rollNo: 7, name: "Arjun Mehta" },
    { rollNo: 8, name: "Neha Gupta" },
    { rollNo: 9, name: "Sahil Verma" },
    { rollNo: 10, name: "Ishita Roy" },
  ];

  const handleViewClick = (rollNo, examKey) => {
    window.open(`/view/${rollNo}/${examKey}`, "_blank");
  };

  return (
    <div className="exam-section">
      <h1 className="welcome-text">
        Welcome, Teacher <span className="wave">👋</span>
      </h1>
      <p className="subtitle">
        Exam answer sheets / results of class{" "}
        <select
          className="dropdown"
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          style={{ marginLeft: 8 }}
        >
          {classList.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </p>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Monthly Test</th>
            <th>Half-Yearly</th>
            <th>Annual Exam</th>
          </tr>
        </thead>
        <tbody>
          {students.map((st) => (
            <tr key={st.rollNo}>
              <td>{st.rollNo}</td>
              <td>{st.name}</td>
              {["monthly", "half", "annual"].map((examKey) => (
                <td key={examKey}>
                  <button
                    type="button"
                    className="upload-btn"
                    onClick={() => handleViewClick(st.rollNo, examKey)}
                  >
                    View
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const ResultsContent = ({ classList }) => {
  const [selectedClass, setSelectedClass] = useState(classList[0]);
  const [feedbackText, setFeedbackText] = useState("");

  const handleSaveFeedback = () => {
    setFeedbackText("");
  };

  return (
    <div className="exam-section">
      <h1 className="welcome-text">
        Welcome, Teacher <span className="wave">👋</span>
      </h1>
      <p className="subtitle">
        Feedback for class{" "}
        <select
          className="dropdown"
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          style={{ marginLeft: 8 }}
        >
          {classList.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </p>

      <div className="assignment-box-container" style={{ marginTop: "25px" }}>
        <textarea
          className="assignment-box"
          placeholder="Write your feedback here..."
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
        ></textarea>
        <div className="assignment-buttons">
          <button className="upload-btn" onClick={handleSaveFeedback}>
            Save Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

const TeacherDashboard = () => {
  const [activeSection, setActiveSection] = useState("attendance");
  const [selectedClass, setSelectedClass] = useState("5A");
  const [assignmentClass, setAssignmentClass] = useState("5A");
  const [selectedDate, setSelectedDate] = useState("");
  const [assignmentText, setAssignmentText] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const handleSectionChange = (section) => setActiveSection(section);

  const [students, setStudents] = useState([
    { roll: 1, name: "Rohit Sharma" },
    { roll: 2, name: "Priya Singh" },
    { roll: 3, name: "Aman Verma" },
    { roll: 4, name: "Kritika Das" },
    { roll: 5, name: "Rahul Mehta" },
    { roll: 6, name: "Sneha Gupta" },
  ]);

  const handleInputChange = (index, field, value) => {
    const updated = [...students];
    updated[index][field] = value;
    setStudents(updated);
  };

  const handleEdit = () => setIsEditing(true);
  const handleSave = () => setIsEditing(false);

  return (
    <div className="teacher-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="dashboard-title">Teacher Dashboard</h2>
        <hr className="divider" />
        <button
          className={`sidebar-btn ${activeSection === "attendance" ? "active" : ""}`}
          onClick={() => handleSectionChange("attendance")}
        >
          Attendance
        </button>
        <button
          className={`sidebar-btn ${activeSection === "assignment" ? "active" : ""}`}
          onClick={() => handleSectionChange("assignment")}
        >
          Assignment
        </button>
        <button
          className={`sidebar-btn ${activeSection === "examPapers" ? "active" : ""}`}
          onClick={() => handleSectionChange("examPapers")}
        >
          Exam Answer Sheet / Results
        </button>
        <button
          className={`sidebar-btn ${activeSection === "results" ? "active" : ""}`}
          onClick={() => handleSectionChange("results")}
        >
          Feedback
        </button>
        <button className="logout-btn">Logout</button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {activeSection === "attendance" && (
          <>
            <h1 className="welcome-text">
              Welcome, Teacher <span className="wave">👋</span>
            </h1>
            <p className="subtitle">
              Select any option from the sidebar to manage your classroom activities.
            </p>

            <div className="attendance-header">
              <h2 className="section-title">Attendance for Class</h2>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="dropdown"
              >
                <option>5A</option>
                <option>5B</option>
                <option>8A</option>
                <option>9C</option>
              </select>
              <div className="date-picker">
                <label>Date:</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>

            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Student Name</th>
                  <th>Present</th>
                  <th>Absent</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr key={index}>
                    <td>
                      {isEditing ? (
                        <input
                          type="text"
                          value={student.roll}
                          onChange={(e) =>
                            handleInputChange(index, "roll", e.target.value)
                          }
                        />
                      ) : (
                        student.roll
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="text"
                          value={student.name}
                          onChange={(e) =>
                            handleInputChange(index, "name", e.target.value)
                          }
                        />
                      ) : (
                        student.name
                      )}
                    </td>
                    <td>
                      <input type="checkbox" disabled={isEditing} />
                    </td>
                    <td>
                      <input type="checkbox" disabled={isEditing} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: "15px",
                gap: "10px",
              }}
            >
              {!isEditing && (
                <button className="edit-btn" onClick={handleEdit}>
                  Edit Attendance
                </button>
              )}
              {isEditing && (
                <button className="upload-btn" onClick={handleSave}>
                  Save Attendance
                </button>
              )}
            </div>
          </>
        )}

        {activeSection === "assignment" && (
          <>
            <h1 className="welcome-text">
              Welcome, Teacher <span className="wave">👋</span>
            </h1>
            <p className="subtitle">
              Select any option from the sidebar to manage your classroom activities.
            </p>

            <div className="attendance-header">
              <h2 className="section-title">Assignment for Class</h2>
              <select
                value={assignmentClass}
                onChange={(e) => setAssignmentClass(e.target.value)}
                className="dropdown"
              >
                <option>5A</option>
                <option>5B</option>
                <option>8A</option>
                <option>9C</option>
              </select>
              <div className="date-picker">
                <label>Date:</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>

            <div className="assignment-content">
              <p className="subtitle">
                Here you can upload or view assignments for your selected class.
              </p>
              <div className="assignment-box-container">
                <textarea
                  className="assignment-box"
                  placeholder="Write assignment here..."
                  value={assignmentText}
                  onChange={(e) => setAssignmentText(e.target.value)}
                ></textarea>
                <div className="assignment-buttons">
                  <button className="edit-btn">Edit</button>
                  <button className="upload-btn">Upload</button>
                </div>
              </div>
            </div>
          </>
        )}

        {activeSection === "examPapers" && (
          <ExamPapersContent classList={["5A", "5B", "8A", "9C"]} />
        )}

        {activeSection === "results" && (
          <ResultsContent classList={["5A", "5B", "8A", "9C"]} />
        )}
      </main>
    </div>
  );
};

export default TeacherDashboard;
